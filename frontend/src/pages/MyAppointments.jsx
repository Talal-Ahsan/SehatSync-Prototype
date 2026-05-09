import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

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
    <main className="page">
      <div className="page-header">
        <p className="eyebrow">Appointments</p>
        <h1 className="page-title">My Appointments</h1>
        <p className="page-subtitle">
          Review your scheduled SehatSync appointments.
        </p>
      </div>

      <section className="card">
        <h2>Upcoming Appointments</h2>
        {isLoading && <p>Loading appointments...</p>}
        {error && <p className="alert-error">{error}</p>}
        {!isLoading && !error && appointments.length === 0 && (
          <p>No appointments found.</p>
        )}
        {!isLoading && !error && appointments.length > 0 && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      {appointment.doctorId?.userId?.fullName ||
                        "Not available"}
                    </td>
                    <td>{appointment.doctorId?.specialization || "Not available"}</td>
                    <td>
                      {new Date(appointment.appointmentDate).toLocaleDateString()}
                    </td>
                    <td>{appointment.appointmentTime}</td>
                    <td>
                      <span className="badge badge-low">
                        {appointment.appointmentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="actions">
        <Link className="btn btn-secondary" to="/patient/dashboard">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}

export default MyAppointments;
