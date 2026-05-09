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
    <main className="page page-narrow">
      <div className="page-header">
        <p className="eyebrow">Patient Assessment</p>
        <h1 className="page-title">Risk Assessment</h1>
        <p className="page-subtitle">
          Submit your symptoms and health indicators for prototype risk
          assessment.
        </p>
      </div>

      {error && <p className="alert-error">{error}</p>}

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-section">
          <h2 className="section-title">Symptoms</h2>
          <div className="form-field">
            <label>Symptom description</label>
            <textarea
              name="symptomText"
              onChange={handleChange}
              placeholder="Describe your symptoms"
              required
              rows="4"
              value={formData.symptomText}
            />
          </div>
          <div className="form-field">
            <label>Input language</label>
            <select
              name="inputLanguage"
              onChange={handleChange}
              value={formData.inputLanguage}
            >
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
            </select>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Vitals</h2>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Blood pressure</label>
              <input
                name="bloodPressure"
                onChange={handleChange}
                placeholder="Blood pressure, e.g. 150/95"
                required
                value={formData.bloodPressure}
              />
            </div>
            <div className="form-field">
              <label>Glucose level</label>
              <input
                name="glucoseLevel"
                onChange={handleChange}
                placeholder="Glucose level"
                required
                type="number"
                value={formData.glucoseLevel}
              />
            </div>
            <div className="form-field">
              <label>Cholesterol level</label>
              <input
                name="cholesterolLevel"
                onChange={handleChange}
                placeholder="Cholesterol level"
                required
                type="number"
                value={formData.cholesterolLevel}
              />
            </div>
            <div className="form-field">
              <label>BMI</label>
              <input
                name="bmi"
                onChange={handleChange}
                placeholder="BMI"
                required
                type="number"
                value={formData.bmi}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Lifestyle Factors</h2>
          <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              checked={formData.smoking}
              name="smoking"
              onChange={handleChange}
              type="checkbox"
              style={{ width: "auto" }}
            />
            Smoking
          </label>
          <div className="grid grid-2">
            <div className="form-field">
              <label>Exercise level</label>
              <select
                name="exerciseLevel"
                onChange={handleChange}
                value={formData.exerciseLevel}
              >
                <option value="Low">Low exercise</option>
                <option value="Medium">Medium exercise</option>
                <option value="High">High exercise</option>
              </select>
            </div>
            <div className="form-field">
              <label>Diet</label>
              <input
                name="diet"
                onChange={handleChange}
                placeholder="Diet, e.g. High sugar"
                value={formData.diet}
              />
            </div>
          </div>
        </div>

        <div className="actions">
          <button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Submitting..." : "Submit Assessment"}
          </button>
          <Link className="btn btn-secondary" to="/patient/dashboard">
            Back to dashboard
          </Link>
        </div>
      </form>
    </main>
  );
}

export default RiskAssessmentForm;
