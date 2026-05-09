import { Link, NavLink, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import RiskAssessmentForm from "./pages/RiskAssessmentForm.jsx";
import RiskResultPage from "./pages/RiskResultPage.jsx";

const navItems = [
  { label: "Overview", path: "/" },
  { label: "Login", path: "/login" },
  { label: "Register", path: "/register" },
  { label: "Patient Portal", path: "/patient/dashboard" },
  { label: "Doctor Queue", path: "/doctor/dashboard" },
  { label: "Appointments", path: "/patient/appointments" },
];

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Link to="/" className="brand-title">
            SehatSync
          </Link>
          <div className="brand-subtitle">Health Platform</div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
              key={item.path}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/patient/dashboard"
            element={
              <ProtectedRoute requiredRole="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/assessment"
            element={
              <ProtectedRoute requiredRole="patient">
                <RiskAssessmentForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/result"
            element={
              <ProtectedRoute requiredRole="patient">
                <RiskResultPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/dashboard"
            element={
              <ProtectedRoute requiredRole="doctor">
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patient/appointments"
            element={
              <ProtectedRoute requiredRole="patient">
                <MyAppointments />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
