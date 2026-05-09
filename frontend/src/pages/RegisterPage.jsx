import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

const initialFormData = {
  fullName: "",
  email: "",
  phoneNumber: "",
  password: "",
  age: "",
  gender: "",
  location: "",
  languagePreference: "English",
};

function RegisterPage() {
  const [formData, setFormData] = useState(initialFormData);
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
      await api.post("/auth/register", {
        ...formData,
        age: Number(formData.age),
        role: "patient",
      });

      navigate("/login");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ maxWidth: "620px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Patient Registration</h1>
      <p style={{ color: "#475569" }}>
        Create a patient account to use the SehatSync prototype.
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
          name="fullName"
          onChange={handleChange}
          placeholder="Full name"
          required
          style={{ padding: "12px" }}
          value={formData.fullName}
        />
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
          name="phoneNumber"
          onChange={handleChange}
          placeholder="Phone number"
          style={{ padding: "12px" }}
          value={formData.phoneNumber}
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
        <input
          name="age"
          onChange={handleChange}
          placeholder="Age"
          required
          style={{ padding: "12px" }}
          type="number"
          value={formData.age}
        />
        <input
          name="gender"
          onChange={handleChange}
          placeholder="Gender"
          required
          style={{ padding: "12px" }}
          value={formData.gender}
        />
        <input
          name="location"
          onChange={handleChange}
          placeholder="Location"
          style={{ padding: "12px" }}
          value={formData.location}
        />
        <input
          name="languagePreference"
          onChange={handleChange}
          placeholder="Language preference"
          style={{ padding: "12px" }}
          value={formData.languagePreference}
        />
        <button
          disabled={isSubmitting}
          style={{ padding: "12px", cursor: "pointer" }}
          type="submit"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>

      <p style={{ marginTop: "20px" }}>
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </main>
  );
}

export default RegisterPage;
