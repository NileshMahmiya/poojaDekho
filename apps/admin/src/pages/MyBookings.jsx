import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%232b0006'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23fbbf24' font-size='14'>🕉️ Divine</text></svg>";

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

const getStatusBadge = (status) => {
  const normalized = (status || "pending").toLowerCase();
  if (normalized === "completed" || normalized === "confirmed") {
    return <span className="status-badge success">✓ {status.toUpperCase()}</span>;
  }
  if (normalized === "cancelled" || normalized === "failed") {
    return <span className="status-badge danger">✕ {status.toUpperCase()}</span>;
  }
  return <span className="status-badge warning">⏳ {status.toUpperCase()}</span>;
};

const MyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null); // Active modal item

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    setLoading(true);
    setErrorMsg("");

    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      setErrorMsg("Please login to view your bookings.");
      setLoading(false);
      return;
    }

    try {
      // Calls your Authenticated GET Endpoint
      const response = await axios.get(`${API_BASE_URL}/myBookings/my-bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data && response.data.status) {
        setBookings(response.data.bookings || []);
      } else {
        setErrorMsg(response.data?.message || "Unable to fetch your bookings.");
      }
    } catch (err) {
      console.error("My Bookings API Error:", err);
      if (err.response?.status === 401) {
        setErrorMsg("Session expired. Please login again.");
      } else {
        setErrorMsg(err.response?.data?.message || "Failed to load bookings.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-bookings-page">
      <style>{`
        :root {
          --primary-maroon: #4a000b;
          --secondary-maroon: #2b0006;
          --saffron-gold: #f59e0b;
          --gold-bright: #fbbf24;
          --gold-border: #d4af37;
          --text-gold: #f3e5ab;
          --text-light: #fffdf5;
        }

        .my-bookings-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #2b0006 0%, #4a000b 50%, #1a0004 100%);
          color: var(--text-light);
          font-family: 'Poppins', sans-serif;
          display: flex;
          flex-direction: column;
        }

        .mb-header {
          text-align: center;
          padding: 3.5rem 1.5rem 1.5rem 1.5rem;
        }

        .mb-header h1 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 2.3rem;
          margin-bottom: 0.5rem;
        }

        .mb-header p {
          color: var(--text-gold);
          font-size: 0.95rem;
        }

        .mb-container {
          max-width: 950px;
          margin: 0 auto 5rem auto;
          width: 90%;
        }

        /* BOOKING LIST ITEM */
        .booking-item-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .booking-item-card:hover {
          transform: translateY(-3px);
          border-color: var(--gold-bright);
          box-shadow: 0 12px 30px rgba(251, 191, 36, 0.25);
        }

        .bic-left {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }

        .bic-thumb {
          width: 80px;
          height: 80px;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          flex-shrink: 0;
        }

        .bic-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bic-title {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.2rem;
          margin: 0 0 0.3rem 0;
        }

        .bic-id {
          font-size: 0.82rem;
          color: var(--text-gold);
        }

        .bic-date {
          font-size: 0.88rem;
          color: var(--text-light);
          margin-top: 0.2rem;
        }

        .bic-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.6rem;
        }

        .price-tag {
          color: #4ade80;
          font-weight: 800;
          font-size: 1.15rem;
        }

        .btn-view-details {
          padding: 0.4rem 0.9rem;
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid var(--gold-bright);
          color: var(--gold-bright);
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 700;
        }

        /* STATUS BADGES */
        .status-badge {
          padding: 0.4rem 0.9rem;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 800;
          display: inline-block;
        }

        .status-badge.success {
          background: rgba(74, 222, 128, 0.18);
          color: #4ade80;
          border: 1px solid #4ade80;
        }

        .status-badge.danger {
          background: rgba(239, 68, 68, 0.18);
          color: #f87171;
          border: 1px solid #f87171;
        }

        .status-badge.warning {
          background: rgba(251, 191, 36, 0.18);
          color: #fbbf24;
          border: 1px solid #fbbf24;
        }

        /* MODAL OVERLAY & POPUP */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(5px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .modal-card {
          background: rgba(31, 2, 6, 0.98);
          border: 1px solid var(--gold-border);
          border-radius: 20px;
          max-width: 750px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 2rem;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.9);
          position: relative;
          color: var(--text-light);
        }

        .modal-close-btn {
          position: absolute;
          top: 1.2rem;
          right: 1.2rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-close-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #f87171;
        }

        .modal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.2rem;
          margin-top: 1.5rem;
        }

        .modal-detail-box {
          background: rgba(15, 0, 3, 0.6);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 10px;
          padding: 1rem;
        }

        .modal-detail-label {
          color: var(--text-gold);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.3rem;
        }

        .modal-detail-val {
          color: var(--text-light);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .mb-loading, .mb-error, .mb-empty {
          text-align: center;
          padding: 3rem 1.5rem;
          border-radius: 16px;
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
        }

        .mb-loading { color: var(--gold-bright); font-size: 1.1rem; }
        .mb-error { color: #f87171; }
        .mb-empty { color: var(--text-gold); }

        .btn-explore {
          margin-top: 1.2rem;
          padding: 0.75rem 2rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, #d97706 100%);
          border: 1px solid var(--gold-bright);
          color: #2b0006;
          font-family: 'Cinzel', serif;
          font-weight: 800;
          border-radius: 30px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
        }

        @media (max-width: 650px) {
          .booking-item-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .bic-right {
            align-items: flex-start;
            width: 100%;
            flex-direction: row;
            justify-content: space-between;
          }
        }
      `}</style>

      <Navbar />

      <header className="mb-header">
        <h1>My Booked Ceremonies</h1>
        <p>View your scheduled pujas, assigned panditjis, and ritual details</p>
      </header>

      <main className="mb-container">
        {loading ? (
          <div className="mb-loading">🪔 Fetching your sacred bookings...</div>
        ) : errorMsg ? (
          <div className="mb-error">
            ⚠️ {errorMsg}
            <div style={{ marginTop: "1.2rem" }}>
              <Link to="/login" className="btn-explore">Login to Account</Link>
            </div>
          </div>
        ) : bookings.length > 0 ? (
          bookings.map((item, index) => {
            const pooja = item.pooja || {};
            const formattedDate = item.poojaDate
              ? new Date(item.poojaDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "N/A";

            return (
              <div
                key={item._id || index}
                className="booking-item-card"
                onClick={() => setSelectedBooking(item)}
              >
                <div className="bic-left">
                  <div className="bic-thumb">
                    <img
                      src={getMediaUrl(pooja.poojaThumbnail) || FALLBACK_IMAGE}
                      alt={pooja.title || "Pooja"}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="bic-title">{pooja.title || "Sacred Ritual"}</h3>
                    <div className="bic-id">Booking ID: #{item.bookingID}</div>
                    <div className="bic-date">📅 {formattedDate}</div>
                  </div>
                </div>

                <div className="bic-right">
                  <div>{getStatusBadge(item.status)}</div>
                  <div className="price-tag">₹{Number(pooja.price || 0).toLocaleString("en-IN")}</div>
                  <span className="btn-view-details">Click for Full Info →</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="mb-empty">
            <h3>No Ceremonies Booked Yet</h3>
            <p>You haven't reserved any sacred pujas or rituals yet.</p>
            <Link to="/view-pooja" className="btn-explore">
              🪔 Explore Sacred Pujas
            </Link>
          </div>
        )}
      </main>

      {/* FULL DETAILED BOOKING MODAL */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedBooking(null)}>
              ✕
            </button>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-gold)", textTransform: "uppercase" }}>
                  Booking ID #{selectedBooking.bookingID}
                </span>
                <h2 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", margin: "0.2rem 0" }}>
                  {selectedBooking.pooja?.title || "Sacred Pooja Ritual"}
                </h2>
              </div>
              <div>{getStatusBadge(selectedBooking.status)}</div>
            </div>

            {selectedBooking.pooja?.poojaDescription && (
              <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", lineHeight: "1.6", margin: "1rem 0" }}>
                {selectedBooking.pooja.poojaDescription}
              </p>
            )}

            <div className="modal-grid">
              {/* Scheduled Date */}
              <div className="modal-detail-box">
                <div className="modal-detail-label">📅 Ceremony Date</div>
                <div className="modal-detail-val">
                  {selectedBooking.poojaDate
                    ? new Date(selectedBooking.poojaDate).toLocaleDateString("en-IN", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "N/A"}
                </div>
              </div>

              {/* Price Paid */}
              <div className="modal-detail-box">
                <div className="modal-detail-label">💳 Amount Paid</div>
                <div className="modal-detail-val" style={{ color: "#4ade80", fontSize: "1.1rem" }}>
                  ₹{Number(selectedBooking.pooja?.price || 0).toLocaleString("en-IN")}
                </div>
              </div>

              {/* Customer Contacts */}
              <div className="modal-detail-box">
                <div className="modal-detail-label">👤 Devotee Details</div>
                <div className="modal-detail-val">{selectedBooking.fullName}</div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-gold)", marginTop: "2px" }}>
                  📞 {selectedBooking.mobile}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-gold)", wordBreak: "break-all" }}>
                  ✉️ {selectedBooking.email}
                </div>
              </div>

              {/* Full Address */}
              {selectedBooking.address && (
                <div className="modal-detail-box" style={{ gridColumn: "1 / -1" }}>
                  <div className="modal-detail-label">
                    📍 Ritual Address ({selectedBooking.address.addressType || "Venue"})
                  </div>
                  <div className="modal-detail-val" style={{ fontWeight: "normal", lineHeight: "1.6" }}>
                    <strong>{selectedBooking.address.fullName}</strong> ({selectedBooking.address.phoneNumber})<br />
                    {selectedBooking.address.addressLine1}
                    {selectedBooking.address.addressLine2 ? `, ${selectedBooking.address.addressLine2}` : ""},<br />
                    {selectedBooking.address.city}, {selectedBooking.address.state} - {selectedBooking.address.pincode}, {selectedBooking.address.country}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default MyBookings;