import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import { AuthShell } from "../components/auth/AuthShell";
import { extractErrorMessage } from "../utils/media";

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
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
      const response = await apiClient.post("/auth/sign-up", {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      setSuccessMessage(
        response.data.message || "Account created successfully! Please sign in."
      );
      setTimeout(() => navigate("/login"), 1400);
    } catch (err) {
      setErrorMessage(
        extractErrorMessage(err, "Failed to create account. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Shubh Aarambh"
      title="Create Account"
      subtitle="Join PoojaDekho to save addresses, track sacred bookings, and explore Vedic traditions."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#c46a24", fontWeight: 600, textDecoration: "none" }}>
            Sign in here
          </Link>
        </>
      }
    >
      {errorMessage && (
        <div style={{ background: "#f9eded", border: "1px solid rgba(155,44,44,0.35)", color: "#9b2c2c", padding: "0.7rem 0.9rem", borderRadius: "4px", fontSize: "0.84rem", marginBottom: "1rem" }}>
          {errorMessage}
        </div>
      )}
      {successMessage && (
        <div style={{ background: "#eef5f0", border: "1px solid rgba(47,107,72,0.35)", color: "#2f6b48", padding: "0.7rem 0.9rem", borderRadius: "4px", fontSize: "0.84rem", marginBottom: "1rem" }}>
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="form-group">
          <label>Full Name *</label>
          <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="e.g. Aarav Sharma" />
        </div>
        <div className="form-group">
          <label>Email Address *</label>
          <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label>Password *</label>
          <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="At least 6 characters" />
        </div>
        <div className="form-group">
          <label>Confirm Password *</label>
          <input type="password" name="confirmPassword" required value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter your password" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-action"
          style={{ width: "100%", justifyContent: "center", padding: "0.82rem", marginTop: "0.35rem" }}
        >
          {loading ? "Creating Account…" : "Create Account"}
        </button>
      </form>
    </AuthShell>
  );
};

export default SignUp;
