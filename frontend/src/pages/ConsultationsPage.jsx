import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import "./ConsultationsPage.css";

export function ConsultationsPage() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get("/reports");
        setReports(response.data || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) {
    return <div className="consultations-container"><p>Loading...</p></div>;
  }

  return (
    <div className="consultations-container">
      <h1 className="consultations-title">My Consultations</h1>

      {reports.length === 0 ? (
        <p>No consultations found. Book your first consultation!</p>
      ) : (
        <div className="consultation-list">
          {reports.map((report) => (
            <div
              key={report._id}
              className="consult-card"
              role="button"
              tabIndex={0}
              onClick={() =>
                navigate(`/case-report?${report.sessionId ? `sessionId=${report.sessionId}` : `reportId=${report._id}`}`)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  navigate(`/case-report?${report.sessionId ? `sessionId=${report.sessionId}` : `reportId=${report._id}`}`);
              }}
            >
              <div className="card-top">
                <div className="consult-meta">
                  <span className="case-id">#{report._id.slice(-6).toUpperCase()}</span>
                  <span className="timestamp">
                    {report.createdAt ? new Date(report.createdAt).toLocaleString() : "—"}
                  </span>
                </div>
                <span className={`status-tag ${report.severity ? "completed" : "active"}`}>
                  {report.severity || "pending"}
                </span>
              </div>
              <div className="card-body">
                <h3 className="summary">
                  {report.summary || report.aiAnalysis || "AI Case Report"}
                </h3>
                <p className="case-subtitle">
                  {report.symptoms?.length ? report.symptoms.map((s) => s.name).filter(Boolean).slice(0, 3).join(", ") : "Symptoms not listed"}
                </p>
                <p className="case-created">Created by: AI</p>
              </div>
              <div className="card-footer">
                <span>
                  Report: <strong>AI-generated</strong>
                </span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

