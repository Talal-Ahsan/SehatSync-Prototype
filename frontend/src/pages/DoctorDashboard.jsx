import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 32px" }}>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <h1>Doctor Dashboard</h1>
        <button onClick={handleLogout} style={{ cursor: "pointer", padding: "10px 14px" }}>
          Logout
        </button>
      </div>
      <p style={{ color: "#475569" }}>
        High-risk patient queue placeholder. Doctor queue API will be connected
        in a later step.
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
        <h2>High-Risk Cases</h2>
        <p>No cases loaded yet.</p>
      </section>
    </main>
  );
}

export default DoctorDashboard;
