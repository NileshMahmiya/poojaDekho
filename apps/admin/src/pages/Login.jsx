import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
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

      if (!isAdminUser) {
        setErrorMessage("This portal requires an administrator account.");
        return;
      }

      setSuccessMessage("Sign in successful. Redirecting...");
      const fromPath = location.state?.from?.pathname;
      const target = fromPath && fromPath.startsWith("/admin") ? fromPath : "/admin";
      setTimeout(() => navigate(target, { replace: true }), 350);
    } catch (err) {
      setErrorMessage(
        extractErrorMessage(err, "Login failed. Check your email and password.")
      );
    } finally {
      setLoading(false);
    }
  };

  const websiteUrl =
    import.meta.env.VITE_WEBSITE_URL || "http://localhost:3000";

  return (
    <AuthShell
      title="Admin Sign In"
      subtitle="Sign in with your administrator account to manage PoojaDekho."
      footer={
        <>
          Looking to book a pooja?{" "}
          <a
            href={websiteUrl}
            style={{ color: "#e65d20", fontWeight: 600, textDecoration: "none" }}
          >
            Visit PoojaDekho Website
          </a>
        </>
      }
    >
      {errorMessage && <div className="alert-banner error">{errorMessage}</div>}
      {successMessage && <div className="alert-banner success">{successMessage}</div>}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}
      >
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@poojadekho.com"
          />
        </div>

        <div className="form-group">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <label htmlFor="password">Password *</label>
            <Link
              to="/forgot-password"
              style={{
                color: "#e65d20",
                fontSize: "0.76rem",
                textDecoration: "none",
                fontWeight: 600,
              }}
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
              style={{ paddingRight: "2.75rem" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              style={{
                position: "absolute",
                right: "0.7rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "#5d5146",
                cursor: "pointer",
                display: "flex",
              }}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.55rem",
            fontSize: "0.84rem",
            color: "#3a2f26",
            cursor: "pointer",
            marginBottom: "1rem",
          }}
        >
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            style={{ accentColor: "#e65d20", width: "16px", height: "16px" }}
          />
          <span>Remember me on this device</span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="btn-action"
          style={{ width: "100%", minHeight: "46px" }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
