import { Link } from "react-router-dom";

const buttonStyle = {
  backgroundColor: "#0f766e",
  border: "none",
  borderRadius: "6px",
  color: "#ffffff",
  cursor: "pointer",
  display: "inline-block",
  fontWeight: "600",
  padding: "12px 18px",
  textDecoration: "none",
};

function LandingPage() {
  return (
    <main style={{ padding: "48px 32px" }}>
      <section style={{ maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ color: "#0f766e", fontWeight: "700" }}>
          University FYP Prototype
        </p>
        <h1 style={{ fontSize: "40px", marginBottom: "16px" }}>
          SehatSync Prototype
        </h1>
        <p style={{ color: "#475569", fontSize: "18px", lineHeight: "1.6" }}>
          A simple healthcare workflow for patient risk assessment, specialist
          recommendation, appointment booking, and doctor case review.
        </p>

        <div style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
          <Link to="/login" style={buttonStyle}>
            Login
          </Link>
          <Link
            to="/register"
            style={{
              ...buttonStyle,
              backgroundColor: "#ffffff",
              color: "#0f766e",
              border: "1px solid #0f766e",
            }}
          >
            Register
          </Link>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
