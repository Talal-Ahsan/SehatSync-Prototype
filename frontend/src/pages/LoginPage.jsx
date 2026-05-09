import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post("/auth/login", formData);
      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "patient") {
        navigate("/patient/dashboard");
        return;
      }

      if (user.role === "doctor") {
        navigate("/doctor/dashboard");
        return;
      }

      navigate("/");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ maxWidth: "520px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Login</h1>
      <p style={{ color: "#475569" }}>
        Login to continue using the SehatSync prototype.
      </p>

      {error && (
        <p style={{ color: "#b91c1c", fontWeight: "600", marginTop: "20px" }}>
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "12px", marginTop: "24px" }}
      >
        <input
          name="email"
          onChange={handleChange}
          placeholder="Email"
          required
          style={{ padding: "12px" }}
          type="email"
          value={formData.email}
        />
        <input
          name="password"
          onChange={handleChange}
          placeholder="Password"
          required
          style={{ padding: "12px" }}
          type="password"
          value={formData.password}
        />
        <button
          disabled={isSubmitting}
          style={{ padding: "12px", cursor: "pointer" }}
          type="submit"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p style={{ marginTop: "20px" }}>
        New patient? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

export default LoginPage;
