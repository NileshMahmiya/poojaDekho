import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>🕉️ Divine</text></svg>";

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

const TrackBooking = () => {
  const [searchParams] = useSearchParams();

  const [bookingIdInput, setBookingIdInput] = useState(
    searchParams.get("bookingId") || ""
  );
  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Automatically trace if bookingId query parameter is present in URL
  useEffect(() => {
    const urlBookingId = searchParams.get("bookingId");
    if (urlBookingId) {
      fetchBookingTrace(urlBookingId);
    }
  }, [searchParams]);

  const fetchBookingTrace = async (idToSearch) => {
    const targetId = idToSearch || bookingIdInput.trim();

    if (!targetId) {
      setErrorMsg("Please enter a valid Booking ID");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setHasSearched(true);
    setBookingData(null);

    try {
      const response = await axios.get(`${API_BASE_URL}/trace/trace`, {
        params: { bookingId: targetId },
      });

      if (response.data && response.data.status) {
        // Reads booking object from your API response structure
        const booking = response.data.booking || response.data.trace;
        if (booking) {
          setBookingData(booking);
        } else {
          setErrorMsg(`No booking record found for Booking ID: "${targetId}"`);
        }
      } else {
        setErrorMsg(response.data?.message || "Failed to fetch booking details.");
      }
    } catch (err) {
      console.error("Booking Trace Error:", err);
      setErrorMsg(
        err.response?.data?.message || "No booking record found with this ID."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchBookingTrace();
  };

  // Safe Date Formatter
  const formattedDate = bookingData?.poojaDate
    ? new Date(bookingData.poojaDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "N/A";

  const address = bookingData?.address || {};

  return (
    <div className="track-booking-page">
      <style>{`
        :root {
          --primary-maroon: #f8eed8;
          --secondary-maroon: #f8eed8;
          --saffron-gold: #c46a24;
          --gold-bright: #c46a24;
          --gold-border: #b58a3b;
          --text-gold: #5a3e31;
          --text-light: #472d22;
        }

        .track-booking-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%);
          color: var(--text-light);
          font-family: DM Sans, sans-serif;
          display: flex;
          flex-direction: column;
        }

        .tb-header {
          text-align: center;
          padding: 3.5rem 1.5rem 2rem 1.5rem;
        }

        .tb-header h1 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 2.3rem;
          margin-bottom: 0.5rem;
        }

        .tb-header p {
          color: var(--text-gold);
          font-size: 0.95rem;
        }

        .tb-search-card {
          max-width: 600px;
          margin: 0 auto 2.5rem auto;
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 16px;
          padding: 1.8rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
          width: 90%;
        }

        .tb-search-form {
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
        }

        .tb-input {
          flex: 1;
          min-width: 200px;
          padding: 0.75rem 1rem;
          background: #fffdf7;
          border: 1px solid var(--gold-border);
          border-radius: 8px;
          color: #fff;
          font-size: 0.95rem;
          outline: none;
        }

        .tb-input:focus {
          border-color: var(--gold-bright);
          box-shadow: 0 0 8px rgba(251, 191, 36, 0.3);
        }

        .tb-btn {
          padding: 0.75rem 1.8rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, #c46a24 100%);
          border: 1px solid var(--gold-bright);
          color: #f8eed8;
          font-family: Cormorant Garamond, Georgia, serif;
          font-weight: 800;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .tb-btn:hover {
          background: linear-gradient(135deg, var(--gold-bright) 0%, var(--saffron-gold) 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
        }

        .tb-results-container {
          max-width: 850px;
          margin: 0 auto 5rem auto;
          width: 90%;
        }

        .booking-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
        }

        /* TOP STATUS BANNER */
        .status-header-banner {
          background: #fffdf7;
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 12px;
          padding: 1rem 1.2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-bottom: 1.8rem;
        }

        .status-title-text {
          font-size: 0.85rem;
          color: var(--text-gold);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .status-badge {
          padding: 0.5rem 1.2rem;
          border-radius: 30px;
          font-size: 0.9rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          display: inline-block;
        }

        .status-badge.success {
          background: rgba(74, 222, 128, 0.18);
          color: #2f6b48;
          border: 1px solid #2f6b48;
        }

        .status-badge.danger {
          background: rgba(239, 68, 68, 0.18);
          color: #9b2c2c;
          border: 1px solid #9b2c2c;
        }

        .status-badge.warning {
          background: rgba(251, 191, 36, 0.18);
          color: #c46a24;
          border: 1px solid #c46a24;
        }

        /* POOJA TITLE & THUMBNAIL */
        .pooja-main-info {
          display: flex;
          gap: 1.5rem;
          align-items: center;
          border-bottom: 1px dashed rgba(212, 175, 55, 0.25);
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .pooja-thumb-box {
          width: 90px;
          height: 90px;
          border-radius: 12px;
          overflow: hidden;
          background: #fffdf7;
          border: 1px solid var(--gold-border);
          flex-shrink: 0;
        }

        .pooja-thumb-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pooja-details-text h2 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.5rem;
          margin: 0 0 0.4rem 0;
        }

        .pooja-desc-short {
          color: var(--text-gold);
          font-size: 0.88rem;
          line-height: 1.5;
        }

        /* DETAILS GRID */
        .bc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.2rem;
        }

        .bc-detail-box {
          background: #fffdf7;
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 10px;
          padding: 1.1rem;
        }

        .bc-detail-label {
          color: var(--text-gold);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.4rem;
        }

        .bc-detail-val {
          color: var(--text-light);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .price-text {
          color: #2f6b48;
          font-size: 1.2rem;
          font-weight: 800;
        }

        .tb-loading, .tb-error, .tb-empty {
          text-align: center;
          padding: 2.5rem 1rem;
          border-radius: 12px;
          margin-top: 1rem;
        }

        .tb-loading { color: var(--gold-bright); font-size: 1.1rem; }
        .tb-error { background: rgba(239, 68, 68, 0.1); border: 1px solid #9b2c2c; color: #9b2c2c; }
        .tb-empty { background: #fffdf7; border: 1px dashed var(--gold-border); color: var(--text-gold); }
      `}</style>

      <Navbar />

      <header className="tb-header">
        <h1>Track Your Booking</h1>
        <p>Enter your Booking ID to view live ceremony status & details</p>
      </header>

      {/* SEARCH FORM */}
      <div className="tb-search-card">
        <form onSubmit={handleSearchSubmit} className="tb-search-form">
          <input
            type="text"
            className="tb-input"
            placeholder="Enter Booking ID (e.g. 4281331)..."
            value={bookingIdInput}
            onChange={(e) => setBookingIdInput(e.target.value)}
          />
          <button type="submit" className="tb-btn">
            🔍 Trace Booking
          </button>
        </form>
      </div>

      {/* RESULTS SECTION */}
      <main className="tb-results-container">
        {loading ? (
          <div className="tb-loading">🪔 Searching sacred records...</div>
        ) : errorMsg ? (
          <div className="tb-error">⚠️ {errorMsg}</div>
        ) : bookingData ? (
          <div className="booking-card">
            {/* 1. STATUS BANNER (SHOWS FIRST) */}
            <div className="status-header-banner">
              <div>
                <div className="status-title-text">Ceremony Booking Status</div>
                <div style={{ color: "var(--gold-bright)", fontSize: "0.88rem", marginTop: "2px" }}>
                  Booking ID: <strong>#{bookingData.bookingID}</strong>
                </div>
              </div>
              <div>{getStatusBadge(bookingData.status)}</div>
            </div>

            {/* 2. POOJA TITLE & IMAGE */}
            <div className="pooja-main-info">
              <div className="pooja-thumb-box">
                <img
                  src={getMediaUrl(bookingData.pooja?.poojaThumbnail) || FALLBACK_IMAGE}
                  alt={bookingData.pooja?.title || "Pooja Thumbnail"}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMAGE;
                  }}
                />
              </div>
              <div className="pooja-details-text">
                <h2>{bookingData.pooja?.title || "Sacred Pooja Ritual"}</h2>
                {bookingData.pooja?.poojaDescription && (
                  <div className="pooja-desc-short">
                    {bookingData.pooja.poojaDescription}
                  </div>
                )}
              </div>
            </div>

            {/* 3. DETAILS GRID */}
            <div className="bc-grid">
              {/* Scheduled Date */}
              <div className="bc-detail-box">
                <div className="bc-detail-label">📅 Scheduled Date</div>
                <div className="bc-detail-val">{formattedDate}</div>
              </div>

              {/* Price */}
              <div className="bc-detail-box">
                <div className="bc-detail-label">💳 Total Price</div>
                <div className="bc-detail-val price-text">
                  ₹{Number(bookingData.pooja?.price || 0).toLocaleString("en-IN")}
                </div>
              </div>

              {/* Customer Info */}
              <div className="bc-detail-box">
                <div className="bc-detail-label">👤 Customer Details</div>
                <div className="bc-detail-val">{bookingData.fullName}</div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-gold)", marginTop: "3px" }}>
                  📞 {bookingData.mobile}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-gold)", wordBreak: "break-all" }}>
                  ✉️ {bookingData.email}
                </div>
              </div>

              {/* Venue Address */}
              <div className="bc-detail-box" style={{ gridColumn: "1 / -1" }}>
                <div className="bc-detail-label">📍 Ceremony Address ({address.addressType || "Home"})</div>
                <div className="bc-detail-val" style={{ fontWeight: "normal", lineHeight: "1.6" }}>
                  <strong>{address.fullName}</strong> ({address.phoneNumber})<br />
                  {address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""},<br />
                  {address.city}, {address.state} - {address.pincode}, {address.country}
                </div>
              </div>
            </div>
          </div>
        ) : hasSearched ? (
          <div className="tb-empty">
            No booking record found for this Booking ID.
          </div>
        ) : (
          <div className="tb-empty">
            Enter your Booking ID above to trace status and details.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default TrackBooking;