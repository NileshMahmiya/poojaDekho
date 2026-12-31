import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Eye, Mail, Phone, RefreshCw, Search, X } from "lucide-react";
import apiClient from "../services/apiClient";

const STATUS_CFG = {
  completed: { cls: "success", label: "Resolved" },
  contacted: { cls: "info", label: "Contacted" },
  pending: { cls: "warning", label: "Pending" },
};

const getStatusOptions = (currentStatus) => {
  const norm = (currentStatus || "pending").toLowerCase();
  if (norm === "completed") return ["completed"];
  if (norm === "contacted") return ["contacted", "completed"];
  return ["pending", "contacted", "completed"];
};

const ManageInquiries = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inquiries, setInquiries] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalContacts: 0,
    totalPages: 1,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatus, setActiveStatus] = useState(
    (searchParams.get("status") || "").toLowerCase()
  );
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    const urlStatus = searchParams.get("status");
    if (urlStatus !== null) setActiveStatus(urlStatus.toLowerCase());
  }, [searchParams]);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.get("/contact/fetch-all-inquiry", {
        params: {
          page,
          limit: 10,
          search: searchQuery.trim(),
          ...(activeStatus ? { status: activeStatus } : {}),
        },
      });
      if (data?.status) {
        setInquiries(data.contacts || []);
        if (data.pagination) setPagination(data.pagination);
      } else {
        setInquiries([]);
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not load consultation inquiries."
      );
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, activeStatus]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const handleStatusFilterChange = (status) => {
    setActiveStatus(status);
    setPage(1);
    setSearchParams(status ? { status } : {});
  };

  const handleUpdateStatus = async (inquiryId, currentStatus, targetStatus) => {
    const normCurrent = (currentStatus || "pending").toLowerCase();
    const normTarget = (targetStatus || "").toLowerCase();

    if (normCurrent === "completed") {
      setErrorMessage("Resolved inquiries are locked.");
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
      const { data } = await apiClient.put(
        `/contact/update-inquiry/${inquiryId}`,
        { status: normTarget }
      );
      if (data?.contact) {
        setSuccessMessage("Inquiry status updated.");
        setInquiries((prev) =>
          prev.map((row) => (row._id === inquiryId ? data.contact : row))
        );
        if (selectedInquiry?._id === inquiryId) setSelectedInquiry(data.contact);
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Could not update inquiry status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className="page-title-bar">
        <div>
          <p className="page-eyebrow">Consultations</p>
          <h1>Consult Inquiries</h1>
          <p className="page-subtitle">
            Requests submitted from the Consult a Panditji page.
          </p>
        </div>
        <button type="button" onClick={fetchInquiries} className="btn-secondary">
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>

      {errorMessage && <div className="alert-banner error">{errorMessage}</div>}
      {successMessage && <div className="alert-banner success">{successMessage}</div>}

      <div className="panel-card">
        <div className="toolbar-row">
          <div className="search-box">
            <span className="search-icon">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search name, email, or mobile..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="filter-tabs">
            {[
              { key: "", label: "All" },
              { key: "pending", label: "Pending" },
              { key: "contacted", label: "Contacted" },
              { key: "completed", label: "Resolved" },
            ].map((tab) => (
              <button
                key={tab.key || "all"}
                type="button"
                className={`filter-tab ${activeStatus === tab.key ? "active" : ""}`}
                onClick={() => handleStatusFilterChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading && inquiries.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            Loading inquiries...
          </div>
        ) : inquiries.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#5d5146" }}>
            No consultation inquiries found.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Topic</th>
                  <th>Status</th>
                  <th>Update</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((row) => {
                  const cfg = STATUS_CFG[row.status] || STATUS_CFG.pending;
                  const options = getStatusOptions(row.status);
                  const isLocked = options.length === 1;

                  return (
                    <tr key={row._id}>
                      <td style={{ fontWeight: 600, color: "#241d18" }}>
                        {row.fullName}
                      </td>
                      <td>
                        <div style={{ fontSize: "0.82rem" }}>{row.email}</div>
                        <div style={{ fontSize: "0.75rem", color: "#5d5146" }}>
                          {row.mobile}
                        </div>
                      </td>
                      <td>
                        <span className="status-badge gold">
                          {row.queryType || "Consultation"}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${cfg.cls}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td>
                        <select
                          value={row.status || "pending"}
                          disabled={isLocked || updatingId === row._id}
                          onChange={(e) =>
                            handleUpdateStatus(row._id, row.status, e.target.value)
                          }
                          style={{
                            minHeight: "34px",
                            padding: "0.25rem 0.65rem",
                            borderRadius: "999px",
                            border: "1px solid rgba(198,154,82,0.45)",
                            background: "#fffdf8",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            cursor: isLocked ? "not-allowed" : "pointer",
                          }}
                        >
                          {options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt === "completed"
                                ? "Resolved"
                                : opt.charAt(0).toUpperCase() + opt.slice(1)}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-sm-view"
                          onClick={() => setSelectedInquiry(row)}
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
            <span style={{ fontSize: "0.82rem", color: "#5d5146" }}>
              Page {page} of {pagination.totalPages}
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

      {selectedInquiry && (
        <div className="modal-overlay" onClick={() => setSelectedInquiry(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ borderBottom: "1px solid #eadbc2", paddingBottom: "0.85rem" }}>
              <div>
                <p className="page-eyebrow">{selectedInquiry.queryType || "Consultation"}</p>
                <h2>{selectedInquiry.fullName}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              <a href={`mailto:${selectedInquiry.email}`} className="btn-secondary">
                <Mail size={14} />
                <span>{selectedInquiry.email}</span>
              </a>
              <a href={`tel:${selectedInquiry.mobile}`} className="btn-secondary">
                <Phone size={14} />
                <span>{selectedInquiry.mobile}</span>
              </a>
            </div>

            <div style={{ padding: "1rem", borderRadius: "16px", background: "#fbf4e6", fontSize: "0.9rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>
              {selectedInquiry.message}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageInquiries;
