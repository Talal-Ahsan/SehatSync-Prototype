import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <main style={{ maxWidth: "520px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Login</h1>
      <p style={{ color: "#475569" }}>
        Login form placeholder. Backend connection will be added in a later
        step.
      </p>

      <div style={{ display: "grid", gap: "12px", marginTop: "24px" }}>
        <input placeholder="Email" style={{ padding: "12px" }} />
        <input placeholder="Password" type="password" style={{ padding: "12px" }} />
        <button style={{ padding: "12px", cursor: "pointer" }}>Login</button>
      </div>

      <p style={{ marginTop: "20px" }}>
        New patient? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

export default LoginPage;
