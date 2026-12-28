import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const ForgotPassword = () => {
  const navigate = useNavigate();
  // Steps: 1: Request OTP, 2: Verify OTP, 3: Reset Password
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // STEP 1: Request OTP
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/forgot-password`, { email: email.trim().toLowerCase() });
      setMessage({ text: res.data.message || "OTP sent to your email address.", type: "success" });
      setStep(2);
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Failed to send OTP.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/verify-otp`, { email: email.trim().toLowerCase(), otp });
      setResetToken(res.data.resetToken || "");
      setMessage({ text: res.data.message || "OTP verified successfully!", type: "success" });
      setStep(3);
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "OTP verification failed.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP Handler
  const handleResendOtp = async () => {
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/resend-otp`, { email: email.trim().toLowerCase() });
      setMessage({ text: res.data.message || "New OTP sent to email.", type: "success" });
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Failed to resend OTP.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setMessage({ text: "Passwords do not match.", type: "error" });
      return;
    }
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        resetToken,
        newPassword,
        confirmNewPassword,
      });
      setMessage({ text: res.data.message || "Password reset successful! Please login.", type: "success" });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Failed to reset password.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--main-bg, #120003)", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <div style={{ maxWidth: "440px", margin: "4rem auto", padding: "2rem", background: "var(--card-bg, #1f0206)", borderRadius: "16px", border: "2px solid var(--gold-border, rgba(212, 175, 55, 0.5))" }}>
        <h2 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright, #fbbf24)", textAlign: "center", marginBottom: "0.5rem" }}>
          🔑 Recover Password
        </h2>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", fontSize: "0.8rem", color: "var(--text-gold, #d1d5db)" }}>
          <span style={{ color: step >= 1 ? "#fbbf24" : "inherit", fontWeight: step === 1 ? "bold" : "normal" }}>1. Email</span>
          <span>→</span>
          <span style={{ color: step >= 2 ? "#fbbf24" : "inherit", fontWeight: step === 2 ? "bold" : "normal" }}>2. OTP</span>
          <span>→</span>
          <span style={{ color: step >= 3 ? "#fbbf24" : "inherit", fontWeight: step === 3 ? "bold" : "normal" }}>3. New Password</span>
        </div>

        {message.text && (
          <div style={{ background: message.type === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(74, 222, 128, 0.15)", border: `1px solid ${message.type === "error" ? "#f87171" : "#4ade80"}`, color: message.type === "error" ? "#fca5a5" : "#4ade80", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            {message.type === "error" ? "⚠️ " : "✅ "}
            {message.text}
          </div>
        )}

        {/* STEP 1 FORM */}
        {step === 1 && (
          <form onSubmit={handleRequestOtp}>
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={labelStyle}>Registered Email Address *</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" style={inputStyle} />
            </div>
            <button type="submit" disabled={loading} style={btnStyle}>
              {loading ? "Sending OTP..." : "Send Verification OTP"}
            </button>
          </form>
        )}

        {/* STEP 2 FORM */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Enter 6-Digit OTP *</label>
              <input type="text" required value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="e.g. 123456" style={inputStyle} />
            </div>
            <button type="submit" disabled={loading} style={btnStyle}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button type="button" onClick={handleResendOtp} disabled={loading} style={{ background: "transparent", border: "none", color: "#fbbf24", width: "100%", marginTop: "0.8rem", cursor: "pointer", fontSize: "0.85rem", textDecoration: "underline" }}>
              Didn't receive OTP? Resend
            </button>
          </form>
        )}

        {/* STEP 3 FORM */}
        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>New Password *</label>
              <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" style={inputStyle} />
            </div>
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={labelStyle}>Confirm New Password *</label>
              <input type="password" required value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="••••••••" style={inputStyle} />
            </div>
            <button type="submit" disabled={loading} style={btnStyle}>
              {loading ? "Resetting..." : "Save New Password"}
            </button>
          </form>
        )}

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link to="/login" style={{ color: "var(--gold-bright, #fbbf24)", fontSize: "0.85rem" }}>
            ← Return to Login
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

const btnStyle = {
  width: "100%",
  padding: "0.85rem",
  background: "linear-gradient(135deg, #d4af37, #b8860b)",
  border: "none",
  color: "#000",
  fontWeight: "800",
  fontSize: "1rem",
  borderRadius: "8px",
  cursor: "pointer",
};

export default ForgotPassword;