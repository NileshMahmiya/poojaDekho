import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import apiClient from "../services/apiClient";
import { useAuth } from "../context/AuthContext";
import { extractErrorMessage } from "../utils/media";
import { LotusDivider } from "../components/BrandMark";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [formData, setFormData] = useState({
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
      const res = await apiClient.post("/auth/change-password", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        confirmNewPassword: formData.confirmNewPassword,
      });

      setMessage({
        text: res.data.message || "Password changed successfully. Please sign in again.",
        type: "success",
      });
      setFormData({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
      await logout();
      setTimeout(() => navigate("/login"), 1400);
    } catch (err) {
      setMessage({ text: extractErrorMessage(err, "Failed to change password."), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#fff8e9" }}>
      <Navbar />
      <main style={{ flex: 1, padding: "4rem 1.25rem" }}>
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.24em", textTransform: "uppercase", color: "#c46a24" }}>
              Account Security
            </p>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2.4rem", marginTop: "0.3rem", color: "#472d22" }}>
              Change Password
            </h1>
            <LotusDivider style={{ margin: "0.75rem auto" }} />
          </div>

          <div className="sacred-frame" style={{ padding: "2rem" }}>
            {message.text && (
              <div
                style={{
                  background: message.type === "error" ? "#f9eded" : "#eef5f0",
                  border: `1px solid ${message.type === "error" ? "rgba(155,44,44,0.35)" : "rgba(47,107,72,0.35)"}`,
                  color: message.type === "error" ? "#9b2c2c" : "#2f6b48",
                  padding: "0.7rem 0.9rem",
                  borderRadius: "4px",
                  fontSize: "0.84rem",
                  marginBottom: "1.1rem",
                }}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="form-group">
                <label>Current Password *</label>
                <input type="password" name="currentPassword" required value={formData.currentPassword} onChange={handleChange} placeholder="Enter current password" />
              </div>
              <div className="form-group">
                <label>New Password *</label>
                <input type="password" name="newPassword" required value={formData.newPassword} onChange={handleChange} placeholder="At least 6 characters" />
              </div>
              <div className="form-group">
                <label>Confirm New Password *</label>
                <input type="password" name="confirmNewPassword" required value={formData.confirmNewPassword} onChange={handleChange} placeholder="Re-enter new password" />
              </div>
              <button type="submit" disabled={loading} className="btn-action" style={{ width: "100%", justifyContent: "center", padding: "0.82rem", marginTop: "0.35rem" }}>
                {loading ? "Updating Password…" : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ChangePassword;
