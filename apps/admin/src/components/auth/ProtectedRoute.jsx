import { Navigate, useLocation } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { SacredEmblem } from "../BrandMark";

const LoadingScreen = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      gap: "0.8rem",
      alignItems: "center",
      justifyContent: "center",
      background: "#fbf4e6",
      color: "#241d18",
      fontFamily: "Cormorant Garamond, Georgia, serif",
      fontSize: "1.4rem",
      fontWeight: 600,
    }}
  >
    <SacredEmblem size={42} color="#e65d20" />
    <span>Verifying admin session...</span>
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
  const { isAuthenticated, isAdmin, loading, logout } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    const websiteUrl =
      import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fbf4e6",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div
          className="sacred-frame"
          style={{ maxWidth: "460px", width: "100%", padding: "2.5rem 2rem" }}
        >
          <span
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "16px",
              background: "#fdeee6",
              color: "#e65d20",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1rem",
            }}
          >
            <ShieldAlert size={26} />
          </span>
          <h1 style={{ fontSize: "2.1rem", fontWeight: 600 }}>
            Administrator Access Required
          </h1>
          <p style={{ color: "#5d5146", fontSize: "0.9rem", marginTop: "0.6rem" }}>
            Your current account does not have administrator permissions for the
            PoojaDekho Admin Panel.
          </p>
          <div
            style={{
              marginTop: "1.5rem",
              display: "flex",
              justifyContent: "center",
              gap: "0.7rem",
              flexWrap: "wrap",
            }}
          >
            <a href={websiteUrl} className="btn-primary">
              Public Website
            </a>
            <button type="button" onClick={logout} className="btn-secondary">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
};
