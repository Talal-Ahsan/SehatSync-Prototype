function DoctorDashboard() {
  return (
    <main style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Doctor Dashboard</h1>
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
