import { Link } from "react-router-dom";

const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  padding: "20px",
};

const getLatestRiskResult = () => {
  const savedResult = localStorage.getItem("latestRiskResult");

  if (!savedResult) {
    return null;
  }

  try {
    return JSON.parse(savedResult);
  } catch (error) {
    return null;
  }
};

function RiskResultPage() {
  const latestRiskResult = getLatestRiskResult();
  const diseaseRiskResults = latestRiskResult?.diseaseRiskResults || [];
  const triageResult = latestRiskResult?.triageResult;
  const recommendedSpecialist = latestRiskResult?.recommendedSpecialist;
  const preventiveRecommendation = latestRiskResult?.preventiveRecommendation;

  if (!latestRiskResult) {
    return (
      <main
        style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}
      >
        <h1>Risk Result</h1>
        <p style={{ color: "#475569" }}>
          No risk assessment result found yet.
        </p>
        <Link to="/patient/assessment">Start Risk Assessment</Link>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Risk Result</h1>
      <p style={{ color: "#475569" }}>
        Review your prototype disease risk results and triage recommendation.
      </p>

      <section
        style={{
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          marginTop: "24px",
        }}
      >
        {diseaseRiskResults.map((riskResult) => (
          <article key={riskResult.diseaseName} style={cardStyle}>
            <h2>{riskResult.diseaseName}</h2>
            <p style={{ fontSize: "28px", fontWeight: "700", margin: "8px 0" }}>
              {riskResult.riskPercentage}%
            </p>
            <p>
              <strong>Risk Tier:</strong> {riskResult.riskTier}
            </p>
            <p>
              <strong>Main Risk Factors:</strong>
            </p>
            {riskResult.mainRiskFactors?.length > 0 ? (
              <ul>
                {riskResult.mainRiskFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#475569" }}>No major risk factors listed.</p>
            )}
          </article>
        ))}
      </section>

      <section style={{ ...cardStyle, marginTop: "24px" }}>
        <h2>Triage Result</h2>
        <p>
          <strong>Symptom Category:</strong>{" "}
          {triageResult?.symptomCategory || "Not available"}
        </p>
        <p>
          <strong>Priority Level:</strong>{" "}
          {triageResult?.priorityLevel || "Not available"}
        </p>
        <p>
          <strong>Priority Score:</strong>{" "}
          {triageResult?.priorityScore ?? "Not available"}
        </p>
        <p>
          <strong>Recommended Specialist:</strong>{" "}
          {recommendedSpecialist || "No specialist required yet"}
        </p>

        {recommendedSpecialist ? (
          <div style={{ marginTop: "16px" }}>
            <button disabled style={{ cursor: "not-allowed", padding: "12px" }}>
              Book Recommended Appointment
            </button>
            <p style={{ color: "#475569" }}>
              Appointment booking will be connected next.
            </p>
          </div>
        ) : (
          <p style={{ color: "#475569", marginTop: "16px" }}>
            {preventiveRecommendation}
          </p>
        )}
      </section>

      <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
        <Link to="/patient/dashboard">Back to Patient Dashboard</Link>
        <Link to="/patient/assessment">Run another assessment</Link>
      </div>
    </main>
  );
}

export default RiskResultPage;
