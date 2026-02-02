import "./HomePage.css";

export function HomePage() {
  return (
    <div className="home-page-legacy">
      {/* Mesh Gradient Background Layers */}
      <div className="mesh-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <header className="hero-hh">
        <div className="hero-grid-bg"></div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 content-col">
              <div className="pill-badge">
                +100,000 people improving their health
              </div>
              <h1 className="hero-h1">
                Understand Your <br />
                <span style={{ color: "var(--teal)" }}>Symptoms</span>
              </h1>
              <p className="hero-p">
                Just tell SympAl how you feel. It analyzes trusted medical
                sources and explains what it could mean — clearly and safely.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <button type="button" className="btn-check-symptoms">
                  Check My Symptoms
                </button>
                <button type="button" className="btn-how-works">
                  See how it works
                </button>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="portrait-wrapper">
                <div className="doctor-bg-glow"></div>
                <img
                  src="/doctorImageOnFrontPage.jpeg"
                  className="portrait-img rounded-5"
                  alt="Doctor"
                />
                <div className="box-reply-left">
                  <div className="avatar-hh">
                    <div className="rounded-circle legacy-ai-avatar">AI</div>
                  </div>
                  <div>
                    <div className="small legacy-ai-meta">
                      <span className="fw-bold text-dark">SympAl Bot</span>{" "}
                      <span className="text-muted">replied</span>
                    </div>
                    <div className="fw-bold legacy-ai-text">
                      Analysis complete. I've prepared a summary for your
                      doctor.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="stats-bar">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <h2 className="fw-800 mb-0">200+</h2>
                <p className="small text-muted mb-0">Medical Specialties</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <h2 className="fw-800 mb-0">2M+</h2>
                <p className="small text-muted mb-0">Consultations Supported</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <h2 className="fw-800 mb-0">8M+</h2>
                <p className="small text-muted mb-0">Clinician Hours Saved</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <h2 className="fw-800 mb-0">24/7</h2>
                <p className="small text-muted mb-0">Instant AI Availability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-hh section-padding">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-lg-8 mx-auto">
              <div className="pill-badge mb-3">Health Services</div>
              <h2 className="legacy-section-title">Next-Generation Care Delivery</h2>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card">
                <div className="icon-box">💬</div>
                <h3 className="legacy-card-title">Chat with AI Assistant</h3>
                <p className="text-muted">
                  Describe your concerns in plain language. Our AI evaluates
                  symptoms against 6,000+ disease presentations.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card">
                <div className="icon-box">📅</div>
                <h3 className="legacy-card-title">Book Consultations</h3>
                <p className="text-muted">
                  Skip the waiting room. Directly schedule in-person or video
                  slots with verified specialists.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card">
                <div className="icon-box">📋</div>
                <h3 className="legacy-card-title">Clinical Intake Reports</h3>
                <p className="text-muted">
                  AI generates a structured history (Chief Complaint &amp; HPI)
                  for your doctor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works section-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="app-window">
                <div className="p-4 legacy-window-top">
                  <div className="d-flex gap-2">
                    <span className="bg-danger rounded-circle legacy-dot"></span>
                    <span className="bg-warning rounded-circle legacy-dot"></span>
                    <span className="bg-success rounded-circle legacy-dot"></span>
                  </div>
                </div>
                <div className="p-4 legacy-window-body">
                  <div className="d-flex gap-3 mb-3">
                    <div className="step-num">AI</div>
                    <div className="p-3 rounded-4 shadow-sm legacy-window-bubble">
                      "I've noted your symptoms. Would you like to book a
                      specialist for a follow-up?"
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <h2 className="legacy-section-title mb-4">
                Your path to <br />
                better health
              </h2>

              <div className="d-flex gap-4 mb-4 align-items-start">
                <div className="step-circle">01</div>
                <div>
                  <h4 className="legacy-step-title">Describe Symptoms</h4>
                  <p className="text-muted small">
                    Talk to our AI health companion naturally. It uses NLP to
                    understand your story.
                  </p>
                </div>
              </div>

              <div className="d-flex gap-4 mb-4 align-items-start">
                <div className="step-circle">02</div>
                <div>
                  <h4 className="legacy-step-title">Talk to Expert AI</h4>
                  <p className="text-muted small">
                    Receive an instant risk assessment and clear explanations of
                    medical terms.
                  </p>
                </div>
              </div>

              <div className="d-flex gap-4 align-items-start">
                <div className="step-circle">03</div>
                <div>
                  <h4 className="legacy-step-title">Book Confirmed Slots</h4>
                  <p className="text-muted small">
                    Choose a time that works for you. We route you to the right
                    provider.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0 text-center">
        <div className="container">
          <h2 className="legacy-section-title mb-2">
            Turning Symptoms into Solutions
          </h2>
          <p className="text-muted mb-5 legacy-section-sub">
            Interventions designed for modern healthcare.
          </p>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="sol-ss-card">
                <div className="sol-ss-number ss-n-1">01</div>
                <h3 className="fw-bold h5">Smart Redirection</h3>
                <p className="text-muted">
                  Redirects minor cases to clinics, ensuring specialists focus
                  on emergencies.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="sol-ss-card">
                <div className="sol-ss-number ss-n-2">02</div>
                <h3 className="fw-bold h5">Inclusive Care</h3>
                <p className="text-muted">
                  Connecting patients with preferred providers to ensure comfort
                  and privacy.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="sol-ss-card">
                <div className="sol-ss-number ss-n-3">03</div>
                <h3 className="fw-bold h5">Automated Reporting</h3>
                <p className="text-muted">
                  Instant case summaries including precautions for your
                  healthcare provider.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="security-hh py-5">
        <div className="container py-lg-5">
          <div className="security-box p-5 rounded-5 shadow-lg">
            <div className="row align-items-center">
              <div className="col-lg-7 text-white">
                <div className="d-flex align-items-center gap-2 mb-3 legacy-security-label">
                  <span className="text-uppercase fw-bold small tracking-widest opacity-75">
                    Advanced Data Safeguards
                  </span>
                </div>
                <h2 className="text-white mb-4">Fortified Confidentiality</h2>
                <p className="opacity-75 mb-4">
                  We don&apos;t just protect data; we minimize it. Using{" "}
                  <strong>k-Anonymity</strong> and{" "}
                  <strong>Differential Privacy</strong>, we ensure your health
                  records are indistinguishable from thousands of others, making
                  re-identification mathematically impossible.[8, 9, 10]
                </p>
                <ul className="list-unstyled d-flex flex-wrap gap-3 legacy-security-list">
                  <li>Data Minimization</li>
                  <li>No PHI storage</li>
                  <li>AES-256 Encryption</li>
                </ul>
              </div>
              <div className="col-lg-5 d-none d-lg-block text-center legacy-shield-col">
                <div className="legacy-shield-icon">🛡️</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-new">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 footer-brand">
              <h2>
                SympAl<span style={{ color: "var(--teal)" }}>.</span>
              </h2>
              <p>
                Empowering 100,000+ users with clinical-grade AI insights and
                verified medical research.
              </p>
              <div className="d-flex gap-3 mt-4 legacy-socials">
                <button type="button" className="legacy-social-btn">
                  t
                </button>
                <button type="button" className="legacy-social-btn">
                  in
                </button>
              </div>
            </div>

            <div className="col-6 col-lg-2 offset-lg-1">
              <h4 className="footer-heading">Platform</h4>
              <ul className="footer-links">
                <li>AI Symptom Chat</li>
                <li>Book Consultation</li>
                <li>Clinical Reports</li>
              </ul>
            </div>

            <div className="col-6 col-lg-2">
              <h4 className="footer-heading">Trust &amp; Safety</h4>
              <ul className="footer-links">
                <li>Records</li>
                <li>Privacy Policy</li>
                <li>Medical Disclaimer</li>
              </ul>
            </div>

            <div className="col-lg-3 footer-cta-box">
              <h3>Ready for better health?</h3>
              <p>Join the ecosystem of agentic healthcare.</p>
              <button
                type="button"
                className="btn-check-symptoms py-3 px-4 legacy-footer-cta"
              >
                Check Symptoms Now
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© 2026 SympAl Healthcare. Verified for Clinical Integrity.</div>
            <div className="d-flex gap-4">
              <span>AES-256 &amp; TLS 1.3 Secure</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


