import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Flame,
  MessageSquareText,
  RefreshCw,
  Tags,
  Users,
} from "lucide-react";
import apiClient from "../services/apiClient";

const DashboardHome = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiClient.get("/admin/");
      if (response.data?.status) {
        setData(response.data);
      } else {
        setError("Failed to fetch dashboard data.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect to the API server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const mainStats = [
    {
      label: "Total Bookings",
      count: data?.totalBookings ?? 0,
      icon: CalendarCheck,
      path: "/admin/bookings",
      tone: "",
    },
    {
      label: "Pooja Packages",
      count: data?.totalPooja ?? 0,
      icon: Flame,
      path: "/admin/poojas",
      tone: "forest",
    },
    {
      label: "Pooja Categories",
      count: data?.totalCategories ?? 0,
      icon: Tags,
      path: "/admin/pooja-categories",
      tone: "",
    },
    {
      label: "Consult Inquiries",
      count: data?.totalContacts ?? 0,
      icon: MessageSquareText,
      path: "/admin/inquiries",
      tone: "forest",
    },
    {
      label: "Registered Users",
      count: data?.totalUser ?? 0,
      icon: Users,
      path: "/admin/users",
      tone: "",
    },
  ];

  const bookingStatuses = [
    { label: "Pending", count: data?.pendingBooking ?? 0, key: "pending", cls: "warning" },
    { label: "Processing", count: data?.processingBooking ?? 0, key: "processing", cls: "info" },
    { label: "Completed", count: data?.completedBooking ?? 0, key: "completed", cls: "success" },
    { label: "Cancelled", count: data?.cancelledBooking ?? 0, key: "cancelled", cls: "danger" },
  ];

  const inquiryStatuses = [
    { label: "Pending", count: data?.pendingContact ?? 0, key: "pending", cls: "warning" },
    { label: "Contacted", count: data?.contactedContact ?? 0, key: "contacted", cls: "info" },
    { label: "Resolved", count: data?.completedContact ?? 0, key: "completed", cls: "success" },
  ];

  return (
    <div>
      <div className="page-title-bar">
        <div>
          <p className="page-eyebrow">PoojaDekho Operations</p>
          <h1>Dashboard Overview</h1>
          <p className="page-subtitle">
            Live counts across bookings, consultations, poojas, categories, and
            users.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchDashboardData}
          disabled={loading}
          className="btn-secondary"
        >
          <RefreshCw size={15} className={loading ? "spin" : ""} />
          <span>{loading ? "Refreshing..." : "Refresh Metrics"}</span>
        </button>
      </div>

      {error && <div className="alert-banner error">{error}</div>}

      {/* Primary KPI Grid */}
      <div className="stats-grid">
        {mainStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              role="button"
              tabIndex={0}
              className="stat-card"
              onClick={() => navigate(stat.path)}
              onKeyDown={(e) => e.key === "Enter" && navigate(stat.path)}
            >
              <div className={`stat-icon ${stat.tone}`}>
                <Icon size={21} strokeWidth={1.85} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="stat-value">
                  {loading && !data ? "—" : stat.count}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Breakdown Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}
      >
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-header">
            <h2>Bookings by Status</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/bookings")}
              className="btn-sm-view"
            >
              <span>View all</span>
              <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0.75rem" }}>
            {bookingStatuses.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => navigate(`/admin/bookings?status=${item.key}`)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.95rem 1rem",
                  borderRadius: "16px",
                  border: "1px solid rgba(198, 154, 82, 0.25)",
                  background: "#fbf4e6",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span className={`status-badge ${item.cls}`}>{item.label}</span>
                <span
                  className="tabular-nums"
                  style={{ fontSize: "1.35rem", fontWeight: 700, color: "#241d18" }}
                >
                  {loading && !data ? "—" : item.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <div className="panel-header">
            <h2>Consultation Inquiries</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/inquiries")}
              className="btn-sm-view"
            >
              <span>View all</span>
              <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {inquiryStatuses.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => navigate(`/admin/inquiries?status=${item.key}`)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.9rem 1rem",
                  borderRadius: "16px",
                  border: "1px solid rgba(198, 154, 82, 0.25)",
                  background: "#fbf4e6",
                  cursor: "pointer",
                }}
              >
                <span className={`status-badge ${item.cls}`}>{item.label}</span>
                <span
                  className="tabular-nums"
                  style={{ fontSize: "1.25rem", fontWeight: 700, color: "#241d18" }}
                >
                  {loading && !data ? "—" : item.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions Banner */}
      <div
        style={{
          marginTop: "1.5rem",
          borderRadius: "24px",
          background: "#123229",
          color: "#fbf4e6",
          padding: "1.6rem 1.8rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              color: "#ffffff",
              fontSize: "1.8rem",
            }}
          >
            Quick Catalog Controls
          </h2>
          <p style={{ fontSize: "0.84rem", color: "rgba(251, 244, 230, 0.78)", marginTop: "0.2rem" }}>
            Mark categories for the homepage banner or flag poojas as Most
            Selling.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => navigate("/admin/pooja-categories")}
            className="btn-action"
          >
            Manage Categories
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/poojas")}
            className="btn-secondary"
            style={{ background: "#fffdf8" }}
          >
            Manage Poojas
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
