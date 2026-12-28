import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/apiClient";
import { LotusDivider } from "../components/BrandMark";

const DashboardHome = () => {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get("/admin/");
      if (response.data && response.data.status) {
        setData(response.data);
      } else {
        setError("Failed to fetch dashboard data.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect to admin API."
      );
    } finally {
      setLoading(false);
    }
  };

  const mainStats = [
    { id: 1, icon: "🪔", count: data?.totalBookings ?? 0, label: "Total Bookings", path: "/admin/bookings" },
    { id: 2, icon: "👥", count: data?.totalUser ?? 0, label: "Registered Devotees", path: "/admin/users" },
    { id: 3, icon: "✨", count: data?.totalPooja ?? 0, label: "Available Poojas", path: "/admin/poojas" },
    { id: 4, icon: "◈", count: data?.totalCategories ?? 0, label: "Pooja Categories", path: "/admin/pooja-categories" },
    { id: 5, icon: "✉️", count: data?.totalContacts ?? 0, label: "Contact Inquiries", path: "/admin/inquiries" },
  ];

  const bookingStatusStats = [
    { id: "pending", count: data?.pendingBooking ?? 0, label: "Pending", color: "#b58a3b" },
    { id: "processing", count: data?.processingBooking ?? 0, label: "Processing", color: "#c46a24" },
    { id: "completed", count: data?.completedBooking ?? 0, label: "Completed", color: "#2f6b48" },
    { id: "cancelled", count: data?.cancelledBooking ?? 0, label: "Cancelled", color: "#9b2c2c" },
  ];

  const contactStatusStats = [
    { id: "pending", count: data?.pendingContact ?? 0, label: "Pending", color: "#b58a3b" },
    { id: "contacted", count: data?.contactedContact ?? 0, label: "Contacted", color: "#c46a24" },
    { id: "completed", count: data?.completedContact ?? 0, label: "Resolved", color: "#2f6b48" },
  ];

  return (
    <div>
      {/* Header Banner */}
      <div className="page-title-bar">
        <div>
          <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c46a24" }}>
            PoojaDekho Operations
          </p>
          <h1>Dashboard Overview</h1>
        </div>
        <button type="button" onClick={fetchDashboardData} className="btn-secondary">
          Refresh Metrics
        </button>
      </div>

      {error && (
        <div
          style={{
            background: "#f9eded",
            border: "1px solid rgba(155, 44, 44, 0.35)",
            color: "#9b2c2c",
            padding: "0.85rem 1.1rem",
            borderRadius: "4px",
            marginBottom: "1.5rem",
            fontSize: "0.88rem",
          }}
        >
          {error}
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="stats-grid">
        {mainStats.map((stat) => (
          <button
            key={stat.id}
            type="button"
            onClick={() => navigate(stat.path)}
            className="stat-card"
            style={{ width: "100%", textAlign: "left", cursor: "pointer" }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <div className="count">{loading ? "—" : stat.count}</div>
              <div className="label">{stat.label}</div>
            </div>
          </button>
        ))}
      </div>

      <LotusDivider style={{ margin: "0.5rem 0 2rem" }} />

      {/* Breakdown Panels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-header">
            <h2>Booking Status</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/bookings")}
              className="btn-sm-edit"
            >
              View All →
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {bookingStatusStats.map((s) => (
              <div
                key={s.id}
                onClick={() => navigate(`/admin/bookings?status=${s.id}`)}
                style={{
                  padding: "1rem",
                  background: "#fff8e9",
                  border: "1px solid rgba(181, 138, 59, 0.28)",
                  borderLeft: `3px solid ${s.color}`,
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#7c5e4e" }}>
                  {s.label}
                </div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2rem", fontWeight: 600, color: "#472d22", marginTop: "0.15rem" }}>
                  {loading ? "—" : s.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-header">
            <h2>Inquiry Status</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/inquiries")}
              className="btn-sm-edit"
            >
              View All →
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "1rem" }}>
            {contactStatusStats.map((s) => (
              <div
                key={s.id}
                onClick={() => navigate(`/admin/inquiries?status=${s.id}`)}
                style={{
                  padding: "1rem",
                  background: "#fff8e9",
                  border: "1px solid rgba(181, 138, 59, 0.28)",
                  borderLeft: `3px solid ${s.color}`,
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#7c5e4e" }}>
                  {s.label}
                </div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2rem", fontWeight: 600, color: "#472d22", marginTop: "0.15rem" }}>
                  {loading ? "—" : s.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
