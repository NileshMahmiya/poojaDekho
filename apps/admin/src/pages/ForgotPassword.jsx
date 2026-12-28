import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import { AuthShell } from "../components/auth/AuthShell";
import { extractErrorMessage } from "../utils/media";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await apiClient.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });
      setMessage({ text: res.data.message || "OTP sent to your email.", type: "success" });
      setStep(2);
    } catch (err) {
      setMessage({ text: extractErrorMessage(err, "Failed to send OTP."), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await apiClient.post("/auth/verify-otp", {
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      });
      setResetToken(res.data.resetToken || "");
      setMessage({ text: res.data.message || "OTP verified!", type: "success" });
      setStep(3);
    } catch (err) {
      setMessage({ text: extractErrorMessage(err, "OTP verification failed."), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await apiClient.post("/auth/resend-otp", {
        email: email.trim().toLowerCase(),
      });
      setMessage({ text: res.data.message || "New OTP sent.", type: "success" });
    } catch (err) {
      setMessage({ text: extractErrorMessage(err, "Failed to resend OTP."), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setMessage({ text: "Passwords do not match.", type: "error" });
      return;
    }
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const res = await apiClient.post("/auth/reset-password", {
        resetToken,
        newPassword,
        confirmNewPassword,
      });
      setMessage({ text: res.data.message || "Password reset successful!", type: "success" });
      setTimeout(() => navigate("/login"), 1400);
    } catch (err) {
      setMessage({ text: extractErrorMessage(err, "Failed to reset password."), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Account Recovery"
      title="Recover Password"
      subtitle="Verify your email with a 6-digit code to set a new password securely."
      footer={
        <Link to="/login" style={{ color: "#c46a24", fontWeight: 600, textDecoration: "none" }}>
          ← Return to Sign In
        </Link>
      }
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(181,138,59,0.28)",
          paddingBottom: "0.75rem",
          marginBottom: "1.2rem",
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#7c5e4e",
        }}
      >
        <span style={{ color: step >= 1 ? "#c46a24" : undefined, fontWeight: step === 1 ? 600 : 400 }}>1. Email</span>
        <span style={{ color: step >= 2 ? "#c46a24" : undefined, fontWeight: step === 2 ? 600 : 400 }}>2. OTP</span>
        <span style={{ color: step >= 3 ? "#c46a24" : undefined, fontWeight: step === 3 ? 600 : 400 }}>3. Reset</span>
      </div>

      {message.text && (
        <div
          style={{
            background: message.type === "error" ? "#f9eded" : "#eef5f0",
            border: `1px solid ${message.type === "error" ? "rgba(155,44,44,0.35)" : "rgba(47,107,72,0.35)"}`,
            color: message.type === "error" ? "#9b2c2c" : "#2f6b48",
            padding: "0.7rem 0.9rem",
            borderRadius: "4px",
            fontSize: "0.84rem",
            marginBottom: "1rem",
          }}
        >
          {message.text}
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleRequestOtp} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="form-group">
            <label>Registered Email Address *</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <button type="submit" disabled={loading} className="btn-action" style={{ width: "100%", justifyContent: "center" }}>
            {loading ? "Sending OTP…" : "Send Verification OTP"}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="form-group">
            <label>Enter 6-Digit OTP *</label>
            <input type="text" required value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="123456" />
          </div>
          <button type="submit" disabled={loading} className="btn-action" style={{ width: "100%", justifyContent: "center" }}>
            {loading ? "Verifying…" : "Verify OTP"}
          </button>
          <button type="button" onClick={handleResendOtp} disabled={loading} className="btn-secondary" style={{ width: "100%" }}>
            Resend OTP
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleResetPassword} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="form-group">
            <label>New Password *</label>
            <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 6 characters" />
          </div>
          <div className="form-group">
            <label>Confirm New Password *</label>
            <input type="password" required value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Re-enter password" />
          </div>
          <button type="submit" disabled={loading} className="btn-action" style={{ width: "100%", justifyContent: "center" }}>
            {loading ? "Updating…" : "Save New Password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default ForgotPassword;
