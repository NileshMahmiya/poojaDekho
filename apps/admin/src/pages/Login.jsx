import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { extractErrorMessage } from "../utils/media";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const data = await login({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });

      setSuccessMessage("Login successful! Redirecting…");
      const fromPath = location.state?.from?.pathname;
      const target =
        fromPath || (data?.user?.userType === "admin" ? "/admin" : "/");
      setTimeout(() => navigate(target, { replace: true }), 400);
    } catch (err) {
      setErrorMessage(
        extractErrorMessage(err, "Login failed. Please check your credentials.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--main-bg, #120003)", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <div
        style={{
          maxWidth: "440px",
          margin: "4rem auto",
          padding: "2rem",
          background: "var(--card-bg, #1f0206)",
          borderRadius: "16px",
          border: "2px solid var(--gold-border, rgba(212, 175, 55, 0.5))",
          boxShadow: "0 15px 35px rgba(0,0,0,0.7)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "2.4rem" }}>🪔</div>
          <h2 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright, #fbbf24)", margin: "0.5rem 0" }}>
            PoojaDekho Login
          </h2>
          <p style={{ color: "var(--text-gold, #d1d5db)", fontSize: "0.88rem" }}>
            Sign in to access the admin panel &amp; manage bookings
          </p>
        </div>

        {errorMessage && (
          <div style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid #f87171", color: "#fca5a5", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div style={{ background: "rgba(74, 222, 128, 0.15)", border: "1px solid #4ade80", color: "#4ade80", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.2rem" }}>
            <label style={{ display: "block", color: "var(--gold-bright, #fbbf24)", fontSize: "0.85rem", marginBottom: "0.4rem", fontWeight: "600" }}>
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. admin@poojadekho.com"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
              <label style={{ color: "var(--gold-bright, #fbbf24)", fontSize: "0.85rem", fontWeight: "600" }}>
                Password *
              </label>
              <Link to="/forgot-password" style={{ color: "var(--gold-bright, #fbbf24)", fontSize: "0.8rem", textDecoration: "underline" }}>
                Forgot Password?
              </Link>
            </div>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingRight: "3.5rem" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "0.6rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#fbbf24",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "#f3e5ab", cursor: "pointer", marginBottom: "0.8rem" }}>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            Remember me
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.85rem",
              background: "linear-gradient(135deg, #d4af37, #b8860b)",
              border: "none",
              color: "#000",
              fontWeight: "800",
              fontSize: "1rem",
              borderRadius: "8px",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "0.5rem",
            }}
          >
            {loading ? "Signing in…" : "Login to Account"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--text-gold, #d1d5db)" }}>
          Don&apos;t have an account?{" "}
          <Link to="/signup" style={{ color: "var(--gold-bright, #fbbf24)", fontWeight: "bold" }}>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  background: "rgba(10, 0, 3, 0.8)",
  border: "1px solid var(--gold-border, rgba(212, 175, 55, 0.4))",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "0.9rem",
  outline: "none",
};

export default Login;
