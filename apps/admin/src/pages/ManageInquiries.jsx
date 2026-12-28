// src/pages/admin/ManageInquiries.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

const CONTACT_API = "http://localhost:8000/api/v1/contact";

const getStatusBadge = (status) => {
  const norm = (status || "pending").toLowerCase();
  if (norm === "completed") {
    return <span className="status-badge success">✓ RESOLVED</span>;
  }
  if (norm === "contacted") {
    return <span className="status-badge info">⚙️ CONTACTED</span>;
  }
  return <span className="status-badge warning">⏳ PENDING</span>;
};

const getStatusOptions = (currentStatus) => {
  const norm = (currentStatus || "pending").toLowerCase();
  if (norm === "completed") {
    return ["completed"]; // Locked
  }
  if (norm === "contacted") {
    return ["contacted", "completed"]; // Cannot revert to pending
  }
  return ["pending", "contacted", "completed"];
};

const ManageInquiries = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Data States
  const [inquiries, setInquiries] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalContacts: 0,
    totalPages: 1,
  });

  // UI Control States
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatus, setActiveStatus] = useState(
    searchParams.get("status") || ""
  );
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Modal State for Viewing Full Details
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  // Sync activeStatus with URL parameter (from Dashboard overview clicks)
  useEffect(() => {
    const urlStatus = searchParams.get("status");
    if (urlStatus !== null) {
      setActiveStatus(urlStatus.toLowerCase());
    }
  }, [searchParams]);

  // 1. FETCH INQUIRIES (GET)
  const fetchInquiries = useCallback(
    async (page = 1, search = "", status = "") => {
      setLoading(true);
      setErrorMessage("");
      try {
        const queryParams = new URLSearchParams({
          page,
          limit: 10,
          search: search.trim(),
          ...(status ? { status } : {}),
        });

        const res = await fetch(
          `${CONTACT_API}/fetch-all-inquiry?${queryParams.toString()}`,
          {
            headers: {
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );
        const data = await res.json();

        if (res.ok && data.status) {
          const list = data.contacts || [];
          setInquiries(list);
          if (data.pagination) {
            setPagination({
              currentPage: data.pagination.currentPage || page,
              limit: data.pagination.limit || 10,
              totalContacts: data.pagination.totalContacts || list.length,
              totalPages: data.pagination.totalPages || 1,
            });
          }
        } else {
          setInquiries([]);
          setPagination((prev) => ({
            ...prev,
            currentPage: 1,
            totalContacts: 0,
            totalPages: 1,
          }));
        }
      } catch (err) {
        setErrorMessage("Could not connect to backend server.");
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  useEffect(() => {
    fetchInquiries(1, searchQuery, activeStatus);
  }, [fetchInquiries, searchQuery, activeStatus]);

  // Status Filter Tab Change
  const handleStatusFilterChange = (status) => {
    setActiveStatus(status);
    if (status) {
      setSearchParams({ status });
    } else {
      setSearchParams({});
    }
  };

  // Page Change Handler
  const handlePageChange = (newPage) => {
    if (
      newPage >= 1 &&
      newPage <= pagination.totalPages &&
      newPage !== pagination.currentPage
    ) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchInquiries(newPage, searchQuery, activeStatus);
    }
  };

  // 2. UPDATE INQUIRY STATUS (PUT /update-inquiry/:id)
  const handleUpdateStatus = async (inquiryId, currentStatus, targetStatus) => {
    const normCurrent = (currentStatus || "pending").toLowerCase();
    const normTarget = (targetStatus || "").toLowerCase();

    if (normCurrent === "completed") {
      setErrorMessage("Completed inquiries are locked and cannot be changed.");
      return;
    }
    if (normCurrent === "contacted" && normTarget === "pending") {
      setErrorMessage("Contacted inquiries cannot be reverted to pending.");
      return;
    }

    setUpdatingId(inquiryId);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const res = await fetch(`${CONTACT_API}/update-inquiry/${inquiryId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status: normTarget }),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        setSuccessMessage("Inquiry status updated successfully!");
        setInquiries((prev) =>
          prev.map((item) =>
            item._id === inquiryId ? { ...item, status: normTarget } : item
          )
        );

        if (selectedInquiry && selectedInquiry._id === inquiryId) {
          setSelectedInquiry((prev) => ({ ...prev, status: normTarget }));
        }
      } else {
        setErrorMessage(data.message || "Failed to update inquiry status.");
      }
    } catch (err) {
      setErrorMessage("Network error during status update.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div style={{ padding: "1rem 0" }}>
      <style>{`
        .status-badge {
          padding: 0.35rem 0.8rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 800;
          display: inline-block;
        }
        .status-badge.success { background: rgba(74, 222, 128, 0.18); color: #4ade80; border: 1px solid #4ade80; }
        .status-badge.info { background: rgba(96, 165, 250, 0.18); color: #60a5fa; border: 1px solid #60a5fa; }
        .status-badge.warning { background: rgba(251, 191, 36, 0.18); color: #fbbf24; border: 1px solid #fbbf24; }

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
        .query-badge {
          background: rgba(212, 175, 55, 0.15);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          font-size: 0.78rem;
          font-weight: 600;
          display: inline-block;
        }
      `}</style>

      {/* ---------------- TOOLBAR ---------------- */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div
          className="panel-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "Cinzel, serif",
                color: "var(--gold-bright)",
                fontSize: "1.8rem",
              }}
            >
              📞 Devotee Inquiries & Contact Requests
            </h1>
            <p
              style={{
                color: "var(--text-gold)",
                fontSize: "0.85rem",
                marginTop: "0.2rem",
              }}
            >
              Review customer questions, prayer requests, and manage follow-up status.
            </p>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div
          className="toolbar-row"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            background: "rgba(31, 2, 6, 0.85)",
            border: "1px solid var(--gold-border)",
            borderRadius: "14px",
            padding: "1rem 1.2rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {[
              { label: "All", value: "" },
              { label: "Pending", value: "pending" },
              { label: "Contacted", value: "contacted" },
              { label: "Completed", value: "completed" },
            ].map((tab) => (
              <button
                key={tab.value}
                className={`filter-btn ${activeStatus === tab.value ? "active" : ""}`}
                onClick={() => handleStatusFilterChange(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="search-box"
            style={{ flex: 1, minWidth: "220px", maxWidth: "340px" }}
          >
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search name, email, mobile..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Total:{" "}
              <strong style={{ color: "var(--gold-bright)" }}>
                {pagination.totalContacts || inquiries.length}
              </strong>{" "}
              inquiries
            </span>

            {/* List / Grid Toggle */}
            <div
              style={{
                display: "flex",
                background: "rgba(20, 0, 4, 0.7)",
                border: "1px solid var(--gold-border)",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setViewMode("list")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "list" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "list" ? "#2b0006" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                ☰ List
              </button>
              <button
                onClick={() => setViewMode("grid")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "grid" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "grid" ? "#2b0006" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                ☷ Grid
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {successMessage && (
        <div
          style={{
            background: "rgba(74, 222, 128, 0.15)",
            color: "#4ade80",
            border: "1px solid #4ade80",
            padding: "0.8rem 1.2rem",
            borderRadius: "8px",
            marginBottom: "1.2rem",
          }}
        >
          ✓ {successMessage}
        </div>
      )}
      {errorMessage && (
        <div
          style={{
            background: "rgba(220, 38, 38, 0.2)",
            border: "1px solid var(--danger-red)",
            color: "#fca5a5",
            padding: "0.8rem 1.2rem",
            borderRadius: "8px",
            marginBottom: "1.2rem",
          }}
        >
          ⚠️ {errorMessage}
        </div>
      )}

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="panel-card" style={{ minHeight: "400px" }}>
        {loading && inquiries.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 0",
              color: "var(--gold-bright)",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading contact inquiries...
          </div>
        ) : inquiries.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>📞</div>
            <h3
              style={{
                fontFamily: "Cinzel, serif",
                color: "var(--gold-bright)",
                fontSize: "1.4rem",
                marginBottom: "0.4rem",
              }}
            >
              No Inquiries Found
            </h3>
            <p
              style={{
                color: "var(--text-gold)",
                fontSize: "0.9rem",
                marginBottom: "1.5rem",
              }}
            >
              No customer inquiries match the current filter or search criteria.
            </p>
          </div>
        ) : viewMode === "list" ? (
          /* LIST VIEW (TABLE) */
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "60px", textAlign: "center" }}>S.No</th>
                  <th>Devotee Name</th>
                  <th>Contact Details</th>
                  <th>Query Type</th>
                  <th>Message Preview</th>
                  <th>Status</th>
                  <th style={{ width: "160px" }}>Update / View</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((item, idx) => {
                  const serialNo =
                    (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const currentNorm = (item.status || "pending").toLowerCase();
                  const allowedOptions = getStatusOptions(currentNorm);
                  const isLocked = currentNorm === "completed";

                  return (
                    <tr key={item._id}>
                      <td
                        style={{
                          textAlign: "center",
                          fontWeight: "600",
                          color: "var(--gold-bright)",
                        }}
                      >
                        {serialNo}
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>
                        {item.fullName}
                      </td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <div>📞 {item.mobile}</div>
                        <div style={{ color: "var(--text-gold)", fontSize: "0.8rem" }}>
                          ✉️ {item.email}
                        </div>
                      </td>
                      <td>
                        <span className="query-badge">{item.queryType}</span>
                      </td>
                      <td
                        style={{
                          maxWidth: "240px",
                          fontSize: "0.85rem",
                          color: "#fff",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        "{item.message}"
                      </td>
                      <td>{getStatusBadge(item.status)}</td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                          }}
                        >
                          {isLocked ? (
                            <span
                              style={{
                                fontSize: "0.75rem",
                                color: "#9ca3af",
                                fontStyle: "italic",
                              }}
                            >
                              🔒 Locked
                            </span>
                          ) : (
                            <select
                              className="status-select"
                              value={currentNorm}
                              disabled={updatingId === item._id}
                              onChange={(e) =>
                                handleUpdateStatus(
                                  item._id,
                                  currentNorm,
                                  e.target.value
                                )
                              }
                            >
                              {allowedOptions.map((st) => (
                                <option key={st} value={st}>
                                  {st.charAt(0).toUpperCase() + st.slice(1)}
                                </option>
                              ))}
                            </select>
                          )}

                          <button
                            className="btn-sm-edit"
                            onClick={() => setSelectedInquiry(item)}
                          >
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* GRID VIEW (CARDS) */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
              padding: "0.5rem 0",
            }}
          >
            {inquiries.map((item) => {
              const currentNorm = (item.status || "pending").toLowerCase();
              const allowedOptions = getStatusOptions(currentNorm);
              const isLocked = currentNorm === "completed";

              return (
                <div
                  key={item._id}
                  style={{
                    background: "var(--card-bg)",
                    border: "1.5px solid var(--gold-border)",
                    borderRadius: "14px",
                    padding: "1.3rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "0.6rem",
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: "Cinzel, serif",
                          color: "var(--gold-bright)",
                          fontSize: "1.1rem",
                          margin: 0,
                        }}
                      >
                        {item.fullName}
                      </h3>
                      {getStatusBadge(item.status)}
                    </div>

                    <div style={{ marginBottom: "0.8rem" }}>
                      <span className="query-badge">{item.queryType}</span>
                    </div>

                    <div
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--text-gold)",
                        marginBottom: "0.8rem",
                      }}
                    >
                      <div>📞 {item.mobile}</div>
                      <div>✉️ {item.email}</div>
                    </div>

                    <div
                      style={{
                        background: "rgba(10, 0, 3, 0.6)",
                        padding: "0.8rem",
                        borderRadius: "8px",
                        fontSize: "0.85rem",
                        lineHeight: "1.5",
                        color: "#fff",
                        maxHeight: "90px",
                        overflowY: "auto",
                      }}
                    >
                      "{item.message}"
                    </div>
                  </div>

                  <div
                    style={{
                      borderTop: "1px dashed rgba(212, 175, 55, 0.3)",
                      paddingTop: "0.8rem",
                      marginTop: "1rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {isLocked ? (
                      <span style={{ fontSize: "0.75rem", color: "#9ca3af" }}>
                        🔒 Resolved
                      </span>
                    ) : (
                      <select
                        className="status-select"
                        value={currentNorm}
                        disabled={updatingId === item._id}
                        onChange={(e) =>
                          handleUpdateStatus(
                            item._id,
                            currentNorm,
                            e.target.value
                          )
                        }
                      >
                        {allowedOptions.map((st) => (
                          <option key={st} value={st}>
                            {st.charAt(0).toUpperCase() + st.slice(1)}
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      className="btn-sm-edit"
                      onClick={() => setSelectedInquiry(item)}
                    >
                      Full Details →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* PAGINATION CONTROLS */}
        {pagination.totalPages > 1 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid var(--gold-border)",
                background:
                  pagination.currentPage === 1
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(20, 0, 4, 0.8)",
                color:
                  pagination.currentPage === 1 ? "#666" : "var(--gold-bright)",
                cursor: pagination.currentPage === 1 ? "not-allowed" : "pointer",
                fontSize: "0.85rem",
              }}
            >
              Previous
            </button>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  style={{
                    padding: "0.5rem 0.9rem",
                    borderRadius: "6px",
                    border: "1px solid var(--gold-border)",
                    background:
                      p === pagination.currentPage
                        ? "var(--gold-bright)"
                        : "rgba(20, 0, 4, 0.8)",
                    color:
                      p === pagination.currentPage
                        ? "#2b0006"
                        : "var(--text-gold)",
                    fontWeight: p === pagination.currentPage ? "700" : "500",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  {p}
                </button>
              )
            )}

            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid var(--gold-border)",
                background:
                  pagination.currentPage === pagination.totalPages
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(20, 0, 4, 0.8)",
                color:
                  pagination.currentPage === pagination.totalPages
                    ? "#666"
                    : "var(--gold-bright)",
                cursor:
                  pagination.currentPage === pagination.totalPages
                    ? "not-allowed"
                    : "pointer",
                fontSize: "0.85rem",
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* ---------------- FULL DETAILS POPUP MODAL ---------------- */}
      {selectedInquiry && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3000,
            padding: "1rem",
          }}
          onClick={() => setSelectedInquiry(null)}
        >
          <div
            style={{
              background: "var(--card-bg)",
              border: "2px solid var(--gold-border)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "560px",
              padding: "2rem",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.2rem",
                borderBottom: "1px solid rgba(212, 175, 55, 0.3)",
                paddingBottom: "0.8rem",
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "Cinzel, serif",
                    color: "var(--gold-bright)",
                    fontSize: "1.3rem",
                    margin: 0,
                  }}
                >
                  {selectedInquiry.fullName}
                </h2>
                <span className="query-badge" style={{ marginTop: "0.4rem" }}>
                  Query: {selectedInquiry.queryType}
                </span>
              </div>
              <div>{getStatusBadge(selectedInquiry.status)}</div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.8rem",
                marginBottom: "1.2rem",
                background: "rgba(10, 0, 3, 0.6)",
                padding: "1rem",
                borderRadius: "10px",
                border: "1px solid rgba(212, 175, 55, 0.2)",
              }}
            >
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-gold)" }}>
                  Phone Number
                </div>
                <a
                  href={`tel:${selectedInquiry.mobile}`}
                  style={{
                    color: "#4ade80",
                    fontWeight: "600",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  📞 {selectedInquiry.mobile}
                </a>
              </div>

              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-gold)" }}>
                  Email Address
                </div>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  style={{
                    color: "var(--gold-bright)",
                    fontWeight: "600",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    wordBreak: "break-all",
                  }}
                >
                  ✉️ {selectedInquiry.email}
                </a>
              </div>

              {selectedInquiry.createdAt && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-gold)" }}>
                    Received Date
                  </div>
                  <div style={{ color: "#fff", fontSize: "0.88rem" }}>
                    🗓️{" "}
                    {new Date(selectedInquiry.createdAt).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--gold-bright)",
                  fontWeight: "700",
                  marginBottom: "0.4rem",
                }}
              >
                Inquiry Message:
              </div>
              <div
                style={{
                  background: "rgba(15, 0, 3, 0.8)",
                  border: "1px solid var(--gold-border)",
                  borderRadius: "8px",
                  padding: "1rem",
                  color: "#fff",
                  lineHeight: "1.6",
                  fontSize: "0.92rem",
                  maxHeight: "180px",
                  overflowY: "auto",
                }}
              >
                {selectedInquiry.message}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <a
                  href={`tel:${selectedInquiry.mobile}`}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "rgba(74, 222, 128, 0.2)",
                    border: "1px solid #4ade80",
                    color: "#4ade80",
                    borderRadius: "6px",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                  }}
                >
                  📞 Call
                </a>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "rgba(251, 191, 36, 0.2)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold-bright)",
                    borderRadius: "6px",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                  }}
                >
                  ✉️ Email
                </a>
              </div>

              <button
                className="btn-sm-delete"
                onClick={() => setSelectedInquiry(null)}
                style={{ padding: "0.6rem 1.4rem" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageInquiries;