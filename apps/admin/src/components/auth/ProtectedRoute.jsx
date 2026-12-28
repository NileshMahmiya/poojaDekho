import { Navigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LotusDivider, SacredEmblem } from "../BrandMark";

const LoadingScreen = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      gap: "0.85rem",
      alignItems: "center",
      justifyContent: "center",
      background: "#fff8e9",
      color: "#472d22",
      fontFamily: "Cormorant Garamond, Georgia, serif",
      fontSize: "1.35rem",
    }}
  >
    <SacredEmblem size={42} color="#c46a24" />
    <span>Verifying sacred session…</span>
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
          background: "#fff8e9",
          color: "#472d22",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div
          className="sacred-frame"
          style={{ maxWidth: "460px", width: "100%", padding: "2.8rem 2.2rem" }}
        >
          <SacredEmblem size={44} color="#c46a24" />
          <h1
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "2.1rem",
              marginTop: "1rem",
              color: "#472d22",
            }}
          >
            Administrator Access Required
          </h1>
          <LotusDivider style={{ margin: "1rem auto" }} />
          <p style={{ color: "#7c5e4e", fontSize: "0.92rem", lineHeight: 1.65 }}>
            Your current account does not have administrator permissions for the
            PoojaDekho Admin Panel.
          </p>
          <Link
            to="/"
            style={{
              display: "inline-block",
              marginTop: "1.5rem",
              padding: "0.7rem 1.8rem",
              borderRadius: "4px",
              background: "#c46a24",
              color: "#fff8e9",
              textDecoration: "none",
              fontSize: "0.88rem",
              fontWeight: 500,
            }}
          >
            Return to Portal
          </Link>
        </div>
      </div>
    );
  }

  return children;
};
