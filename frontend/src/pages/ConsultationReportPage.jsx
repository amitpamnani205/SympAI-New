import { Link, useParams } from "react-router-dom";
import { consultations } from "../data/consultations.js";
import "./ConsultationReportPage.css";

export function ConsultationReportPage() {
  const { caseId } = useParams();
  const data = consultations[caseId];

  if (!data) {
    return (
      <div className="report-container">
        <Link to="/consultations" className="back-link">
          ← Back to My Consultations
        </Link>
        <div className="report-card">
          <div style={{ textAlign: "center", padding: 40 }}>
            <h3 style={{ marginTop: 0 }}>Report Not Found</h3>
            <p>Case ID "{caseId || "None"}" ke liye koi record nahi mila.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="report-container">
      <Link to="/consultations" className="back-link">
        ← Back to My Consultations
      </Link>

      <header className="page-heading">
        <h2>Medical Assessment Report</h2>
        <p>Comprehensive review and clinical recommendations</p>
      </header>

      <div className="report-card">
        <div className="report-section">
          <h4>Patient Identity</h4>
          <div className="patient-grid">
            <div className="grid-item">
              <span>Full Name</span>
              <p>{data.patient.name}</p>
            </div>
            <div className="grid-item">
              <span>Demographics</span>
              <p>
                {data.patient.age}Y / {data.patient.gender}
              </p>
            </div>
            <div className="grid-item">
              <span>Case ID</span>
              <p>{data.patient.caseId}</p>
            </div>
            <div className="grid-item">
              <span>Consulted On</span>
              <p>{data.patient.date}</p>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h4>Clinical Summary</h4>
          <ul>
            <li>{data.summary}</li>
          </ul>
        </div>

        <div className="report-section">
          <h4>Observations</h4>
          <ul>
            {data.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>

        <div className="report-section">
          <h4>Treatment Plan</h4>
          <ul>
            {data.prescription.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="report-section" style={{ borderBottom: "none", marginBottom: 0 }}>
          <h4>Certified By</h4>
          <div className="consultant-badge">{data.doctor}</div>
        </div>
      </div>
    </div>
  );
}


