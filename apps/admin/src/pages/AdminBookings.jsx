import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Eye, Search, X, RefreshCw, CreditCard } from "lucide-react";
import apiClient from "../services/apiClient";

const STATUS_BADGE = {
  completed: { cls: "success", label: "Completed" },
  cancelled: { cls: "danger", label: "Cancelled" },
  processing: { cls: "info", label: "Processing" },
  pending: { cls: "warning", label: "Pending" },
};

const PAYMENT_BADGE = {
  paid: { cls: "success", label: "Paid" },
  failed: { cls: "danger", label: "Failed" },
  not_required: { cls: "gold", label: "On Consultation" },
  pending: { cls: "warning", label: "Pending" },
};

const getAllowedTargetStatuses = (currentStatus) => {
  const norm = (currentStatus || "pending").toLowerCase();
  if (norm === "completed" || norm === "cancelled") return [norm];
  if (norm === "processing") return ["processing", "completed", "cancelled"];
  return ["pending", "processing", "completed", "cancelled"];
};

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const AdminBookings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [bookings, setBookings] = useState([]);
  const [pagination, setPagination] = useState({
    totalBookings: 0,
    totalPages: 1,
    currentPage: 1,
    limit: 10,
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [activeStatus, setActiveStatus] = useState(
    (searchParams.get("status") || "").toLowerCase()
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const urlStatus = searchParams.get("status");
    if (urlStatus !== null) setActiveStatus(urlStatus.toLowerCase());
  }, [searchParams]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const { data } = await apiClient.get("/booking/get-all-booking", {
        params: {
          page,
          limit: 10,
          search: searchQuery.trim(),
          status: activeStatus,
        },
      });

      if (data?.success) {
        setBookings(data.data?.bookings || []);
        if (data.data?.pagination) setPagination(data.data.pagination);
      } else {
        setErrorMsg(data?.message || "Failed to fetch bookings.");
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Could not load bookings from API."
      );
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, activeStatus]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleStatusTabChange = (status) => {
    setActiveStatus(status);
    setPage(1);
    setSearchParams(status ? { status } : {});
  };

  const handleUpdateStatus = async (bookingId, currentStatus, targetStatus) => {
    const normCurrent = (currentStatus || "pending").toLowerCase();
    const normTarget = (targetStatus || "").toLowerCase();

    if (normCurrent === "completed" || normCurrent === "cancelled") {
      setErrorMsg("Completed or cancelled bookings cannot be changed.");
      return;
    }
    if (normCurrent === "processing" && normTarget === "pending") {
      setErrorMsg("Processing bookings cannot be reverted to pending.");
      return;
    }

    setUpdatingId(bookingId);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const { data } = await apiClient.put(
        `/booking/update-booking/${bookingId}`,
        { status: normTarget }
      );
      if (data?.success) {
        setSuccessMsg("Booking status updated.");
        const updated = data.data;
        setBookings((prev) =>
          prev.map((b) => (b._id === bookingId ? updated : b))
        );
        if (selectedBooking?._id === bookingId) setSelectedBooking(updated);
      } else {
        setErrorMsg(data?.message || "Failed to update status.");
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Failed to update booking status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const statusTabs = [
    { key: "", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "processing", label: "Processing" },
    { key: "completed", label: "Completed" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <div>
      <div className="page-title-bar">
        <div>
          <p className="page-eyebrow">Operations</p>
          <h1>Bookings &amp; Payments</h1>
          <p className="page-subtitle">
            Track guest and member bookings, Razorpay payment status, and
            ceremony progress.
          </p>
        </div>
        <button type="button" onClick={fetchBookings} className="btn-secondary">
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>

      {errorMsg && <div className="alert-banner error">{errorMsg}</div>}
      {successMsg && <div className="alert-banner success">{successMsg}</div>}

      <div className="panel-card">
        <div className="toolbar-row">
          <div className="search-box">
            <span className="search-icon">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search booking ID, customer, email, mobile..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="filter-tabs">
            {statusTabs.map((tab) => (
              <button
                key={tab.key || "all"}
                type="button"
                className={`filter-tab ${activeStatus === tab.key ? "active" : ""}`}
                onClick={() => handleStatusTabChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading && bookings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            No bookings matched your filter.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Devotee</th>
                  <th>Pooja</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Update</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => {
                  const statusCfg = STATUS_BADGE[b.status] || STATUS_BADGE.pending;
                  const payKey = b.paymentStatus || (b.amount > 0 ? "pending" : "not_required");
                  const payCfg = PAYMENT_BADGE[payKey] || PAYMENT_BADGE.pending;
                  const allowed = getAllowedTargetStatuses(b.status);
                  const isLocked = allowed.length === 1;

                  return (
                    <tr key={b._id}>
                      <td>
                        <span
                          className="tabular-nums"
                          style={{
                            fontFamily: "monospace",
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            padding: "0.2rem 0.55rem",
                            borderRadius: "999px",
                            background: "#f5e9d4",
                            color: "#241d18",
                          }}
                        >
                          {b.bookingID}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: "#241d18" }}>
                          {b.fullName || b.user?.fullName || "Guest"}
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "#5d5146" }}>
                          {b.mobile || b.email}
                        </div>
                      </td>
                      <td style={{ fontWeight: 600, color: "#241d18" }}>
                        {b.pooja?.title || "Vedic Pooja"}
                      </td>
                      <td className="tabular-nums">{formatDate(b.poojaDate)}</td>
                      <td className="tabular-nums" style={{ fontWeight: 700 }}>
                        {Number(b.amount) > 0 ? `₹${b.amount}` : "—"}
                      </td>
                      <td>
                        <span className={`status-badge ${payCfg.cls}`}>
                          {payCfg.label}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${statusCfg.cls}`}>
                          {statusCfg.label}
                        </span>
                      </td>
                      <td>
                        <select
                          aria-label={`Update status for ${b.bookingID}`}
                          value={b.status || "pending"}
                          disabled={isLocked || updatingId === b._id}
                          onChange={(e) =>
                            handleUpdateStatus(b._id, b.status, e.target.value)
                          }
                          style={{
                            minHeight: "34px",
                            padding: "0.25rem 0.6rem",
                            borderRadius: "999px",
                            border: "1px solid rgba(198,154,82,0.45)",
                            background: "#fffdf8",
                            color: "#241d18",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            cursor: isLocked ? "not-allowed" : "pointer",
                          }}
                        >
                          {allowed.map((s) => (
                            <option key={s} value={s}>
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-sm-view"
                          onClick={() => setSelectedBooking(b)}
                        >
                          <Eye size={13} />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="pagination-bar">
            <button
              type="button"
              className="page-btn"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span style={{ fontSize: "0.82rem", color: "#5d5146", padding: "0 0.5rem" }}>
              Page {page} of {pagination.totalPages} ({pagination.totalBookings} total)
            </span>
            <button
              type="button"
              className="page-btn"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Booking & Razorpay Payment Details Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div
            className="modal-card wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header" style={{ borderBottom: "1px solid #eadbc2", paddingBottom: "0.9rem" }}>
              <div>
                <p className="page-eyebrow">Booking Dossier</p>
                <h2>{selectedBooking.bookingID}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close details"
              >
                <X size={17} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "0.9rem",
                marginBottom: "1.1rem",
              }}
            >
              <div style={{ padding: "0.95rem", borderRadius: "16px", background: "#fbf4e6" }}>
                <div style={{ fontSize: "0.72rem", color: "#5d5146", fontWeight: 600 }}>Devotee</div>
                <div style={{ fontWeight: 700, marginTop: "0.2rem" }}>
                  {selectedBooking.fullName || selectedBooking.user?.fullName || "Guest"}
                </div>
                <div style={{ fontSize: "0.82rem", color: "#5d5146" }}>{selectedBooking.email}</div>
                <div style={{ fontSize: "0.82rem", color: "#5d5146" }}>{selectedBooking.mobile}</div>
              </div>

              <div style={{ padding: "0.95rem", borderRadius: "16px", background: "#fbf4e6" }}>
                <div style={{ fontSize: "0.72rem", color: "#5d5146", fontWeight: 600 }}>Ceremony</div>
                <div style={{ fontWeight: 700, marginTop: "0.2rem" }}>
                  {selectedBooking.pooja?.title || "Vedic Pooja"}
                </div>
                <div style={{ fontSize: "0.82rem", color: "#5d5146" }}>
                  Date: {formatDate(selectedBooking.poojaDate)}
                </div>
                <div style={{ marginTop: "0.4rem" }}>
                  <span className={`status-badge ${(STATUS_BADGE[selectedBooking.status] || STATUS_BADGE.pending).cls}`}>
                    {(STATUS_BADGE[selectedBooking.status] || STATUS_BADGE.pending).label}
                  </span>
                </div>
              </div>
            </div>

            {/* Razorpay Payment Block */}
            <div
              style={{
                padding: "1rem 1.15rem",
                borderRadius: "16px",
                background: "#123229",
                color: "#fbf4e6",
                marginBottom: "1.1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.65rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.78rem", fontWeight: 700, color: "#e5be73", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  <CreditCard size={15} />
                  <span>Razorpay Payment</span>
                </span>
                <span
                  className={`status-badge ${(PAYMENT_BADGE[selectedBooking.paymentStatus] || PAYMENT_BADGE.pending).cls}`}
                >
                  {(PAYMENT_BADGE[selectedBooking.paymentStatus] || PAYMENT_BADGE.pending).label}
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "0.65rem",
                  fontSize: "0.8rem",
                }}
              >
                <div>
                  <div style={{ color: "rgba(251,244,230,0.68)", fontSize: "0.7rem" }}>Amount</div>
                  <div className="tabular-nums" style={{ fontWeight: 700, fontSize: "1.1rem", color: "#ffffff" }}>
                    {Number(selectedBooking.amount) > 0
                      ? `₹${selectedBooking.amount} ${selectedBooking.currency || "INR"}`
                      : "On consultation"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "rgba(251,244,230,0.68)", fontSize: "0.7rem" }}>Order ID</div>
                  <div style={{ fontFamily: "monospace", wordBreak: "break-all" }}>
                    {selectedBooking.razorpayOrderId || "—"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "rgba(251,244,230,0.68)", fontSize: "0.7rem" }}>Payment ID</div>
                  <div style={{ fontFamily: "monospace", wordBreak: "break-all" }}>
                    {selectedBooking.razorpayPaymentId || "—"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "rgba(251,244,230,0.68)", fontSize: "0.7rem" }}>Paid At</div>
                  <div>{selectedBooking.paidAt ? formatDate(selectedBooking.paidAt) : "—"}</div>
                </div>
              </div>
            </div>

            {selectedBooking.address && (
              <div style={{ padding: "0.95rem", borderRadius: "16px", background: "#f5e9d4", fontSize: "0.85rem" }}>
                <div style={{ fontSize: "0.72rem", color: "#5d5146", fontWeight: 700, marginBottom: "0.25rem" }}>
                  Ceremony Address
                </div>
                <div>
                  {[
                    selectedBooking.address.addressLine1,
                    selectedBooking.address.addressLine2,
                    selectedBooking.address.city,
                    selectedBooking.address.state,
                    selectedBooking.address.pincode,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
