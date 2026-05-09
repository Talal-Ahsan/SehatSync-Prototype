import { Link, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import RiskAssessmentForm from "./pages/RiskAssessmentForm.jsx";
import RiskResultPage from "./pages/RiskResultPage.jsx";

const navLinkStyle = {
  color: "#0f766e",
  fontWeight: "600",
  textDecoration: "none",
};

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        color: "#172554",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          padding: "16px 32px",
        }}
      >
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/"
            style={{
              ...navLinkStyle,
              color: "#164e63",
              fontSize: "22px",
            }}
          >
            SehatSync
          </Link>

          <div
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Link to="/login" style={navLinkStyle}>
              Login
            </Link>
            <Link to="/register" style={navLinkStyle}>
              Register
            </Link>
            <Link to="/patient/dashboard" style={navLinkStyle}>
              Patient
            </Link>
            <Link to="/doctor/dashboard" style={navLinkStyle}>
              Doctor
            </Link>
          </div>
        </nav>
      </header>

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
  );
}

export default App;
