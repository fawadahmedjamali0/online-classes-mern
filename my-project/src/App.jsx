import React from "react";
import { AuthContext, AuthProvider } from "./Context/AuthContext";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Common/Login/Login";
import Register from "./Pages/Common/Login/Register";
import ProtectedRoute from "./ProtectedRoutes";
import { useContext } from "react";

// Role routes
import StudentRoutes from "./Routes/StudentRoutes";
import InstructorRoutes from "./Routes/InstructorSecure";
import AdminRoutes from "./Routes/AdminRoutes";

// Public landing page
import LandingPage from "./Pages/Common/Login/LandingPage"; // 👈 add this

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} /> {/* 👈 show landing instead of redirect */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private Role-Based Routes */}
        {user?.role === "student" && (
          <Route element={<ProtectedRoute />}>{StudentRoutes()}</Route>
        )}

        {user?.role === "instructor" && (
          <Route element={<ProtectedRoute />}>{InstructorRoutes()}</Route>
        )}

        {user?.role === "admin" && (
          <Route element={<ProtectedRoute />}>{AdminRoutes()}</Route>
        )}

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
