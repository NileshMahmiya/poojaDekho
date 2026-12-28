import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const getStatusBadge = (status) => {
  const normalized = (status || "pending").toLowerCase();
  if (normalized === "completed") {
    return <span className="status-badge success">✓ COMPLETED</span>;
  }
  if (normalized === "cancelled") {
    return <span className="status-badge danger">✕ CANCELLED</span>;
  }
  if (normalized === "processing") {
    return <span className="status-badge info">⚙️ PROCESSING</span>;
  }
  return <span className="status-badge warning">⏳ PENDING</span>;
};

// Helper function to return valid target statuses based on current status
const getAllowedTargetStatuses = (currentStatus) => {
  const norm = (currentStatus || "pending").toLowerCase();

  if (norm === "completed" || norm === "cancelled") {
    return [norm]; // Locked status
  }

  if (norm === "processing") {
    return ["processing", "completed", "cancelled"]; // Cannot revert to pending
  }

  // Default for 'pending'
  return ["pending", "processing", "completed", "cancelled"];
};

const AdminBookings = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State Declarations
  const [bookings, setBookings] = useState([]);
  const [pagination, setPagination] = useState({
    totalBookings: 0,
    totalPages: 1,
    currentPage: 1,
    limit: 10,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Filter States
  const [activeStatus, setActiveStatus] = useState(
    searchParams.get("status") || ""
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  // Selected Booking for Detailed Modal
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Sync activeStatus with URL query parameter
  useEffect(() => {
    const urlStatus = searchParams.get("status");
    if (urlStatus !== null) {
      setActiveStatus(urlStatus.toLowerCase());
    }
  }, [searchParams]);

  // Fetch Bookings whenever page, status, or search query changes
  useEffect(() => {
    fetchBookings();
  }, [page, activeStatus, searchQuery]);

  const fetchBookings = async () => {
    setLoading(true);
    setErrorMsg("");

    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    try {
      const response = await axios.get(
        `${API_BASE_URL}/booking/get-all-booking`,
        {
          params: {
            page,
            limit: 10,
            search: searchQuery,
            status: activeStatus,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data && response.data.success) {
        setBookings(response.data.data?.bookings || []);
        if (response.data.data?.pagination) {
          setPagination(response.data.data.pagination);
        }
      } else {
        setErrorMsg(response.data?.message || "Failed to fetch bookings.");
      }
    } catch (err) {
      console.error("Fetch Bookings Error:", err);
      setErrorMsg(
        err.response?.data?.message || "Something went wrong fetching bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  // Status Filter Tab Click
  const handleStatusTabChange = (status) => {
    setActiveStatus(status);
    setPage(1);
    if (status) {
      setSearchParams({ status });
    } else {
      setSearchParams({});
    }
  };

  // Search Submit
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  // Open Details Modal
  const handleOpenModal = (booking) => {
    setSelectedBooking(booking);
  };

  // Strict Update Status Handler
  const handleUpdateStatus = async (bookingId, currentStatus, targetStatus) => {
    const normCurrent = (currentStatus || "pending").toLowerCase();
    const normTarget = (targetStatus || "").toLowerCase();

    // Guard 1: Prevent update if already completed or cancelled
    if (normCurrent === "completed" || normCurrent === "cancelled") {
      setErrorMsg("Completed or Cancelled bookings cannot be updated.");
      return;
    }

    // Guard 2: Prevent changing processing -> pending
    if (normCurrent === "processing" && normTarget === "pending") {
      setErrorMsg("Bookings in processing status cannot be reverted to pending.");
      return;
    }

    setUpdatingStatus(true);
    setErrorMsg("");
    setSuccessMsg("");

    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    try {
      const response = await axios.put(
        `${API_BASE_URL}/booking/update-booking/${bookingId}`,
        { status: normTarget },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data && response.data.success) {
        setSuccessMsg("Booking status updated successfully!");

        // Update local state list
        setBookings((prev) =>
          prev.map((b) =>
            b._id === bookingId ? { ...b, status: normTarget } : b
          )
        );

        if (selectedBooking && selectedBooking._id === bookingId) {
          setSelectedBooking((prev) => ({ ...prev, status: normTarget }));
        }
      } else {
        setErrorMsg(response.data?.message || "Failed to update status.");
      }
    } catch (err) {
      console.error("Update Status Error:", err);
      setErrorMsg(
        err.response?.data?.message || "Failed to update booking status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="admin-bookings-page">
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

        .admin-bookings-page {
          padding: 0.5rem 0;
          color: var(--text-light);
          font-family: 'Poppins', sans-serif;
        }

        .page-title-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .page-title-bar h1 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.8rem;
          margin: 0;
        }

        /* CONTROLS BAR */
        .admin-controls-bar {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 14px;
          padding: 1rem 1.2rem;
          margin-bottom: 1.8rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .filter-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 0.45rem 1rem;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: var(--text-gold);
          border-radius: 20px;
          font-size: 0.82rem;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: capitalize;
        }

        .filter-btn.active, .filter-btn:hover {
          background: linear-gradient(135deg, var(--saffron-gold) 0%, #d97706 100%);
          border-color: var(--gold-bright);
          color: #2b0006;
          font-weight: 700;
        }

        .search-box {
          position: relative;
          min-width: 260px;
          flex: 1;
          max-width: 350px;
        }

        .search-input {
          width: 100%;
          padding: 0.5rem 1rem 0.5rem 2.2rem;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          border-radius: 8px;
          color: #fff;
          font-size: 0.88rem;
          outline: none;
        }

        .search-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.85rem;
          color: var(--gold-bright);
        }

        /* BOOKINGS GRID */
        .bookings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .ab-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 14px;
          padding: 1.3rem;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
          transition: transform 0.2s ease, border-color 0.2s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ab-card:hover {
          border-color: var(--gold-bright);
        }

        .ab-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.8rem;
          margin-bottom: 0.8rem;
        }

        .ab-id {
          font-size: 0.8rem;
          color: var(--text-gold);
          font-weight: 600;
        }

        .ab-pooja-title {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.15rem;
          margin: 0.2rem 0 0 0;
        }

        .ab-devotee-info {
          background: rgba(15, 0, 3, 0.6);
          border-radius: 8px;
          padding: 0.8rem;
          margin: 0.8rem 0;
          font-size: 0.85rem;
        }

        .ab-devotee-name {
          font-weight: 700;
          color: #fff;
        }

        .ab-devotee-contact {
          color: var(--text-gold);
          font-size: 0.8rem;
          margin-top: 0.2rem;
        }

        .ab-action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.8rem;
          border-top: 1px dashed rgba(212, 175, 55, 0.2);
          padding-top: 0.8rem;
          margin-top: 0.5rem;
        }

        .status-select {
          padding: 0.35rem 0.6rem;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          border-radius: 6px;
          font-size: 0.8rem;
          outline: none;
          cursor: pointer;
        }

        .status-select:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-details {
          padding: 0.35rem 0.8rem;
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid var(--gold-bright);
          color: var(--gold-bright);
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .locked-tag {
          font-size: 0.75rem;
          color: #9ca3af;
          font-style: italic;
        }

        /* PAGINATION CONTROL */
        .pagination-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
        }

        .page-btn {
          padding: 0.5rem 1.2rem;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          border-radius: 8px;
          cursor: pointer;
          font-weight: 700;
        }

        .page-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        /* STATUS BADGES */
        .status-badge {
          padding: 0.35rem 0.8rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 800;
          display: inline-block;
        }

        .status-badge.success { background: rgba(74, 222, 128, 0.18); color: #4ade80; border: 1px solid #4ade80; }
        .status-badge.danger { background: rgba(239, 68, 68, 0.18); color: #f87171; border: 1px solid #f87171; }
        .status-badge.warning { background: rgba(251, 191, 36, 0.18); color: #fbbf24; border: 1px solid #fbbf24; }
        .status-badge.info { background: rgba(96, 165, 250, 0.18); color: #60a5fa; border: 1px solid #60a5fa; }

        /* MODAL OVERLAY & POPUP */
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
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
          border-radius: 18px;
          max-width: 700px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 2rem;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.9);
          position: relative;
        }

        .modal-close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1rem;
        }

        .modal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
          font-size: 0.92rem;
          font-weight: 600;
        }

        .msg-banner {
          padding: 0.8rem;
          border-radius: 8px;
          text-align: center;
          font-size: 0.88rem;
          margin-bottom: 1.2rem;
        }

        .msg-banner.success { background: rgba(74, 222, 128, 0.15); color: #4ade80; border: 1px solid #4ade80; }
        .msg-banner.error { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid #f87171; }

        .ab-loading, .ab-error, .ab-empty {
          text-align: center;
          padding: 3.5rem 1rem;
          border-radius: 14px;
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
        }

        .ab-loading { color: var(--gold-bright); font-size: 1.1rem; }
        .ab-error { color: #f87171; }
        .ab-empty { color: var(--text-gold); }
      `}</style>

      <div className="page-title-bar">
        <h1>All Bookings Management</h1>
        <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
          Total Records: <strong>{pagination.totalBookings}</strong>
        </span>
      </div>

      {successMsg && <div className="msg-banner success">✓ {successMsg}</div>}
      {errorMsg && <div className="msg-banner error">⚠️ {errorMsg}</div>}

      {/* FILTER TABS & SEARCH BAR */}
      <div className="admin-controls-bar">
        <div className="filter-tabs">
          {[
            { label: "All", value: "" },
            { label: "Pending", value: "pending" },
            { label: "Processing", value: "processing" },
            { label: "Completed", value: "completed" },
            { label: "Cancelled", value: "cancelled" },
          ].map((tab) => (
            <button
              key={tab.value}
              className={`filter-btn ${activeStatus === tab.value ? "active" : ""}`}
              onClick={() => handleStatusTabChange(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search Full Name, Mobile, Email..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* BOOKINGS LIST DISPLAY */}
      {loading ? (
        <div className="ab-loading">🪔 Loading booking records from server...</div>
      ) : bookings.length > 0 ? (
        <>
          <div className="bookings-grid">
            {bookings.map((item) => {
              const pooja = item.pooja || {};
              const devotee = item.user || {};

              const currentNormStatus = (item.status || "pending").toLowerCase();
              const isLocked =
                currentNormStatus === "completed" ||
                currentNormStatus === "cancelled";

              const allowedStatuses = getStatusOptions(currentNormStatus);

              return (
                <div key={item._id} className="ab-card">
                  <div>
                    <div className="ab-header">
                      <div>
                        <div className="ab-id">#{item.bookingID || item._id}</div>
                        <h3 className="ab-pooja-title">
                          {pooja.name || pooja.title || "Sacred Ritual"}
                        </h3>
                      </div>
                      <div>{getStatusBadge(item.status)}</div>
                    </div>

                    <div className="ab-devotee-info">
                      <div className="ab-devotee-name">
                        {item.fullName || devotee.fullName || "Devotee"}
                      </div>
                      <div className="ab-devotee-contact">
                        📞 {item.mobile || devotee.mobile || "N/A"}
                      </div>
                      <div className="ab-devotee-contact">
                        ✉️ {item.email || devotee.email || "N/A"}
                      </div>
                    </div>
                  </div>

                  {/* ACTION & STRICT STATUS UPDATE ROW */}
                  <div className="ab-action-row">
                    <div>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--text-gold)",
                          display: "block",
                          marginBottom: "2px",
                        }}
                      >
                        Update Status:
                      </span>

                      {isLocked ? (
                        <span className="locked-tag">🔒 Status Locked</span>
                      ) : (
                        <select
                          className="status-select"
                          value={currentNormStatus}
                          disabled={updatingStatus}
                          onChange={(e) =>
                            handleUpdateStatus(
                              item._id,
                              currentNormStatus,
                              e.target.value
                            )
                          }
                        >
                          {allowedStatuses.map((st) => (
                            <option key={st} value={st}>
                              {st.charAt(0).toUpperCase() + st.slice(1)}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <button
                      className="btn-details"
                      onClick={() => handleOpenModal(item)}
                    >
                      View Info →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PAGINATION */}
          {pagination.totalPages > 1 && (
            <div className="pagination-bar">
              <button
                className="page-btn"
                disabled={!pagination.hasPreviousPage}
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              >
                ← Previous
              </button>
              <span style={{ color: "var(--text-gold)", fontSize: "0.9rem" }}>
                Page <strong>{pagination.currentPage}</strong> of{" "}
                <strong>{pagination.totalPages}</strong>
              </span>
              <button
                className="page-btn"
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="ab-empty">
          No bookings match the selected status or search filter.
        </div>
      )}

      {/* FULL DETAILED BOOKING MODAL */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedBooking(null)}
            >
              ✕
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text-gold)",
                    textTransform: "uppercase",
                  }}
                >
                  Booking ID #{selectedBooking.bookingID || selectedBooking._id}
                </span>
                <h2
                  style={{
                    fontFamily: "Cinzel, serif",
                    color: "var(--gold-bright)",
                    margin: "0.2rem 0",
                  }}
                >
                  {selectedBooking.pooja?.name ||
                    selectedBooking.pooja?.title ||
                    "Sacred Ritual"}
                </h2>
              </div>
              <div>{getStatusBadge(selectedBooking.status)}</div>
            </div>

            <div className="modal-grid">
              {/* Scheduled Date */}
              <div className="modal-detail-box">
                <div className="modal-detail-label">📅 Scheduled Date</div>
                <div className="modal-detail-val">
                  {selectedBooking.poojaDate
                    ? new Date(selectedBooking.poojaDate).toLocaleDateString(
                        "en-IN",
                        {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )
                    : "N/A"}
                </div>
              </div>

              {/* Devotee Info */}
              <div className="modal-detail-box">
                <div className="modal-detail-label">👤 Devotee Details</div>
                <div className="modal-detail-val">
                  {selectedBooking.fullName || selectedBooking.user?.fullName}
                </div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-gold)",
                    marginTop: "2px",
                  }}
                >
                  📞 {selectedBooking.mobile || selectedBooking.user?.mobile}
                </div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-gold)",
                    wordBreak: "break-all",
                  }}
                >
                  ✉️ {selectedBooking.email || selectedBooking.user?.email}
                </div>
              </div>

              {/* Venue Address */}
              {selectedBooking.address && (
                <div className="modal-detail-box" style={{ gridColumn: "1 / -1" }}>
                  <div className="modal-detail-label">
                    📍 Ceremony Address (
                    {selectedBooking.address.addressType || "Venue"})
                  </div>
                  <div
                    className="modal-detail-val"
                    style={{ fontWeight: "normal", lineHeight: "1.6" }}
                  >
                    <strong>{selectedBooking.address.fullName}</strong> (
                    {selectedBooking.address.phoneNumber})<br />
                    {selectedBooking.address.addressLine1}
                    {selectedBooking.address.addressLine2
                      ? `, ${selectedBooking.address.addressLine2}`
                      : ""}
                    ,<br />
                    {selectedBooking.address.city},{" "}
                    {selectedBooking.address.state} -{" "}
                    {selectedBooking.address.pincode},{" "}
                    {selectedBooking.address.country}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper: Dynamically builds option items for status dropdowns
const getStatusOptions = (currentStatus) => {
  const norm = (currentStatus || "pending").toLowerCase();

  if (norm === "processing") {
    return ["processing", "completed", "cancelled"];
  }

  return ["pending", "processing", "completed", "cancelled"];
};

export default AdminBookings;