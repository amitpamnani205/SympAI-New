import { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
import "./DecisionPage.css";

const severityMeta = {
  mild: {
    title: "Mild",
    iconClass: "mild-icon",
    cardClass: "mild-card",
    alertClass: "mild-alert",
    aiBadgeClass: "mild-badge",
    severityTextClass: "mild-text",
    primaryBtnClass: "mild-btn"
  },
  medium: {
    title: "Medium",
    iconClass: "medium-icon",
    cardClass: "medium-card",
    alertClass: "medium-alert",
    aiBadgeClass: "medium-badge",
    severityTextClass: "medium-text",
    primaryBtnClass: "medium-btn"
  },
  critical: {
    title: "Critical",
    iconClass: "critical-icon",
    cardClass: "critical-card",
    alertClass: "critical-alert",
    aiBadgeClass: "",
    severityTextClass: "critical-text",
    primaryBtnClass: ""
  }
};

export function DecisionPage() {
  const { severity } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const reportId = searchParams.get("reportId");
  const meta = severityMeta[severity] ?? severityMeta.critical;

  const [genderPreference, setGenderPreference] = useState("Any");
  const [timeSlot, setTimeSlot] = useState("");
  const [specialization, setSpecialization] = useState("");

  const isMedium = (severity ?? "critical") === "medium";
  const isMild = (severity ?? "critical") === "mild";
  const isCritical = !isMedium && !isMild;

  useEffect(() => {
    if (reportId) return;
    // keyboard navigation for tabs
    function onKeyDown(e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const order = ["mild", "medium", "critical"];
      const idx = order.indexOf(severity ?? "critical");
      const next = e.key === "ArrowLeft" ? (idx > 0 ? order[idx - 1] : order[2]) : idx < 2 ? order[idx + 1] : order[0];
      navigate(`/decision/${next}`);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, reportId, severity]);

  const headerIcon = useMemo(() => {
    return (
      <div className={`icon-box ${meta.iconClass}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      </div>
    );
  }, [meta.iconClass]);

  return (
    <div className="decision-container">
      <header>
        <button
          className="back-btn"
          onClick={() => {
            if (reportId) {
              navigate(`/case-report?reportId=${reportId}`);
            } else {
              navigate("/case-report");
            }
          }}
        >
          ← View Case Report
        </button>
      </header>

      <div className="main-header">
        {headerIcon}
        <div>
          <h1>AI Decision & Next Steps</h1>
          <p className="subtitle">Based on AI-evaluated severity and risk indicators</p>
        </div>
        <span className="badge-support">✦ Clinical Decision Support</span>
      </div>

      <div className={`severity-card ${meta.cardClass}`}>
        <div className="severity-header">
          <div className="severity-icon">{isMild ? "✓" : isMedium ? "⚠" : "⚠"}</div>
          <div className="severity-content">
            <div className="severity-label">SEVERITY OUTCOME</div>
            <div className="severity-title">
              <span className={`severity-text ${meta.severityTextClass}`}>{meta.title}</span>
              <span className={`ai-badge ${meta.aiBadgeClass}`}>AI Determined</span>
            </div>
          </div>
          <div className="severity-tabs" role="tablist" aria-label="Severity">
            {reportId ? (
              <>
                <span className={`tab-btn ${isMild ? "active" : ""} locked`}>Mild</span>
                <span className={`tab-btn ${isMedium ? "active" : ""} locked`}>Medium</span>
                <span className={`tab-btn ${isCritical ? "active" : ""} locked`}>Critical</span>
              </>
            ) : (
              <>
                <NavLink to="/decision/mild" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
                  Mild
                </NavLink>
                <NavLink to="/decision/medium" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
                  Medium
                </NavLink>
                <NavLink to="/decision/critical" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
                  Critical
                </NavLink>
              </>
            )}
          </div>
        </div>
        <p className="severity-description">
          This recommendation is generated after analyzing symptom patterns, duration, and medical risk factors.
        </p>
      </div>

      {isCritical && (
        <>
          <div className={`alert-card ${meta.alertClass}`}>
            <div className="alert-header">
              <div className="alert-icon">🚨</div>
              <div>
                <h2>Immediate Medical Attention Required</h2>
                <p>Based on your symptoms, urgent care is necessary</p>
              </div>
            </div>
            <div className="warning-box">
              <span className="warning-icon">⚠️</span>
              <span className="warning-text">Seek emergency medical care immediately</span>
            </div>
            <p className="alert-description">
              Your symptom analysis indicates potential serious health concerns that require immediate professional evaluation. Do not delay
              seeking medical attention.
            </p>
          </div>

          <div className="instructions-card">
            <h3 className="instructions-title">📍 Emergency Instructions</h3>
            <div className="instruction-list">
              {[
                {
                  title: "Stay calm and do not panic",
                  desc: "Clear thinking helps you respond effectively"
                },
                {
                  title: "Call emergency services or go to nearest hospital",
                  desc: "Time is critical - seek help immediately"
                },
                {
                  title: "Share this AI Case Report with medical staff",
                  desc: "It contains valuable symptom information"
                },
                {
                  title: "Have someone accompany you if possible",
                  desc: "Support during medical emergencies is important"
                }
              ].map((i, idx) => (
                <div className="instruction-item" key={i.title}>
                  <div className="instruction-number">{idx + 1}</div>
                  <div>
                    <h4>{i.title}</h4>
                    <p>{i.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="helplines-box">
              <h4 className="helplines-title">📞 Emergency Helplines</h4>
              <div className="helplines-grid">
                {[
                  { label: "Emergency", number: "📞 911" },
                  { label: "Poison Control", number: "📞 1-800-222-1222" }
                ].map((h) => (
                  <div className="helpline-item" key={h.label}>
                    <span className="helpline-label">{h.label}</span>
                    <button
                      className="helpline-number"
                      type="button"
                      onClick={async () => {
                        const phone = h.number.replace(/[^\d-]/g, "");
                        try {
                          await navigator.clipboard.writeText(phone);
                          alert(`Copied: ${phone}`);
                        } catch {
                          alert(`Emergency Number: ${phone}`);
                        }
                      }}
                    >
                      {h.number}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="btn btn-primary"
              onClick={() => alert("Opening map to find nearest hospital... (demo)")}
              type="button"
            >
              📍 Find Nearest Hospital
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                const ok = window.confirm("This will initiate a call to emergency services (911).\n\nProceed?");
                if (ok) alert("In a real application, this would dial 911 immediately.");
              }}
              type="button"
            >
              📞 Call Emergency Services
            </button>
          </div>
        </>
      )}

      {isMild && (
        <>
          <div className={`alert-card ${meta.alertClass}`}>
            <div className="alert-header">
              <div className="alert-icon">🏠</div>
              <div>
                <h2>Home Care Recommended</h2>
                <p>Your symptoms can be managed at home with proper care</p>
              </div>
            </div>
            <p className="alert-description">
              Based on our analysis, your condition appears to be manageable with rest and self-care. Monitor your symptoms and follow the
              recommendations below.
            </p>

            <div className="care-advice-card">
              <h3 className="care-title">💚 Home Care Advice</h3>
              <div className="care-list">
                {[
                  { icon: "🛏️", title: "Rest & Recovery", desc: "Get 7-8 hours of quality sleep in a comfortable environment" },
                  { icon: "💧", title: "Stay Hydrated", desc: "Drink 8-10 glasses of water throughout the day" },
                  { icon: "💊", title: "OTC Medication", desc: "Consider acetaminophen or ibuprofen as needed for pain relief" },
                  { icon: "👁️", title: "Monitor Symptoms", desc: "Track any changes over the next 48-72 hours" }
                ].map((c) => (
                  <div className="care-item" key={c.title}>
                    <div className="care-icon" aria-hidden="true">
                      {c.icon}
                    </div>
                    <div>
                      <h4>{c.title}</h4>
                      <p>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className={`btn btn-primary ${meta.primaryBtnClass}`}
              onClick={() => navigate("/chat")}
              type="button"
            >
              💬 Continue Chat with AI
            </button>
            <button className="btn btn-secondary" onClick={() => alert("Connecting you with a nurse... (demo)")} type="button">
              📞 Talk to a Nurse (Optional)
            </button>
          </div>
        </>
      )}

      {isMedium && (
        <>
          <div className={`alert-card ${meta.alertClass}`}>
            <div className="alert-header">
              <div className="alert-icon">🩺</div>
              <div>
                <h2>Medical Consultation Advised</h2>
                <p>Professional medical evaluation is recommended</p>
              </div>
            </div>
            <p className="alert-description">
              Your symptom pattern suggests the need for professional medical assessment. While not an emergency, consulting with a healthcare
              provider will help ensure proper diagnosis and treatment.
            </p>

            <div className="consultation-box">
              <h4 className="consultation-title">⚠ Why consultation is recommended:</h4>
              <ul className="consultation-list">
                <li>Symptoms have persisted beyond typical duration</li>
                <li>Multiple related symptoms present</li>
                <li>Professional guidance can prevent complications</li>
              </ul>
            </div>
          </div>

          <div className="schedule-card">
            <h3 className="schedule-title">📅 Schedule Your Consultation</h3>

            <div className="form-group">
              <label>Doctor Specialization</label>
              <select className="form-select" value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
                <option value="">Select specialization...</option>
                <option value="General Practitioner">General Practitioner</option>
                <option value="Internal Medicine">Internal Medicine</option>
                <option value="Family Medicine">Family Medicine</option>
                <option value="Urgent Care">Urgent Care</option>
              </select>
            </div>

            <div className="form-group">
              <label>Gender Preference (Optional)</label>
              <div className="button-group">
                {["Any", "Male", "Female"].map((v) => (
                  <button
                    key={v}
                    className={`option-btn ${genderPreference === v ? "active" : ""}`}
                    type="button"
                    onClick={() => setGenderPreference(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Time Slot</label>
              <div className="button-group">
                {["Morning", "Afternoon", "Evening"].map((v) => (
                  <button key={v} className={`option-btn ${timeSlot === v ? "active" : ""}`} type="button" onClick={() => setTimeSlot(v)}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className={`btn btn-primary ${meta.primaryBtnClass}`}
              type="button"
              onClick={() => {
                if (!specialization) {
                  alert("Please select a doctor specialization before booking.");
                  return;
                }
                alert(
                  `Booking Request Submitted!\n\nSpecialization: ${specialization}\nGender Preference: ${genderPreference}\nTime Slot: ${
                    timeSlot || "Not selected"
                  }\n\nA confirmation will be sent to your email shortly.`
                );
                navigate("/book");
              }}
            >
              📅 Book Online Consultation
            </button>
          </div>
        </>
      )}

      <div className="disclaimer-card">
        <div className="disclaimer-icon">⚕️</div>
        <div>
          <h4>Clinical Decision Support Disclaimer</h4>
          <p>
            This AI system assists in decision-making but does not replace licensed medical professionals. Always consult with qualified
            healthcare providers for medical decisions.
          </p>
          <p className="disclaimer-warning">In case of worsening symptoms, seek immediate medical care.</p>
        </div>
      </div>
    </div>
  );
}


