import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

const getBadgeClass = (riskTier) => {
  if (riskTier === "High") {
    return "badge badge-high";
  }

  if (riskTier === "Medium") {
    return "badge badge-medium";
  }

  return "badge badge-low";
};

const getLatestRiskResult = () => {
  const savedResult = localStorage.getItem("latestRiskResult");

  if (!savedResult) {
    return null;
  }

  try {
    return JSON.parse(savedResult);
  } catch (error) {
    return null;
  }
};

function RiskResultPage() {
  const [appointmentConfirmation, setAppointmentConfirmation] = useState(null);
  const [bookingError, setBookingError] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const latestRiskResult = getLatestRiskResult();
  const diseaseRiskResults = latestRiskResult?.diseaseRiskResults || [];
  const triageResult = latestRiskResult?.triageResult;
  const recommendedSpecialist = latestRiskResult?.recommendedSpecialist;
  const preventiveRecommendation = latestRiskResult?.preventiveRecommendation;

  const handleBookAppointment = async () => {
    setBookingError("");
    setIsBooking(true);

    try {
      const response = await api.post("/appointments/book", {
        recommendedSpecialist,
      });

      setAppointmentConfirmation(response.data);
    } catch (requestError) {
      setBookingError(
        requestError.response?.data?.message ||
          "Appointment booking failed. Please try again."
      );
    } finally {
      setIsBooking(false);
    }
  };

  if (!latestRiskResult) {
    return (
      <main className="page page-narrow">
        <section className="card">
          <h1 className="page-title">Risk Result</h1>
          <p className="page-subtitle">No risk assessment result found yet.</p>
          <div className="actions">
            <Link className="btn" to="/patient/assessment">
              Start Risk Assessment
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-header">
        <p className="eyebrow">Risk Report</p>
        <h1 className="page-title">Risk Result</h1>
        <p className="page-subtitle">
          Review your prototype disease risk results and triage recommendation.
        </p>
      </div>

      <section className="grid grid-3">
        {diseaseRiskResults.map((riskResult) => (
          <article key={riskResult.diseaseName} className="card">
            <h2>{riskResult.diseaseName}</h2>
            <p className="metric-value">
              {riskResult.riskPercentage}%
            </p>
            <span className={getBadgeClass(riskResult.riskTier)}>
              {riskResult.riskTier}
            </span>
            <p>
              <strong>Main Risk Factors:</strong>
            </p>
            {riskResult.mainRiskFactors?.length > 0 ? (
              <ul>
                {riskResult.mainRiskFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">No major risk factors listed.</p>
            )}
          </article>
        ))}
      </section>

      <section className="card" style={{ marginTop: "24px" }}>
        <h2>Triage Result</h2>
        <p>
          <strong>Symptom Category:</strong>{" "}
          {triageResult?.symptomCategory || "Not available"}
        </p>
        <p>
          <strong>Priority Level:</strong>{" "}
          {triageResult?.priorityLevel || "Not available"}
        </p>
        <p>
          <strong>Priority Score:</strong>{" "}
          {triageResult?.priorityScore ?? "Not available"}
        </p>
        <p>
          <strong>Recommended Specialist:</strong>{" "}
          {recommendedSpecialist || "No specialist required yet"}
        </p>

        {recommendedSpecialist ? (
          <div style={{ marginTop: "16px" }}>
            <button
              disabled={isBooking}
              onClick={handleBookAppointment}
            >
              {isBooking ? "Booking..." : "Book Recommended Appointment"}
            </button>
            {bookingError && (
              <p className="alert-error">{bookingError}</p>
            )}
          </div>
        ) : (
          <p className="muted" style={{ marginTop: "16px" }}>{preventiveRecommendation}</p>
        )}
      </section>

      {appointmentConfirmation && (
        <section className="card" style={{ marginTop: "24px" }}>
          <h2>Appointment Confirmation</h2>
          <p>
            <strong>Doctor:</strong> {appointmentConfirmation.doctor.fullName}
          </p>
          <p>
            <strong>Specialization:</strong>{" "}
            {appointmentConfirmation.doctor.specialization}
          </p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(
              appointmentConfirmation.appointment.appointmentDate
            ).toLocaleDateString()}
          </p>
          <p>
            <strong>Time:</strong>{" "}
            {appointmentConfirmation.appointment.appointmentTime}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span className="badge badge-low">
              {appointmentConfirmation.appointment.appointmentStatus}
            </span>
          </p>
          <Link className="btn btn-secondary" to="/patient/appointments">
            View My Appointments
          </Link>
        </section>
      )}

      <div className="actions">
        <Link className="btn btn-secondary" to="/patient/dashboard">
          Back to Patient Dashboard
        </Link>
        <Link className="btn" to="/patient/assessment">
          Run another assessment
        </Link>
      </div>
    </main>
  );
}

export default RiskResultPage;
