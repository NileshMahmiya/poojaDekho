import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/auth/sign-up`, {
        fullName: formData.fullName,
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      setSuccessMessage(response.data.message || "Account created successfully! Please login.");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--main-bg, #120003)", minHeight: "100vh", color: "#fff" }}>
     
      <div style={{ maxWidth: "460px", margin: "3.5rem auto", padding: "2rem", background: "var(--card-bg, #1f0206)", borderRadius: "16px", border: "2px solid var(--gold-border, rgba(212, 175, 55, 0.5))", boxShadow: "0 15px 35px rgba(0,0,0,0.7)" }}>
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "3rem" }}>✨</div>
          <h2 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright, #fbbf24)", margin: "0.5rem 0" }}>
            Create Sacred Account
          </h2>
          <p style={{ color: "var(--text-gold, #d1d5db)", fontSize: "0.88rem" }}>
            Register to save addresses, track rituals & get spiritual guidance
          </p>
        </div>

        {errorMessage && (
          <div style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid #f87171", color: "#fca5a5", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            ⚠️ {errorMessage}
          </div>
        )}

        {successMessage && (
          <div style={{ background: "rgba(74, 222, 128, 0.15)", border: "1px solid #4ade80", color: "#4ade80", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            ✅ {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Full Name *</label>
            <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="e.g. Rahul Sharma" style={inputStyle} />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email Address *</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="e.g. rahul@example.com" style={inputStyle} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1.2rem" }}>
            <div>
              <label style={labelStyle}>Password *</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="••••••••" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Confirm Password *</label>
              <input type="password" name="confirmPassword" required value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" style={inputStyle} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", padding: "0.85rem", background: "linear-gradient(135deg, #d4af37, #b8860b)", border: "none", color: "#000", fontWeight: "800", fontSize: "1rem", borderRadius: "8px", cursor: loading ? "not-allowed" : "pointer" }}
          >
            {loading ? "Creating Account..." : "Register Now"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--text-gold, #d1d5db)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--gold-bright, #fbbf24)", fontWeight: "bold" }}>
            Login Here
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

const labelStyle = {
  display: "block",
  color: "var(--gold-bright, #fbbf24)",
  fontSize: "0.85rem",
  marginBottom: "0.4rem",
  fontWeight: "600",
};

export default SignUp;