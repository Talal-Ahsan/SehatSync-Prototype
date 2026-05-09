import { Link } from "react-router-dom";

function RiskResultPage() {
  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Risk Result</h1>
      <p style={{ color: "#475569" }}>
        Risk results will appear here after the assessment API is connected.
      </p>

      <section
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          marginTop: "24px",
          padding: "20px",
        }}
      >
        <h2>Prototype Result Placeholder</h2>
        <p>Cardiovascular Disease, Hypertension, and Diabetes risk cards will be shown here.</p>
      </section>

      <p style={{ marginTop: "20px" }}>
        <Link to="/patient/assessment">Run another assessment</Link>
      </p>
    </main>
  );
}

export default RiskResultPage;
