import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./CaseReportPage.css";
import api from "../lib/api";

export function CaseReportPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const sessionId = searchParams.get("sessionId");
    const reportId = searchParams.get("reportId");
    if (!sessionId && !reportId) {
      setLoading(false);
      return;
    }
    const request = sessionId
      ? api.get(`/sessions/${sessionId}/report`)
      : api.get(`/reports/${reportId}`);
    request
      .then((res) => {
        setReport(res.data || null);
      })
      .catch((err) => {
        console.error("Failed to load report", err);
        setReport(null);
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setProfile(res.data || null))
      .catch(() => setProfile(null));
  }, []);

  const severity = report?.severity || "Mild";
  const severitySlug = (severity || "mild").toLowerCase().includes("critical")
    ? "critical"
    : (severity || "mild").toLowerCase().includes("medium")
      ? "medium"
      : "mild";

  const symptoms = report?.symptoms || [];
  const conditions = report?.possibleConditions || [];
  const advice = report?.advice || [];
  const otc = report?.otcMedications || [];

  const generatedAt = report?.generatedAt
    ? new Date(report.generatedAt).toLocaleString()
    : "—";

  const patientName = report?.patientName || profile?.legalName || "—";
  const patientGender = report?.gender || profile?.sexAtBirth || "—";
  const patientAge = report?.age
    ? `${report.age} years`
    : profile?.dateOfBirth
      ? `${new Date().getFullYear() - new Date(profile.dateOfBirth).getFullYear()} years`
      : "—";

  const summary = report?.summary || report?.aiAnalysis || "Summary unavailable.";

  function handleProceed() {
    const reportId = report?._id;
    navigate(`/decision/${severitySlug}${reportId ? `?reportId=${reportId}` : ""}`);
  }

  return (
    <div className="case-container">
      <header className="case-header">
        <div className="case-header-left">
          <div className="case-icon-box" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M14 2V8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 13H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 17H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 9H9H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="case-header-text">
            <h1>AI Case Report</h1>
            <p className="case-subtitle">Generated from patient symptom analysis</p>
          </div>
        </div>

        <div className="case-header-right">
          <span className="case-badge-ai">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            AI-Assisted Medical Summary
          </span>
        </div>
      </header>

      {loading ? (
        <div className="conditions-note">Loading report...</div>
      ) : null}

      <div className="case-report-info">
        <span className="case-info-item">Report ID: {report?._id || "—"}</span>
        <span className="case-info-item">Generated: {generatedAt}</span>
      </div>

      <div className="case-meta-info">
        <div className="case-meta-item">
          <span>Gender - {patientGender}</span>
        </div>
        <div className="case-meta-item">
          <span>Symptoms: {symptoms.length || 0} recorded</span>
        </div>
      </div>

      <div className="patient-info-card">
        <div className="card-header">
          <div>
            <div className="card-label">PATIENT INFORMATION</div>
            <div className="patient-name">{patientName}</div>
          </div>
        </div>
        <div className="patient-details">
          <div className="patient-detail-item">
            <div className="detail-label">Age</div>
            <div className="detail-value">{patientAge}</div>
          </div>
          <div className="patient-detail-item">
            <div className="detail-label">Gender</div>
            <div className="detail-value">{patientGender}</div>
          </div>
          <div className="patient-detail-item">
            <div className="detail-label">Blood Group</div>
            <div className="detail-value blood-group">{report?.bloodGroup || profile?.bloodGroup || "—"}</div>
          </div>
        </div>
      </div>

      <div className="severity-card">
        <div className="severity-top">
          <div>
            <div className="severity-label">SEVERITY LEVEL</div>
            <div className={`severity-value ${severitySlug}`}>{severity}</div>
          </div>
          <span className="badge-ai-small">AI Assessment</span>
        </div>
        <p className="severity-summary">{summary}</p>
        {report?.specialistRecommended ? (
          <div className="severity-foot">Recommended specialist: {report.specialistRecommended}</div>
        ) : null}
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-title">
            <span>Symptoms Identified</span>
            <span className="badge-count">{symptoms.length} detected</span>
          </div>
          <div className="symptoms-list">
            {symptoms.length ? (
              symptoms.map((s, idx) => (
                <div className="symptom-item" key={`${s.name}-${idx}`}>
                  <div className="symptom-bullet" aria-hidden="true" />
                  <div className="symptom-content">
                    <div className="symptom-name">{s.name || "—"}</div>
                    <div className="symptom-tags">
                      {s.duration ? <span className="tag">{s.duration}</span> : null}
                      {s.description ? <span className="tag">{s.description}</span> : null}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="conditions-note">No symptoms recorded.</div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <span>Possible Conditions</span>
            <span className="badge-ai-small">AI-Inferred</span>
          </div>
          <p className="conditions-note">Based on symptom patterns, the condition may be related to:</p>
          {conditions.length ? (
            conditions.map((c, idx) => (
              <div className="condition-item" key={`${c.name}-${idx}`}>
                <div className="condition-header">
                  <span className="condition-name">{c.name || "—"}</span>
                  <span className={`badge-correlation ${String(c.likelihood || "").toLowerCase().includes("high") ? "high" : "moderate"}`}>
                    {c.likelihood || "Moderate"} correlation
                  </span>
                </div>
                <p className="condition-description">{c.description || "—"}</p>
              </div>
            ))
          ) : (
            <div className="conditions-note">No conditions inferred.</div>
          )}

          <div className="warning-box">
            <span>These are AI-generated possibilities, not confirmed diagnoses.</span>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="card">
          <div className="card-title">
            <span>Immediate Advice</span>
          </div>
          <div className="symptoms-list">
            {advice.length ? (
              advice.map((a, idx) => (
                <div className="symptom-item" key={`${a}-${idx}`}>
                  <div className="symptom-bullet" aria-hidden="true" />
                  <div className="symptom-content">
                    <div className="symptom-name">{a}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="conditions-note">No advice provided.</div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <span>OTC Medication Suggestions</span>
          </div>
          {otc.length ? (
            otc.map((m, idx) => (
              <div className="condition-item" key={`${m.name}-${idx}`}>
                <div className="condition-header">
                  <span className="condition-name">{m.name || "—"}</span>
                </div>
                <p className="condition-description">{m.dosage || "Dosage: n/a"}</p>
                {m.notes ? <p className="conditions-note">{m.notes}</p> : null}
              </div>
            ))
          ) : (
            <div className="conditions-note">No OTC suggestions.</div>
          )}
        </div>
      </div>

      <div className="disclaimer">
        <div className="disclaimer-content">
          <div className="disclaimer-title">Medical Disclaimer</div>
          <p className="disclaimer-text">
            This report is generated by an AI system and does not replace professional medical diagnosis. The information provided is for
            informational purposes only.
          </p>
          <p className="disclaimer-warning">Seek immediate medical help if symptoms worsen or you experience emergency warning signs.</p>
        </div>
      </div>

      <button className="action-button" onClick={handleProceed} disabled={loading}>
        {loading ? "Loading..." : "Proceed to Decision & Next Steps"}
      </button>
    </div >
  );
}


