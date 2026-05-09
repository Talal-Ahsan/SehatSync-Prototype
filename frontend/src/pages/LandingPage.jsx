import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">University FYP Prototype</p>
          <h1 className="page-title">SehatSync Prototype</h1>
          <p className="page-subtitle">
            A clean healthcare workflow for patient symptom intake, AI-driven
            rule-based risk assessment, specialist recommendation, appointment
            flow, and doctor high-risk queue review.
          </p>
          <div className="actions">
            <Link className="btn" to="/login">
              Login
            </Link>
            <Link className="btn btn-secondary" to="/register">
              Register Patient
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <p className="eyebrow">30% Working Demo</p>
          <h2 className="section-title">Clinical Prototype Flow</h2>
          <div className="grid" style={{ marginTop: "18px" }}>
            <div className="card-muted">
              <strong>AI-driven risk assessment</strong>
              <p className="muted">
                Rule-based placeholder engine for a university demonstration.
              </p>
            </div>
            <div className="card-muted">
              <strong>Disease-specific prediction</strong>
              <p className="muted">
                Separate cardiovascular, hypertension, and diabetes risk cards.
              </p>
            </div>
            <div className="card-muted">
              <strong>Specialist recommendation</strong>
              <p className="muted">
                Triage directs high-risk patients to an appropriate specialist.
              </p>
            </div>
            <div className="card-muted">
              <strong>Appointment flow</strong>
              <p className="muted">
                Patients can book a prototype appointment with seeded doctors.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
