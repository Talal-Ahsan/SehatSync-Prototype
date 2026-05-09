import { Link } from "react-router-dom";

function MyAppointments() {
  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>My Appointments</h1>
      <p style={{ color: "#475569" }}>
        Appointment booking and appointment list placeholders.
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
        <h2>Upcoming Appointments</h2>
        <p>No appointments loaded yet.</p>
      </section>

      <p style={{ marginTop: "20px" }}>
        <Link to="/patient/dashboard">Back to dashboard</Link>
      </p>
    </main>
  );
}

export default MyAppointments;
