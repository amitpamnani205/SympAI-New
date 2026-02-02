import { useMemo, useState } from "react";
import "./DoctorChatsPage.css";

const currentUserId = "current-user";

const mockChats = [
  {
    id: "chat-1",
    participant: { id: "1", name: "Dr. Sarah Mitchell", role: "doctor" },
    messages: [
      {
        id: "msg-1",
        senderId: "1",
        content: "Hello! I reviewed your recent lab results.",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
      },
      {
        id: "msg-2",
        senderId: currentUserId,
        content: "Thank you, Doctor. Were there any concerns?",
        timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000)
      },
      {
        id: "msg-3",
        senderId: "1",
        content:
          "Everything looks good. Your cholesterol levels have improved significantly.",
        timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000)
      },
      {
        id: "msg-4",
        senderId: currentUserId,
        content: "That's great news! The diet changes must be working.",
        timestamp: new Date(Date.now() - 21 * 60 * 60 * 1000)
      },
      {
        id: "msg-5",
        senderId: "1",
        content:
          "Yes, keep up the good work! Let's schedule a follow-up in 3 months.",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ],
    lastMessage:
      "Yes, keep up the good work! Let's schedule a follow-up in 3 months.",
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unreadCount: 1
  },
  {
    id: "chat-2",
    participant: { id: "2", name: "John Peterson", role: "patient" },
    messages: [
      {
        id: "msg-1",
        senderId: currentUserId,
        content:
          "Hi John, this is a reminder about your appointment tomorrow.",
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000)
      },
      {
        id: "msg-2",
        senderId: "2",
        content: "Thank you for the reminder. What time was it again?",
        timestamp: new Date(Date.now() - 47 * 60 * 60 * 1000)
      },
      {
        id: "msg-3",
        senderId: currentUserId,
        content: "Your appointment is at 2:30 PM with Dr. Mitchell.",
        timestamp: new Date(Date.now() - 46 * 60 * 60 * 1000)
      },
      {
        id: "msg-4",
        senderId: "2",
        content: "Perfect, I'll be there. Thanks!",
        timestamp: new Date(Date.now() - 45 * 60 * 60 * 1000)
      }
    ],
    lastMessage: "Perfect, I'll be there. Thanks!",
    lastMessageTime: new Date(Date.now() - 45 * 60 * 60 * 1000),
    unreadCount: 0
  },
  {
    id: "chat-3",
    participant: { id: "3", name: "Nurse Emily Chen", role: "nurse" },
    messages: [
      {
        id: "msg-1",
        senderId: "3",
        content:
          "The patient in Room 204 needs their medication updated.",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000)
      },
      {
        id: "msg-2",
        senderId: currentUserId,
        content: "I'll check the chart and update the orders.",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
      },
      {
        id: "msg-3",
        senderId: "3",
        content:
          "Thank you. Also, can you review the vitals from this morning?",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000)
      }
    ],
    lastMessage:
      "Thank you. Also, can you review the vitals from this morning?",
    lastMessageTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
    unreadCount: 2
  },
  {
    id: "chat-4",
    participant: { id: "4", name: "Michael Roberts", role: "patient" },
    messages: [
      {
        id: "msg-1",
        senderId: "4",
        content:
          "I've been experiencing some side effects from the new medication.",
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000)
      },
      {
        id: "msg-2",
        senderId: currentUserId,
        content:
          "I'm sorry to hear that. Can you describe what you're experiencing?",
        timestamp: new Date(Date.now() - 71 * 60 * 60 * 1000)
      },
      {
        id: "msg-3",
        senderId: "4",
        content: "Mild headaches and some dizziness in the morning.",
        timestamp: new Date(Date.now() - 70 * 60 * 60 * 1000)
      },
      {
        id: "msg-4",
        senderId: currentUserId,
        content:
          "Those are common initial side effects. They usually subside within a week.",
        timestamp: new Date(Date.now() - 69 * 60 * 60 * 1000)
      }
    ],
    lastMessage:
      "Those are common initial side effects. They usually subside within a week.",
    lastMessageTime: new Date(Date.now() - 69 * 60 * 60 * 1000),
    unreadCount: 0
  },
  {
    id: "chat-5",
    participant: { id: "5", name: "Dr. James Wilson", role: "doctor" },
    messages: [
      {
        id: "msg-1",
        senderId: "5",
        content: "Regarding the patient referral you sent over...",
        timestamp: new Date(Date.now() - 120 * 60 * 60 * 1000)
      },
      {
        id: "msg-2",
        senderId: currentUserId,
        content: "Yes, Mr. Thompson needs a cardiology consult.",
        timestamp: new Date(Date.now() - 119 * 60 * 60 * 1000)
      },
      {
        id: "msg-3",
        senderId: "5",
        content: "I've reviewed the case. I can see him next Tuesday.",
        timestamp: new Date(Date.now() - 118 * 60 * 60 * 1000)
      }
    ],
    lastMessage: "I've reviewed the case. I can see him next Tuesday.",
    lastMessageTime: new Date(Date.now() - 118 * 60 * 60 * 1000),
    unreadCount: 0
  }
];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function formatRelativeTime(date) {
  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function DoctorChatsPage() {
  const [chats, setChats] = useState(() => mockChats);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [search, setSearch] = useState("");
  const [messageInput, setMessageInput] = useState("");

  const filteredChats = useMemo(() => {
    const q = search.toLowerCase();
    return chats.filter(
      (chat) =>
        chat.participant.name.toLowerCase().includes(q) ||
        chat.lastMessage.toLowerCase().includes(q)
    );
  }, [chats, search]);

  const selectedChat = chats.find((c) => c.id === selectedChatId) || null;

  function handleSelectChat(id) {
    setSelectedChatId(id);
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  }

  function handleSend() {
    const content = messageInput.trim();
    if (!content || !selectedChat) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUserId,
      content,
      timestamp: new Date()
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: content,
              lastMessageTime: newMessage.timestamp
            }
          : chat
      )
    );
    setMessageInput("");
  }

  return (
    <div className="app-container-doctor">
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <h2>My Chats</h2>
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="chat-list">
          {filteredChats.length === 0 ? (
            <div className="empty-list">
              {search ? "No conversations found" : "No conversations yet"}
            </div>
          ) : (
            filteredChats.map((chat) => (
              <button
                key={chat.id}
                type="button"
                className={
                  "chat-list-item" +
                  (chat.id === selectedChatId ? " active" : "")
                }
                onClick={() => handleSelectChat(chat.id)}
              >
                <div className={`avatar ${chat.participant.role}`}>
                  {getInitials(chat.participant.name)}
                </div>
                <div className="chat-item-content">
                  <div className="chat-item-header">
                    <span className="chat-item-name">
                      {chat.participant.name}
                    </span>
                    <span className="chat-item-time">
                      {formatRelativeTime(chat.lastMessageTime)}
                    </span>
                  </div>
                  <div className="chat-item-row">
                    <span className="chat-item-preview">{chat.lastMessage}</span>
                    {chat.unreadCount > 0 ? (
                      <span className="unread-badge">{chat.unreadCount}</span>
                    ) : null}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      <main className="main-panel">
        {!selectedChat ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-state-illustration">
                <div className="illustration-main">
                  <span className="empty-main-icon">💬</span>
                </div>
                <div className="illustration-badge top-right">
                  <span>🩺</span>
                </div>
                <div className="illustration-badge bottom-left">
                  <span>👥</span>
                </div>
              </div>
              <h2>Start a New Conversation</h2>
              <p>
                Connect with a patient or healthcare professional to discuss
                care plans, appointments, or medical inquiries.
              </p>
              <button
                className="btn-primary"
                type="button"
                onClick={() => alert("Start new chat (demo)")}
              >
                Start New Chat
              </button>
              <p className="helper-text">
                Select an existing conversation from the sidebar or start a new
                one
              </p>
            </div>
          </div>
        ) : (
          <div className="chat-view active">
            <header className="chat-header">
              <div className={`avatar ${selectedChat.participant.role}`}>
                {getInitials(selectedChat.participant.name)}
              </div>
              <div className="chat-header-info">
                <div className="chat-header-name">
                  {selectedChat.participant.name}
                </div>
                <div className="chat-header-role">
                  {selectedChat.participant.role}
                </div>
              </div>
            </header>
            <div className="messages-area">
              {Object.entries(
                selectedChat.messages.reduce((acc, msg) => {
                  const key = formatDate(msg.timestamp);
                  if (!acc[key]) acc[key] = [];
                  acc[key].push(msg);
                  return acc;
                }, {})
              ).map(([date, messages]) => (
                <div key={date}>
                  <div className="date-separator">
                    <span>{date}</span>
                  </div>
                  {messages.map((msg) => {
                    const isOwn = msg.senderId === currentUserId;
                    return (
                      <div
                        key={msg.id}
                        className={
                          "message-bubble " + (isOwn ? "sent" : "received")
                        }
                      >
                        <p className="message-content">{msg.content}</p>
                        <p className="message-time">
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <footer className="message-input-area">
              <div className="message-input-container">
                <input
                  type="text"
                  className="message-input"
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend();
                  }}
                />
                <button
                  className="btn-send"
                  type="button"
                  disabled={!messageInput.trim()}
                  onClick={handleSend}
                >
                  ➤
                </button>
              </div>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

