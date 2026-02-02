import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ChatPage.css";
import api from "../lib/api";
import { useAuth } from "../lib/AuthContext.jsx";

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function tagIcon(tag) {
  // minimal inline icons (keeps the “tag” feel without huge SVG payload)
  if (tag === "Verified medical sources") return "✓";
  if (tag === "Risk-based follow-up") return "⚠";
  if (tag === "Clinical reasoning applied") return "◎";
  return "•";
}

export function ChatPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [activeHistoryId, setActiveHistoryId] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [creatingSession, setCreatingSession] = useState(false);
  const [historyItems, setHistoryItems] = useState([]);
  const [profileData, setProfileData] = useState(null);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => []);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [voiceDraft, setVoiceDraft] = useState("");
  const [registryLanguage, setRegistryLanguage] = useState("English (UK)");

  const listRef = useRef(null);
  const inputRef = useRef(null);
  const pcRef = useRef(null);
  const dcRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioRef = useRef(null);
  const speechQueueRef = useRef([]);
  const speakingRef = useRef(false);

  useEffect(() => {
    function onDocClick(e) {
      const el = e.target;
      if (!(el instanceof HTMLElement)) return;
      if (!el.closest("[data-dropdown-root]")) setDropdownOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    // auto scroll to bottom
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  useEffect(() => {
    if (!user?._id) return;
    api
      .get("/profile")
      .then((res) => {
        const lang = res.data?.registryLanguage || "English (UK)";
        setRegistryLanguage(lang);
      })
      .catch((err) => {
        console.error("Failed to load profile language", err);
      });
  }, [user]);

  const languageMap = {
    "English (UK)": "en-GB",
    "English (US)": "en-US",
    "Hindi (हिन्दी)": "hi",
    "Gujarati (ગુજરાતી)": "gu"
  };
  const languageCode = languageMap[registryLanguage] || "en-GB";

  const formatHistoryItems = (sessions = []) =>
    sessions.map((s) => ({
      id: s._id,
      title: s.title || "AI Consultation",
      date: s.updatedAt
        ? new Date(s.updatedAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
        : "—",
      preview: s.messages?.length ? s.messages[s.messages.length - 1].content : "No messages yet"
    }));

  useEffect(() => {
    api
      .get("/sessions")
      .then((res) => {
        const items = formatHistoryItems(res.data || []);
        setHistoryItems(items);
      })
      .catch((err) => {
        console.error("Failed to load sessions", err);
        setHistoryItems([]);
      });
  }, []);

  useEffect(() => {
    if (!user?._id) return;
    api
      .get("/profile")
      .then((res) => {
        setProfileData(res.data || null);
      })
      .catch((err) => {
        console.error("Failed to load profile", err);
      });
  }, [user]);

  function addMessage(role, content, tags = [], sources = []) {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, role, content, time: getTime(), tags, sources }
    ]);
  }

  function addStreamingMessage(content, tags, sources) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setMessages((prev) => [...prev, { id, role: "ai", content: "", time: getTime(), tags: [], sources: [] }]);

    let index = 0;
    const chunkSize = 18;
    const interval = window.setInterval(() => {
      index += chunkSize;
      const nextContent = content.slice(0, index);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content: nextContent } : m)));
      if (index >= content.length) {
        window.clearInterval(interval);
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, content, tags, sources } : m)));
      }
    }, 40);
  }

  function sendText(text) {
    const trimmed = text.trim();
    if (!sessionId || !trimmed || isTyping) return;

    addMessage("user", trimmed);
    setIsTyping(true);

    api
      .post(`/sessions/${sessionId}/messages`, { message: trimmed, language: registryLanguage, userId: user?._id })
      .then((res) => {
        const msg = res.data?.message;
        if (msg?.content) {
          addStreamingMessage(msg.content, msg.tags || [], msg.sources || []);
          if (voiceActive) {
            speakChunks(msg.content);
          }
        }
        setHistoryItems((prev) => {
          const date = new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
          const preview = msg?.content || "Updated session";
          const next = prev.map((p) => (p.id === sessionId ? { ...p, date, preview } : p));
          return next;
        });
        if (res.data?.autoReport) {
          navigate(`/case-report?sessionId=${sessionId}`);
        }
      })
      .catch((err) => {
        const errorMessage = err?.response?.data?.message || "Failed to send message.";
        addMessage("ai", errorMessage, ["Clinical reasoning applied"]);
      })
      .finally(() => {
        setIsTyping(false);
      });
  }

  function splitSpeechChunks(text) {
    const cleaned = (text || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    const parts = cleaned.split(/(?<=[.!?])\s+/);
    const chunks = [];
    let buffer = "";
    parts.forEach((p) => {
      if (!p) return;
      if ((buffer + " " + p).trim().length > 220) {
        if (buffer) chunks.push(buffer.trim());
        buffer = p;
      } else {
        buffer = `${buffer} ${p}`.trim();
      }
    });
    if (buffer) chunks.push(buffer.trim());
    return chunks;
  }

  function speakChunks(text) {
    const chunks = splitSpeechChunks(text);
    if (!chunks.length) return;
    speechQueueRef.current.push(...chunks);
    playNextSpeech();
  }

  async function playNextSpeech() {
    if (speakingRef.current) return;
    const next = speechQueueRef.current.shift();
    if (!next) return;
    speakingRef.current = true;
    try {
      const url = `/api/realtime/speech?text=${encodeURIComponent(next)}&language=${encodeURIComponent(registryLanguage)}`;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        speakingRef.current = false;
        playNextSpeech();
      };
      await audio.play();
    } catch (err) {
      console.error("TTS error", err);
      speakingRef.current = false;
      playNextSpeech();
    }
  }

  async function speakText(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    try {
      const url = `/api/realtime/speech?text=${encodeURIComponent(trimmed)}&language=${encodeURIComponent(registryLanguage)}`;
      const audio = new Audio(url);
      audioRef.current = audio;
      await audio.play();
    } catch (err) {
      console.error("TTS error", err);
    }
  }

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setVoiceDraft("");
    sendText(text);
  }

  function startNewChat() {
    if (creatingSession) return;
    setCreatingSession(true);
    const fallbackGreeting = [
      {
        id: "seed",
        role: "ai",
        content:
          "Hello! I'm your SympAI health assistant. I can help you understand your symptoms and provide health information based on medical knowledge.\n\nPlease describe what you're experiencing, and I'll ask follow-up questions to better understand your situation.",
        time: getTime(),
        tags: ["Verified medical sources"]
      }
    ];

    const normalizeMessages = (arr = []) =>
      arr.map((m) => ({
        id: m._id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        role: m.role === "assistant" ? "ai" : m.role || "ai",
        content: m.content,
        tags: m.tags || (m.role === "ai" ? ["Clinical reasoning applied"] : []),
        sources: m.sources || [],
        time: m.time ? new Date(m.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : getTime()
      }));

    const prewarmTts = () => {
    const controller = new AbortController();
    window.setTimeout(() => controller.abort(), 300);
    fetch(`/api/realtime/speech?text=.&language=${encodeURIComponent(registryLanguage)}`, { signal: controller.signal }).catch(() => {});
    };

    api
      .post("/sessions", { title: "AI Consultation", language: registryLanguage, userId: user?._id })
      .then((res) => {
        const { _id, messages: serverMessages = [] } = res.data || {};
        setSessionId(_id);
        setMessages(serverMessages.length ? normalizeMessages(serverMessages) : fallbackGreeting);
        setActiveHistoryId(_id || "");
        setHistoryItems((prev) => {
          const date = new Date().toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
          const preview = serverMessages?.length ? serverMessages[serverMessages.length - 1].content : "No messages yet";
          const nextItem = { id: _id, title: "AI Consultation", date, preview };
          return [nextItem, ...prev.filter((p) => p.id !== _id)];
        });
        setHistoryOpen(false);
        setDropdownOpen(false);
        window.setTimeout(() => inputRef.current?.focus(), 0);
        prewarmTts();
      })
      .catch((err) => {
        console.error("Failed to create session", err);
        // fall back to local session so the user can still chat
        setSessionId(`session-${Date.now()}`);
        setMessages(fallbackGreeting);
        setHistoryOpen(false);
        setDropdownOpen(false);
        window.setTimeout(() => inputRef.current?.focus(), 0);
        prewarmTts();
      })
      .finally(() => setCreatingSession(false));
  }

  async function startVoice() {
    if (voiceActive || !sessionId) return;
    setVoiceStatus("Connecting...");
    setVoiceDraft("");

    try {
      const tokenRes = await api.post("/realtime/token", { language: languageCode });
      const clientSecret = tokenRes.data?.value;
      if (!clientSecret) {
        throw new Error("Missing realtime token");
      }

      const pc = new RTCPeerConnection();
      pcRef.current = pc;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      const dc = pc.createDataChannel("oai-events");
      dcRef.current = dc;

      dc.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "conversation.item.input_audio_transcription.delta") {
            const delta = payload.delta || "";
            setVoiceDraft((prev) => prev + delta);
          }
          if (payload.type === "conversation.item.input_audio_transcription.completed") {
            const transcript = payload.transcript || "";
            setVoiceDraft("");
            setVoiceStatus("Listening...");
            if (transcript.trim()) {
              sendText(transcript);
            }
          }
        } catch (err) {
          console.warn("Realtime message parse error", err);
        }
      };

      dc.onopen = () => {
        setVoiceStatus("Listening...");
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const resp = await fetch("https://api.openai.com/v1/realtime/calls", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${clientSecret}`,
          "Content-Type": "application/sdp"
        },
        body: offer.sdp
      });

      if (!resp.ok) {
        const detail = await resp.text();
        throw new Error(detail || "Realtime connection failed");
      }

      const answerSdp = await resp.text();
      await pc.setRemoteDescription({ type: "answer", sdp: answerSdp });
      setVoiceActive(true);
    } catch (err) {
      console.error("Failed to start voice", err);
      setVoiceStatus("Voice unavailable");
      setVoiceActive(false);
    }
  }

  function stopVoice() {
    setVoiceActive(false);
    setVoiceStatus("");
    setVoiceDraft("");
    if (dcRef.current) {
      dcRef.current.close();
      dcRef.current = null;
    }
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      stopVoice();
      speechQueueRef.current = [];
      speakingRef.current = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="chat-page">
      <main className="main-container">
        <div className={`chat-container ${!sessionId ? "start-mode" : ""}`}>
          {!sessionId ? (
            <div className="chat-start-card">
              <div className="start-icon-circle" aria-hidden="true">
                💬
              </div>
              <h1 className="start-title">Start a New Conversation</h1>
              <p className="start-subtitle">
                Connect with SympAI to discuss symptoms, care plans, appointments, or medical inquiries.
              </p>
              <button className="start-button" type="button" onClick={startNewChat}>
                Start New Chat
              </button>
              <p className="start-hint">Select an existing conversation from the sidebar or start a new one.</p>
            </div>
          ) : (
            <>
              <div className="chat-toolbar">
                <div className="chat-title">
                  <div className="chat-title-icon" aria-hidden="true">
                    🤖
                  </div>
                  <div>
                    <div className="chat-title-name">SympAI</div>
                    <div className="chat-title-sub">AI-powered symptom analysis</div>
                  </div>
                </div>

                <div className="chat-actions" data-dropdown-root>
                  <button
                    className="action-btn"
                    type="button"
                    onClick={() => navigate("/doctor-chats")}
                  >
                    My Chats
                  </button>
                  <button
                    className="action-btn"
                    type="button"
                    onClick={() => setDropdownOpen((v) => !v)}
                    aria-expanded={dropdownOpen}
                  >
                    More ▾
                  </button>
                  {dropdownOpen ? (
                    <div className="dropdown-menu" role="menu">
                      <button className="dropdown-item" type="button" onClick={() => setHistoryOpen(true)}>
                        My Chats
                      </button>
                      <button className="dropdown-item" type="button" onClick={() => window.location.assign("/book")}>
                        Book Online Consultation
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="chat-messages" ref={listRef}>
                {messages.map((m) => (
                  <div className={`message ${m.role}`} key={m.id}>
                    <div className="message-bubble">
                  <div className="message-content">{m.content}</div>
                  {m.role === "ai" && m.tags?.length ? (
                    <div className="message-tags">
                      {m.tags.map((t) => (
                        <span className="message-tag" key={t}>
                          <span className="tag-dot" aria-hidden="true">
                            {tagIcon(t)}
                          </span>
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {m.role === "ai" && m.sources?.length ? (
                    <div className="message-sources">
                      <span>Sources:</span> {m.sources.join(", ")}
                    </div>
                  ) : null}
                  <div className="message-time">{m.time}</div>
                </div>
              </div>
            ))}

                {isTyping ? (
                  <div className="message ai">
                    <div className="typing-indicator">
                      <div className="typing-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="typing-text">SympAI is analyzing...</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="chat-input-container">
                <div className="chat-input-wrapper">
                  <input
                    ref={inputRef}
                    type="text"
                    className="chat-input"
                    placeholder="Describe your symptoms..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") send();
                    }}
                  />
                  <button
                    className={`input-btn mic-btn ${voiceActive ? "active" : ""}`}
                    type="button"
                    title={voiceActive ? "Stop voice input" : "Start voice input"}
                    onClick={() => (voiceActive ? stopVoice() : startVoice())}
                    disabled={!sessionId}
                  >
                    {voiceActive ? "⏹" : "🎤"}
                  </button>
                  <button className="input-btn send-btn" type="button" onClick={send} disabled={!input.trim() || isTyping}>
                    ➤
                  </button>
                </div>
                {voiceStatus ? (
                  <p className="voice-status">
                    {voiceStatus}
                    {voiceDraft ? ` • ${voiceDraft}` : ""}
                  </p>
                ) : null}
                <p className="chat-disclaimer">
                  SympAI provides health information, not medical diagnosis. Always consult a healthcare professional.
                </p>
              </div>
            </>
          )}
        </div>

        <aside className="medical-panel">
          <div className="panel-header">
            <h3>Medical Brief</h3>
          </div>
          <div className="panel-content">
            <div className="patient-info">
              <div className="patient-avatar" aria-hidden="true">
                👤
              </div>
              <div className="patient-details">
                <h4>{profileData?.legalName || "—"}</h4>
                <div className="patient-meta">
                  <span>
                    {profileData?.dateOfBirth
                      ? `${new Date().getFullYear() - new Date(profileData.dateOfBirth).getFullYear()} years`
                      : "—"}
                  </span>
                  <span>{profileData?.sexAtBirth || "—"}</span>
                  <span>{profileData?.bloodGroup || "—"}</span>
                </div>
              </div>
            </div>

            <div className="section">
              <div className="section-title danger">Allergies</div>
              <div className="allergy-tags">
                {(profileData?.allergicReactions || []).length ? (
                  profileData.allergicReactions.map((a) => (
                    <span className="allergy-tag" key={a}>
                      {a}
                    </span>
                  ))
                ) : (
                  <span className="allergy-tag">—</span>
                )}
              </div>
            </div>

            <div className="section">
              <div className="section-title primary">Current Medications</div>
              <div className="medication-card">
                <div className="medication-header">
                  <span className="medication-name">{profileData?.criticalMedications || "—"}</span>
                </div>
                <span className="medication-frequency">critical list</span>
              </div>
            </div>

            <div className="section">
              <div className="section-title warning">Risk Indicators</div>
              <div className="condition-card">
                <span className="condition-name">Type 2 Diabetes</span>
                <span className="condition-status">controlled</span>
              </div>
              <div className="condition-card">
                <span className="condition-name">Hypertension</span>
                <span className="condition-status">mild</span>
              </div>
            </div>

            <div className="panel-actions">
              <button className="panel-btn" type="button" onClick={() => navigate("/profile")}>
                Edit Medical Info
              </button>
              <button
                className="panel-btn ghost"
                type="button"
                onClick={() => {
                  if (window.confirm("Switch language in your profile?")) {
                    navigate("/profile");
                  }
                }}
              >
                Switch Language
              </button>
            </div>
          </div>
        </aside>
      </main>

      <div className={`chat-history-overlay ${historyOpen ? "open" : ""}`} onClick={() => setHistoryOpen(false)}>
        <div className="chat-history-panel" onClick={(e) => e.stopPropagation()}>
          <div className="history-header">
            <div>
              <div className="history-title">My Chats</div>
              <div className="history-sub">Select a previous consultation</div>
            </div>
            <button className="close-btn" type="button" onClick={() => setHistoryOpen(false)}>
              ✕
            </button>
          </div>

          <div className="history-actions">
            <button className="new-chat-btn" type="button" onClick={startNewChat}>
              + Start New Chat
            </button>
          </div>

          <div className="history-list">
            {historyItems.map((h) => (
              <button
                key={h.id}
                type="button"
                className={`history-item ${activeHistoryId === h.id ? "active" : ""}`}
                onClick={() => {
                  api
                    .get(`/sessions/${h.id}`)
                    .then((res) => {
                      const session = res.data;
                      setActiveHistoryId(h.id);
                      setSessionId(h.id);
                      setMessages(normalizeMessages(session.messages || []));
                      setHistoryOpen(false);
                    })
                    .catch((err) => {
                      console.error("Failed to load session", err);
                      setHistoryOpen(false);
                    });
                }}
              >
                <div className="history-item-header">
                  <span className="history-item-title">{h.title}</span>
                  <span className="history-item-date">{h.date}</span>
                </div>
                <p className="history-item-preview">{h.preview}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


