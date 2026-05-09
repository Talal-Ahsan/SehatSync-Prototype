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
    <main className="auth-page">
      <section className="card auth-card">
        <p className="eyebrow">SehatSync</p>
        <h1 className="page-title">Login</h1>
        <p className="page-subtitle">
          Login to continue using the SehatSync prototype.
        </p>

        {error && <p className="alert-error">{error}</p>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input
              name="email"
              onChange={handleChange}
              placeholder="Email"
              required
              type="email"
              value={formData.email}
            />
          </div>
          <div className="form-field">
            <label>Password</label>
            <input
              name="password"
              onChange={handleChange}
              placeholder="Password"
              required
              type="password"
              value={formData.password}
            />
          </div>
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="muted" style={{ marginTop: "20px" }}>
          New patient? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
