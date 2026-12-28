import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (formData.newPassword !== formData.confirmNewPassword) {
      setMessage({ text: "New passwords do not match.", type: "error" });
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth/change-password`, {
        email: formData.email.trim().toLowerCase(),
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        confirmNewPassword: formData.confirmNewPassword,
      });

      setMessage({ text: res.data.message || "Password changed successfully!", type: "success" });
      setFormData({ email: "", currentPassword: "", newPassword: "", confirmNewPassword: "" });
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Failed to change password.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--main-bg, #120003)", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <div style={{ maxWidth: "480px", margin: "4rem auto", padding: "2rem", background: "var(--card-bg, #1f0206)", borderRadius: "16px", border: "2px solid var(--gold-border, rgba(212, 175, 55, 0.5))" }}>
        <h2 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright, #fbbf24)", textAlign: "center", marginBottom: "1.5rem" }}>
          🔑 Change Password
        </h2>

        {message.text && (
          <div style={{ background: message.type === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(74, 222, 128, 0.15)", border: `1px solid ${message.type === "error" ? "#f87171" : "#4ade80"}`, color: message.type === "error" ? "#fca5a5" : "#4ade80", padding: "0.75rem", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center" }}>
            {message.type === "error" ? "⚠️ " : "✅ "}
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email Address *</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="e.g. rahul@example.com" style={inputStyle} />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Current Password *</label>
            <input type="password" name="currentPassword" required value={formData.currentPassword} onChange={handleChange} placeholder="••••••••" style={inputStyle} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1.5rem" }}>
            <div>
              <label style={labelStyle}>New Password *</label>
              <input type="password" name="newPassword" required value={formData.newPassword} onChange={handleChange} placeholder="••••••••" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Confirm New Password *</label>
              <input type="password" name="confirmNewPassword" required value={formData.confirmNewPassword} onChange={handleChange} placeholder="••••••••" style={inputStyle} />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ width: "100%", padding: "0.85rem", background: "linear-gradient(135deg, #d4af37, #b8860b)", border: "none", color: "#000", fontWeight: "800", fontSize: "1rem", borderRadius: "8px", cursor: "pointer" }}>
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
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

export default ChangePassword;