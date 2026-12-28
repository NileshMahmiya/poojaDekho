import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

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

    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    try {
      const response = await axios.get(`${API_BASE_URL}/admin/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data && response.data.status) {
        setData(response.data);
      } else {
        setError("Failed to fetch dashboard data.");
      }
    } catch (err) {
      console.error("Admin Dashboard Fetch Error:", err);
      setError(
        err.response?.data?.message || "Unable to connect to admin API."
      );
    } finally {
      setLoading(false);
    }
  };

  // Main Total Metrics
  const mainStats = [
    {
      id: 1,
      icon: "📜",
      count: data?.totalBookings ?? 0,
      label: "Total Bookings",
      path: "/admin/Admin-Bookings",
    },
    {
      id: 2,
      icon: "👥",
      count: data?.totalUser ?? 0,
      label: "Registered Devotees",
      path: "/admin/users",
    },
    {
      id: 3,
      icon: "🪔",
      count: data?.totalPooja ?? 0,
      label: "Available Poojas",
      path: "/admin/add-pooja",
    },
    {
      id: 4,
      icon: "📖",
      count: data?.totalBook ?? 0,
      label: "Total Books Count",
      path: "/admin/add-book",
    },
    {
      id: 5,
      icon: "📞",
      count: data?.totalContacts ?? 0,
      label: "Total Inquiries",
      path: "/admin/contacts",
    },
  ];

  // Booking Status Breakdown (Clickable)
  const bookingStatusStats = [
    {
      id: "pending",
      count: data?.pendingBooking ?? 0,
      label: "Pending Bookings",
      color: "#fbbf24",
      statusFilter: "pending",
    },
    {
      id: "processing",
      count: data?.processingBooking ?? 0,
      label: "Processing Bookings",
      color: "#60a5fa",
      statusFilter: "processing",
    },
    {
      id: "completed",
      count: data?.completedBooking ?? 0,
      label: "Completed Bookings",
      color: "#4ade80",
      statusFilter: "completed",
    },
    {
      id: "cancelled",
      count: data?.cancelledBooking ?? 0,
      label: "Cancelled Bookings",
      color: "#f87171",
      statusFilter: "cancelled",
    },
  ];

  // Contact Us Status Breakdown (Clickable)
  const contactStatusStats = [
    {
      id: "pending",
      count: data?.pendingContact ?? 0,
      label: "Pending Inquiries",
      color: "#fbbf24",
      statusFilter: "pending",
    },
    {
      id: "contacted",
      count: data?.contactedContact ?? 0,
      label: "Contacted / In Progress",
      color: "#60a5fa",
      statusFilter: "contacted",
    },
    {
      id: "completed",
      count: data?.completedContact ?? 0,
      label: "Resolved Inquiries",
      color: "#4ade80",
      statusFilter: "completed",
    },
  ];

  // Navigation Handlers
  const handleBookingClick = (status) => {
    navigate(`/admin/Admin-Bookings?status=${status}`);
  };

  const handleContactClick = (status) => {
    navigate(`/admin/manage-Inquiries?status=${status}`);
  };

  return (
    <div>
      <style>{`
        .page-title-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .page-title-bar h1 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright, #fbbf24);
          font-size: 1.8rem;
          margin: 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.2rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border, #d4af37);
          border-radius: 14px;
          padding: 1.2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
          transition: transform 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          border-color: var(--gold-bright, #fbbf24);
          box-shadow: 0 6px 20px rgba(251, 191, 36, 0.2);
        }

        .stat-icon {
          font-size: 2rem;
          width: 50px;
          height: 50px;
          border-radius: 10px;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .count {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--gold-bright, #fbbf24);
          line-height: 1;
        }

        .label {
          color: var(--text-gold, #f3e5ab);
          font-size: 0.82rem;
          margin-top: 0.3rem;
        }

        /* STATUS BREAKDOWN PANELS */
        .analytics-sections-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-top: 1rem;
        }

        .status-section {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border, #d4af37);
          border-radius: 14px;
          padding: 1.5rem;
        }

        .status-section h2 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright, #fbbf24);
          font-size: 1.2rem;
          margin-top: 0;
          margin-bottom: 1.2rem;
          border-bottom: 1px dashed rgba(212, 175, 55, 0.3);
          padding-bottom: 0.6rem;
        }

        .status-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 1rem;
        }

        /* CLICKABLE STATUS CARDS */
        .status-card {
          background: rgba(15, 0, 3, 0.6);
          border-radius: 10px;
          padding: 1rem 0.8rem;
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
          user-select: none;
        }

        .status-card:hover {
          transform: translateY(-3px);
          background: rgba(35, 0, 7, 0.9);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.6);
        }

        .status-count {
          font-size: 1.8rem;
          font-weight: 800;
        }

        .status-lbl {
          color: var(--text-gold, #f3e5ab);
          font-size: 0.78rem;
          margin-top: 0.3rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .click-hint {
          font-size: 0.7rem;
          color: var(--gold-bright, #fbbf24);
          margin-top: 0.4rem;
          opacity: 0.8;
        }

        .loading-state, .error-state {
          padding: 3rem 1rem;
          text-align: center;
          border-radius: 12px;
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border, #d4af37);
        }

        .loading-state { color: var(--gold-bright, #fbbf24); }
        .error-state { color: #f87171; }
      `}</style>

      <div className="page-title-bar">
        <h1>Dashboard Analytics</h1>
        <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
          System Status:{" "}
          <strong style={{ color: loading ? "#fbbf24" : error ? "#f87171" : "#4ade80" }}>
            {loading ? "Syncing..." : error ? "Error" : "Active & Synced"}
          </strong>
        </span>
      </div>

      {loading ? (
        <div className="loading-state">🪔 Loading system analytics...</div>
      ) : error ? (
        <div className="error-state">⚠️ {error}</div>
      ) : (
        <>
          {/* MAIN OVERALL METRICS (CLICKABLE) */}
          <div className="stats-grid">
            {mainStats.map((stat) => (
              <div
                className="stat-card"
                key={stat.id}
                onClick={() => navigate(stat.path)}
                title={`Click to view ${stat.label}`}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-info">
                  <div className="count">{stat.count}</div>
                  <div className="label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* STATUS BREAKDOWN GRID */}
          <div className="analytics-sections-container">
            {/* BOOKING STATUS BREAKDOWN (CLICKABLE) */}
            <div className="status-section">
              <h2>🪔 Booking Status Overview</h2>
              <div className="status-grid">
                {bookingStatusStats.map((st) => (
                  <div
                    className="status-card"
                    key={st.id}
                    onClick={() => handleBookingClick(st.statusFilter)}
                    style={{ border: `1px solid ${st.color}` }}
                    title={`Click to view ${st.label}`}
                  >
                    <div className="status-count" style={{ color: st.color }}>
                      {st.count}
                    </div>
                    <div className="status-lbl">{st.label}</div>
                    <div className="click-hint">View List →</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT US INQUIRIES BREAKDOWN (CLICKABLE) */}
            <div className="status-section">
              <h2>📞 Contact Inquiries Overview</h2>
              <div className="status-grid">
                {contactStatusStats.map((st) => (
                  <div
                    className="status-card"
                    key={st.id}
                    onClick={() => handleContactClick(st.statusFilter)}
                    style={{ border: `1px solid ${st.color}` }}
                    title={`Click to view ${st.label}`}
                  >
                    <div className="status-count" style={{ color: st.color }}>
                      {st.count}
                    </div>
                    <div className="status-lbl">{st.label}</div>
                    <div className="click-hint">View Messages →</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardHome;