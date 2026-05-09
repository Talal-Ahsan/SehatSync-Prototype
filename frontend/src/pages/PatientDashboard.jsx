import { Link, useNavigate } from "react-router-dom";

function PatientDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <main className="page">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Patient Portal</p>
          <h1 className="page-title">Patient Dashboard</h1>
          <p className="page-subtitle">
            View health actions and continue the prototype patient workflow.
          </p>
        </div>
        <button className="btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <section className="grid grid-3">
        <div className="card">
          <p className="eyebrow">Assessment</p>
          <h2>Risk Assessment</h2>
          <p className="muted">Submit symptoms and health indicators.</p>
          <Link className="btn" to="/patient/assessment">
            Start Risk Assessment
          </Link>
        </div>
        <div className="card">
          <p className="eyebrow">Results</p>
          <h2>Latest Result</h2>
          <p className="muted">Review your latest disease risk report.</p>
          <Link className="btn btn-secondary" to="/patient/result">
            View Result
          </Link>
        </div>
        <div className="card">
          <p className="eyebrow">Care</p>
          <h2>Appointments</h2>
          <p className="muted">See scheduled specialist appointments.</p>
          <Link className="btn btn-secondary" to="/patient/appointments">
            View Appointments
          </Link>
        </div>
      </section>
    </main>
  );
}

export default PatientDashboard;
