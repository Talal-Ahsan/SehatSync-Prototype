import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  marginTop: "16px",
  padding: "20px",
};

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get("/appointments/my");
        setAppointments(response.data.appointments || []);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Failed to load appointments. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}>
      <h1>My Appointments</h1>
      <p style={{ color: "#475569" }}>
        Review your scheduled SehatSync appointments.
      </p>

      <section
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          marginTop: "24px",
          padding: "20px",
        }}
      >
        <h2>Upcoming Appointments</h2>
        {isLoading && <p>Loading appointments...</p>}
        {error && <p style={{ color: "#b91c1c", fontWeight: "600" }}>{error}</p>}
        {!isLoading && !error && appointments.length === 0 && (
          <p>No appointments found.</p>
        )}
        {!isLoading &&
          !error &&
          appointments.map((appointment) => (
            <article key={appointment._id} style={cardStyle}>
              <p>
                <strong>Doctor:</strong>{" "}
                {appointment.doctorId?.userId?.fullName || "Not available"}
              </p>
              <p>
                <strong>Specialization:</strong>{" "}
                {appointment.doctorId?.specialization || "Not available"}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(appointment.appointmentDate).toLocaleDateString()}
              </p>
              <p>
                <strong>Time:</strong> {appointment.appointmentTime}
              </p>
              <p>
                <strong>Status:</strong> {appointment.appointmentStatus}
              </p>
            </article>
          ))}
      </section>

      <p style={{ marginTop: "20px" }}>
        <Link to="/patient/dashboard">Back to dashboard</Link>
      </p>
    </main>
  );
}

export default MyAppointments;
