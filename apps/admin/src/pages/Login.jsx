import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/auth/AuthShell";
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

      const isAdminUser =
        String(data?.user?.userType || data?.user?.role || "").toLowerCase() ===
        "admin";

      setSuccessMessage("Sign in successful. Redirecting…");
      const fromPath = location.state?.from?.pathname;
      const target = fromPath || (isAdminUser ? "/admin" : "/");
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
    <AuthShell
      eyebrow="Swagatam"
      title="Welcome Back"
      subtitle="Sign in to access your sacred bookings or manage PoojaDekho operations."
      footer={
        <>
          New to PoojaDekho?{" "}
          <Link
            to="/signup"
            style={{ color: "#c46a24", fontWeight: 600, textDecoration: "none" }}
          >
            Create an account
          </Link>
        </>
      }
    >
      {errorMessage && <div style={errorBanner}>{errorMessage}</div>}
      {successMessage && <div style={successBanner}>{successMessage}</div>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-group">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <label htmlFor="password">Password *</label>
            <Link
              to="/forgot-password"
              style={{ color: "#c46a24", fontSize: "0.78rem", textDecoration: "none", fontWeight: 500 }}
            >
              Forgot password?
            </Link>
          </div>
          <div style={{ position: "relative" }}>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={{ paddingRight: "3.75rem" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              style={{
                position: "absolute",
                right: "0.7rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "#7c5e4e",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.55rem",
            fontSize: "0.86rem",
            color: "#5a3e31",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            style={{ accentColor: "#c46a24", width: "16px", height: "16px" }}
          />
          Remember me on this device
        </label>

        <button
          type="submit"
          disabled={loading}
          className="btn-action"
          style={{ width: "100%", justifyContent: "center", padding: "0.82rem" }}
        >
          {loading ? "Signing In…" : "Sign In"}
        </button>
      </form>
    </AuthShell>
  );
};

const errorBanner = {
  background: "#f9eded",
  border: "1px solid rgba(155, 44, 44, 0.35)",
  color: "#9b2c2c",
  padding: "0.7rem 0.9rem",
  borderRadius: "4px",
  fontSize: "0.84rem",
  marginBottom: "1rem",
};

const successBanner = {
  background: "#eef5f0",
  border: "1px solid rgba(47, 107, 72, 0.35)",
  color: "#2f6b48",
  padding: "0.7rem 0.9rem",
  borderRadius: "4px",
  fontSize: "0.84rem",
  marginBottom: "1rem",
};

export default Login;
