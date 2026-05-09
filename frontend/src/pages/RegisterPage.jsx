import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <main style={{ maxWidth: "620px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Patient Registration</h1>
      <p style={{ color: "#475569" }}>
        Registration form placeholder. Submission will be connected to the
        backend in a later step.
      </p>

      <div style={{ display: "grid", gap: "12px", marginTop: "24px" }}>
        <input placeholder="Full name" style={{ padding: "12px" }} />
        <input placeholder="Email" style={{ padding: "12px" }} />
        <input placeholder="Phone number" style={{ padding: "12px" }} />
        <input placeholder="Password" type="password" style={{ padding: "12px" }} />
        <button style={{ padding: "12px", cursor: "pointer" }}>
          Register
        </button>
      </div>

      <p style={{ marginTop: "20px" }}>
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </main>
  );
}

export default RegisterPage;
