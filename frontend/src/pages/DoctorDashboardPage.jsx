import { useMemo, useState, useEffect } from "react";
import api from "../lib/api";
import "./DoctorDashboardPage.css";
import { patients as patientsSeed, priorityRank } from "../data/doctorPatients.js";
import { useDraggable } from "../lib/useDraggable.js";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function DoctorDashboardPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get("/appointments");
        setAppointments(response.data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  // Use mock data for UI demo, but show real appointment count
  const sortedPatients = useMemo(() => {
    return Object.entries(patientsSeed).sort((a, b) => priorityRank[a[1].priority] - priorityRank[b[1].priority]);
  }, []);

  const [activeId, setActiveId] = useState(sortedPatients[0]?.[0] ?? null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportVisible, setReportVisible] = useState(true);

  const active = activeId ? patientsSeed[activeId] : null;

  const unreadCount = useMemo(() => {
    return Object.values(patientsSeed).reduce((acc, p) => acc + p.messages.filter((m) => m.from === "them").length, 0);
  }, []);

  const { dragRef, containerRef, style } = useDraggable({ minTop: 60 });

  return (
    <div className="dd-app">
      <div className="dd-shell" ref={containerRef}>
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-indicator" />

          <div className="sidebar-item active" title="Chat">
            <span aria-hidden="true">💬</span>
            <span className="badge" style={{ display: unreadCount > 0 ? "flex" : "none" }}>
              {unreadCount}
            </span>
          </div>

          <div className="sidebar-item" title="Calls (disabled)">
            <span aria-hidden="true">📞</span>
          </div>
          <div className="sidebar-item" title="Status (disabled)">
            <span aria-hidden="true">🌀</span>
          </div>

          <div className="divider" />

          <div className="sidebar-item" title="Saved (disabled)">
            <span aria-hidden="true">⭐</span>
          </div>

          <div className="divider" />

          <div className="sidebar-item" title="Settings (disabled)">
            <span aria-hidden="true">⚙️</span>
          </div>
        </div>

        {/* Chat list */}
        <div className="chat-list">
          <div className="doctor-info">
            <div className="name">Dr. Sharma</div>
            <div className="status">Online</div>
          </div>

          <div className="search">
            <input placeholder="Search patient" />
          </div>

          <div className="patients">
            {sortedPatients.map(([id, p]) => (
              <button
                key={id}
                type="button"
                className={`patient ${id === activeId ? "active" : ""}`}
                onClick={() => setActiveId(id)}
              >
                <div className="patient-row">
                  <div className="patient-avatar">{initials(p.name)}</div>
                  <div className="patient-name">{p.name}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="chat-area">
          <div className="chat-header">
            <div className="header-left">
              <div className="avatar">{active ? initials(active.name) : ""}</div>
              <div className="header-meta">
                <div className="header-name">{active?.name ?? ""}</div>
                <div className="severity-badge">{active?.report.severity ?? ""}</div>
              </div>
            </div>

            <div className="profile-btn" onClick={() => setMenuOpen((v) => !v)} role="button" tabIndex={0}>
              <span aria-hidden="true">👤</span>
              <div className="menu" style={{ display: menuOpen ? "block" : "none" }}>
                <div onClick={() => alert("Settings (demo)")}>Settings</div>
                <div onClick={() => alert("Logout (demo)")}>Logout</div>
              </div>
            </div>
          </div>

          <div className="messages">
            {active?.messages.map((m, idx) => (
              <div className={`msg ${m.from}`} key={`${idx}-${m.text}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <button className="btn" type="button" title="Mic (demo)" onClick={() => alert("Mic (demo)")}>
              🎤
            </button>
            <button className="btn" type="button" title="AI (demo)" onClick={() => alert("AI tools (demo)")}>
              🤖
            </button>
            <input placeholder="Type a message" />
            <button className="btn" type="button" title="Send (demo)" onClick={() => alert("Send (demo)")}>
              ➤
            </button>
          </div>

          {!reportVisible ? (
            <button className="report-fab" type="button" onClick={() => setReportVisible(true)} title="Restore report">
              📄
            </button>
          ) : null}

          {reportVisible ? (
            <div className="case-report" ref={dragRef} style={style}>
              <button className="min-btn" type="button" data-no-drag onClick={() => setReportVisible(false)}>
                –
              </button>
              <h4>Patient Summary</h4>
              <small>Name: {active?.name ?? ""}</small>
              <br />
              <small>{active?.report.meta ?? ""}</small>
              <h4>Severity</h4>
              <p>{active?.report.severity ?? ""}</p>
              <h4>Symptoms</h4>
              <p>{active?.report.symptoms ?? ""}</p>
              <h4>AI Report</h4>
              <p>{active?.report.ai ?? ""}</p>
              <h4>Possible Condition</h4>
              <p>{active?.report.condition ?? ""}</p>
              <div className="hint" data-no-drag>
                Drag this panel around
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}


