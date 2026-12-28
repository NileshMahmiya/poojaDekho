import React from "react";
import { Navigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const LoadingScreen = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#1a0004",
      color: "#fbbf24",
      fontFamily: "Cormorant Garamond, Georgia, serif",
      fontSize: "1.25rem",
    }}
  >
    Verifying session…
  </div>
);

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

export const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1a0004",
          color: "#fff8e9",
          padding: "2rem",
          textAlign: "center",
          gap: "1rem",
        }}
      >
        <h1 style={{ fontFamily: "Cormorant Garamond, serif", color: "#fbbf24" }}>
          Administrator Access Required
        </h1>
        <p style={{ maxWidth: "420px", color: "#f3e5ab", fontSize: "0.95rem" }}>
          Your current account does not have administrator permissions for the
          PoojaDekho Admin Panel.
        </p>
        <Link
          to="/"
          style={{
            padding: "0.65rem 1.5rem",
            borderRadius: "6px",
            background: "#c46a24",
            color: "#fff8e9",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Return Home
        </Link>
      </div>
    );
  }

  return children;
};
