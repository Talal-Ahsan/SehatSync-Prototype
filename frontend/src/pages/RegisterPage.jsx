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
    <main className="auth-page">
      <section className="card auth-card">
        <p className="eyebrow">Patient Onboarding</p>
        <h1 className="page-title">Patient Registration</h1>
        <p className="page-subtitle">
          Create a patient account to use the SehatSync prototype.
        </p>

        {error && <p className="alert-error">{error}</p>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Full name</label>
              <input
                name="fullName"
                onChange={handleChange}
                placeholder="Full name"
                required
                value={formData.fullName}
              />
            </div>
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
          </div>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Phone number</label>
              <input
                name="phoneNumber"
                onChange={handleChange}
                placeholder="Phone number"
                value={formData.phoneNumber}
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
          </div>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Age</label>
              <input
                name="age"
                onChange={handleChange}
                placeholder="Age"
                required
                type="number"
                value={formData.age}
              />
            </div>
            <div className="form-field">
              <label>Gender</label>
              <input
                name="gender"
                onChange={handleChange}
                placeholder="Gender"
                required
                value={formData.gender}
              />
            </div>
          </div>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Location</label>
              <input
                name="location"
                onChange={handleChange}
                placeholder="Location"
                value={formData.location}
              />
            </div>
            <div className="form-field">
              <label>Language preference</label>
              <input
                name="languagePreference"
                onChange={handleChange}
                placeholder="Language preference"
                value={formData.languagePreference}
              />
            </div>
          </div>
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="muted" style={{ marginTop: "20px" }}>
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
