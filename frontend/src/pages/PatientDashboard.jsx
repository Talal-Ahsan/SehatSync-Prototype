import { Link } from "react-router-dom";

const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  padding: "20px",
};

function PatientDashboard() {
  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Patient Dashboard</h1>
      <p style={{ color: "#475569" }}>
        View health actions and continue the prototype patient workflow.
      </p>

      <section
        style={{
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          marginTop: "28px",
        }}
      >
        <div style={cardStyle}>
          <h2>Risk Assessment</h2>
          <p>Submit symptoms and health indicators.</p>
          <Link to="/patient/assessment">Start assessment</Link>
        </div>
        <div style={cardStyle}>
          <h2>Latest Result</h2>
          <p>Review the latest risk result placeholder.</p>
          <Link to="/patient/result">View result</Link>
        </div>
        <div style={cardStyle}>
          <h2>Appointments</h2>
          <p>See appointment booking placeholder.</p>
          <Link to="/patient/appointments">View appointments</Link>
        </div>
      </section>
    </main>
  );
}

export default PatientDashboard;
