import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

const initialFormData = {
  symptomText: "",
  inputLanguage: "English",
  bloodPressure: "",
  glucoseLevel: "",
  cholesterolLevel: "",
  bmi: "",
  smoking: false,
  exerciseLevel: "Low",
  diet: "",
};

function RiskAssessmentForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { checked, name, type, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await api.post("/risk/assess", {
        symptomText: formData.symptomText,
        inputLanguage: formData.inputLanguage,
        bloodPressure: formData.bloodPressure,
        glucoseLevel: Number(formData.glucoseLevel),
        cholesterolLevel: Number(formData.cholesterolLevel),
        bmi: Number(formData.bmi),
        lifestyleFactors: {
          smoking: formData.smoking,
          exerciseLevel: formData.exerciseLevel,
          diet: formData.diet,
        },
      });

      localStorage.setItem("latestRiskResult", JSON.stringify(response.data));
      navigate("/patient/result");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Risk assessment failed. Please check your input and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>Risk Assessment</h1>
      <p style={{ color: "#475569" }}>
        Submit your symptoms and health indicators for prototype risk
        assessment.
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
        <textarea
          name="symptomText"
          onChange={handleChange}
          placeholder="Describe your symptoms"
          required
          rows="4"
          style={{ padding: "12px" }}
          value={formData.symptomText}
        />
        <select
          name="inputLanguage"
          onChange={handleChange}
          style={{ padding: "12px" }}
          value={formData.inputLanguage}
        >
          <option value="English">English</option>
          <option value="Urdu">Urdu</option>
        </select>
        <input
          name="bloodPressure"
          onChange={handleChange}
          placeholder="Blood pressure, e.g. 150/95"
          required
          style={{ padding: "12px" }}
          value={formData.bloodPressure}
        />
        <input
          name="glucoseLevel"
          onChange={handleChange}
          placeholder="Glucose level"
          required
          style={{ padding: "12px" }}
          type="number"
          value={formData.glucoseLevel}
        />
        <input
          name="cholesterolLevel"
          onChange={handleChange}
          placeholder="Cholesterol level"
          required
          style={{ padding: "12px" }}
          type="number"
          value={formData.cholesterolLevel}
        />
        <input
          name="bmi"
          onChange={handleChange}
          placeholder="BMI"
          required
          style={{ padding: "12px" }}
          type="number"
          value={formData.bmi}
        />
        <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <input
            checked={formData.smoking}
            name="smoking"
            onChange={handleChange}
            type="checkbox"
          />
          Smoking
        </label>
        <select
          name="exerciseLevel"
          onChange={handleChange}
          style={{ padding: "12px" }}
          value={formData.exerciseLevel}
        >
          <option value="Low">Low exercise</option>
          <option value="Medium">Medium exercise</option>
          <option value="High">High exercise</option>
        </select>
        <input
          name="diet"
          onChange={handleChange}
          placeholder="Diet, e.g. High sugar"
          style={{ padding: "12px" }}
          value={formData.diet}
        />
        <button
          disabled={isSubmitting}
          style={{ padding: "12px", cursor: "pointer" }}
          type="submit"
        >
          {isSubmitting ? "Submitting..." : "Submit Assessment"}
        </button>
      </form>

      <p style={{ marginTop: "20px" }}>
        <Link to="/patient/dashboard">Back to dashboard</Link>
      </p>
    </main>
  );
}

export default RiskAssessmentForm;
