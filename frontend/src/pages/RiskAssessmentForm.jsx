import { Link } from "react-router-dom";

function RiskAssessmentForm() {
  return (
    <main style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Risk Assessment</h1>
      <p style={{ color: "#475569" }}>
        Health input form placeholder. Backend submission will be connected in a
        later step.
      </p>

      <div style={{ display: "grid", gap: "12px", marginTop: "24px" }}>
        <textarea
          placeholder="Describe your symptoms"
          rows="4"
          style={{ padding: "12px" }}
        />
        <input placeholder="Blood pressure, e.g. 150/95" style={{ padding: "12px" }} />
        <input placeholder="Glucose level" type="number" style={{ padding: "12px" }} />
        <input
          placeholder="Cholesterol level"
          type="number"
          style={{ padding: "12px" }}
        />
        <input placeholder="BMI" type="number" style={{ padding: "12px" }} />
        <button style={{ padding: "12px", cursor: "pointer" }}>
          Submit Assessment
        </button>
      </div>

      <p style={{ marginTop: "20px" }}>
        <Link to="/patient/dashboard">Back to dashboard</Link>
      </p>
    </main>
  );
}

export default RiskAssessmentForm;
