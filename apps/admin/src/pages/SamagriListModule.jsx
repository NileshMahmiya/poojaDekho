import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

// =========================================================================
// 1. ADD / CREATE SAMAGRI LIST COMPONENT (With Inline Item Creation)
// =========================================================================
export const AddSamagriList = () => {
  const navigate = useNavigate();

  // Form State
  const [samagriListTitle, setSamagriListTitle] = useState("");
  const [samagriListDescription, setSamagriListDescription] = useState("");
  const [headers, setHeaders] = useState([
    { headerTitle: "General Samagri", samagriItems: [] }
  ]);

  // Master Items & Quantity Types for Selection
  const [availableItems, setAvailableItems] = useState([]);
  const [quantityTypes, setQuantityTypes] = useState([]);

  // Quick Create Item Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetHeaderIndex, setTargetHeaderIndex] = useState(0);
  const [newItemData, setNewItemData] = useState({
    itemName: "",
    itemQuantity: "",
    itemQtType: "",
  });
  const [creatingItem, setCreatingItem] = useState(false);

  // Status & Notifications
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  useEffect(() => {
    fetchSamagriItems();
    fetchQuantityTypes();
  }, []);

  const fetchSamagriItems = async (search = "") => {
    try {
      const res = await axios.get(`${API_BASE_URL}/samagri-item/get-all-items`, {
        params: { limit: 100, search },
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data && res.data.samagriItems) {
        setAvailableItems(res.data.samagriItems);
      }
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  const fetchQuantityTypes = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/quantity-type/get-all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const types = res.data?.quantityTypes || res.data?.data || [];
      setQuantityTypes(types);
      if (types.length > 0) {
        setNewItemData((prev) => ({ ...prev, itemQtType: types[0]._id }));
      }
    } catch (err) {
      console.error("Error fetching quantity types:", err);
    }
  };

  const handleAddHeader = () => {
    setHeaders([...headers, { headerTitle: "", samagriItems: [] }]);
  };

  const handleRemoveHeader = (index) => {
    if (headers.length === 1) return;
    setHeaders(headers.filter((_, i) => i !== index));
  };

  const handleHeaderTitleChange = (index, value) => {
    const updated = [...headers];
    updated[index].headerTitle = value;
    setHeaders(updated);
  };

  const handleToggleItem = (headerIdx, itemId) => {
    const updated = [...headers];
    const itemArray = updated[headerIdx].samagriItems;
    if (itemArray.includes(itemId)) {
      updated[headerIdx].samagriItems = itemArray.filter((id) => id !== itemId);
    } else {
      updated[headerIdx].samagriItems = [...itemArray, itemId];
    }
    setHeaders(updated);
  };

  const handleCreateNewItem = async (e) => {
    e.preventDefault();
    if (!newItemData.itemName || !newItemData.itemQuantity || !newItemData.itemQtType) {
      alert("Please fill all item fields");
      return;
    }

    setCreatingItem(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/samagri-item/create-samagri-items`,
        newItemData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const created = res.data?.samagriItem;
      if (created) {
        setAvailableItems((prev) => [created, ...prev]);

        const updated = [...headers];
        updated[targetHeaderIndex].samagriItems.push(created._id);
        setHeaders(updated);

        setNewItemData({
          itemName: "",
          itemQuantity: "",
          itemQtType: quantityTypes[0]?._id || "",
        });
        setIsModalOpen(false);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create item.");
    } finally {
      setCreatingItem(false);
    }
  };

  const handleSubmitList = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!samagriListTitle.trim() || !samagriListDescription.trim()) {
      setErrorMsg("List title and description are required.");
      return;
    }

    const formattedHeaders = headers.map((h) => ({
      headerTitle: h.headerTitle.trim() || "Items List",
      samagriItems: h.samagriItems,
    }));

    setSubmitting(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/samagriList/add-list`,
        {
          samagriListTitle: samagriListTitle.trim(),
          samagriListDescription: samagriListDescription.trim(),
          headers: formattedHeaders,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data && res.data.status) {
        setSuccessMsg("Samagri List created successfully!");
        setTimeout(() => navigate("/admin/samagri-lists"), 1200);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to create samagri list.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem 0", color: "#472d22" }}>
      <style>{`
        .form-card {
          background: rgba(31, 2, 6, 0.9);
          border: 1px solid var(--gold-border, #b58a3b);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
        }
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: #fffdf7;
          border: 1px solid var(--gold-border, #b58a3b);
          border-radius: 8px;
          color: #fff;
          font-size: 0.95rem;
          outline: none;
          margin-top: 0.3rem;
        }
        .header-section-box {
          background: #fffdf7;
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .items-chips-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          max-height: 180px;
          overflow-y: auto;
          margin-top: 0.8rem;
          padding: 0.5rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: 8px;
        }
        .item-chip {
          padding: 0.35rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          cursor: pointer;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background: #fffdf7;
          color: var(--text-gold, #5a3e31);
          transition: all 0.2s ease;
        }
        .item-chip.selected {
          background: linear-gradient(135deg, #c46a24, #c46a24);
          color: #000;
          font-weight: 700;
          border-color: #c46a24;
        }
        .btn-gold {
          padding: 0.75rem 1.8rem;
          background: linear-gradient(135deg, #c46a24 0%, #c46a24 100%);
          border: none;
          color: #f8eed8;
          font-weight: 800;
          border-radius: 25px;
          cursor: pointer;
          font-family: Cormorant Garamond, Georgia, serif;
        }
        .btn-outline-gold {
          padding: 0.4rem 0.9rem;
          background: transparent;
          border: 1px solid var(--gold-bright, #c46a24);
          color: var(--gold-bright, #c46a24);
          border-radius: 20px;
          font-size: 0.8rem;
          cursor: pointer;
          font-weight: 600;
        }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontSize: "1.8rem", margin: 0 }}>
          🌿 Create Sacred Samagri List
        </h1>
        <button className="btn-outline-gold" onClick={() => navigate("/admin/samagri-lists")}>
          ← View All Lists
        </button>
      </div>

      {successMsg && <div style={{ background: "rgba(74, 222, 128, 0.15)", color: "#2f6b48", border: "1px solid #2f6b48", padding: "0.8rem", borderRadius: "8px", marginBottom: "1rem", textAlign: "center" }}>✓ {successMsg}</div>}
      {errorMsg && <div style={{ background: "rgba(239, 68, 68, 0.15)", color: "#9b2c2c", border: "1px solid #9b2c2c", padding: "0.8rem", borderRadius: "8px", marginBottom: "1rem", textAlign: "center" }}>⚠️ {errorMsg}</div>}

      <form onSubmit={handleSubmitList} className="form-card">
        <div style={{ marginBottom: "1.2rem" }}>
          <label style={{ color: "var(--gold-bright, #c46a24)", fontSize: "0.85rem", fontWeight: 600 }}>
            Samagri List Title *
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Satyanarayan Maha Puja Samagri List"
            value={samagriListTitle}
            onChange={(e) => setSamagriListTitle(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "1.8rem" }}>
          <label style={{ color: "var(--gold-bright, #c46a24)", fontSize: "0.85rem", fontWeight: 600 }}>
            List Description *
          </label>
          <textarea
            rows="3"
            className="form-input"
            placeholder="Describe the significance and preparation notes for this ritual..."
            value={samagriListDescription}
            onChange={(e) => setSamagriListDescription(e.target.value)}
            required
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", margin: 0 }}>
            📜 Sections & Samagri Items
          </h3>
          <button type="button" className="btn-outline-gold" onClick={handleAddHeader}>
            + Add Another Header / Section
          </button>
        </div>

        {headers.map((header, hIdx) => (
          <div key={hIdx} className="header-section-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "0.8rem" }}>
              <div style={{ flex: 1 }}>
                <label style={{ color: "var(--text-gold, #5a3e31)", fontSize: "0.8rem", fontWeight: 600 }}>
                  Section Header Title #{hIdx + 1}
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Havan Samagri / Paan Supari"
                  value={header.headerTitle}
                  onChange={(e) => handleHeaderTitleChange(hIdx, e.target.value)}
                  required
                />
              </div>

              {headers.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveHeader(hIdx)}
                  style={{ background: "transparent", border: "none", color: "#9b2c2c", cursor: "pointer", fontSize: "1.2rem", marginTop: "1rem" }}
                  title="Remove Section"
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-gold, #5a3e31)" }}>
                Selected Items: <strong>{header.samagriItems.length}</strong>
              </span>

              <button
                type="button"
                className="btn-outline-gold"
                onClick={() => {
                  setTargetHeaderIndex(hIdx);
                  setIsModalOpen(true);
                }}
              >
                + Quick Add New Item to DB
              </button>
            </div>

            <div className="items-chips-grid">
              {availableItems.map((item) => {
                const isSelected = header.samagriItems.includes(item._id);
                return (
                  <div
                    key={item._id}
                    className={`item-chip ${isSelected ? "selected" : ""}`}
                    onClick={() => handleToggleItem(hIdx, item._id)}
                  >
                    {item.itemName} ({item.itemQuantity} {item.itemQtType?.quantityShortForm || item.itemQtType?.typeName || ""}) {isSelected ? "✓" : "+"}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div style={{ textAlign: "right", marginTop: "2rem" }}>
          <button type="submit" className="btn-gold" disabled={submitting}>
            {submitting ? "Saving Sacred List..." : "💾 Save Samagri List"}
          </button>
        </div>
      </form>

      {/* QUICK CREATE SAMAGRI ITEM MODAL */}
      {isModalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(71, 45, 34, 0.42)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10000, padding: "1rem" }}>
          <div style={{ background: "rgba(31, 2, 6, 0.98)", border: "1px solid var(--gold-border, #b58a3b)", borderRadius: "16px", maxWidth: "450px", width: "100%", padding: "1.8rem" }}>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", margin: "0 0 1rem 0" }}>
              ✨ Quick Add Samagri Item
            </h3>

            <form onSubmit={handleCreateNewItem}>
              <div style={{ marginBottom: "0.8rem" }}>
                <label style={{ fontSize: "0.8rem", color: "var(--text-gold, #5a3e31)" }}>Item Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Pure Ghee / Kapoor"
                  value={newItemData.itemName}
                  onChange={(e) => setNewItemData({ ...newItemData, itemName: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1.2rem" }}>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-gold, #5a3e31)" }}>Quantity *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. 500 / 1"
                    value={newItemData.itemQuantity}
                    onChange={(e) => setNewItemData({ ...newItemData, itemQuantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-gold, #5a3e31)" }}>Unit Type *</label>
                  <select
                    className="form-input"
                    value={newItemData.itemQtType}
                    onChange={(e) => setNewItemData({ ...newItemData, itemQtType: e.target.value })}
                    required
                  >
                    {quantityTypes.map((qt) => (
                      <option key={qt._id} value={qt._id}>
                        {qt.typeName} ({qt.quantityShortForm})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.8rem" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{ background: "transparent", border: "1px solid rgba(212,175,55,0.4)", color: "#472d22", padding: "0.6rem 1.2rem", borderRadius: "8px", cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-gold" disabled={creatingItem}>
                  {creatingItem ? "Adding..." : "Add & Select"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. ALL SAMAGRI LISTS OVERVIEW COMPONENT
// =========================================================================
export const SamagriLists = () => {
  const navigate = useNavigate();
  const [lists, setLists] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalLists: 0 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchLists();
  }, [page, search]);

  const fetchLists = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/samagriList/get-all`, {
        params: { page, limit: 9, search },
      });
      if (res.data && res.data.success) {
        setLists(res.data.data?.lists || []);
        if (res.data.data?.pagination) {
          setPagination(res.data.data.pagination);
        }
      }
    } catch (err) {
      console.error("Fetch samagri lists error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%)", color: "#472d22", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <style>{`
        .lists-container {
          max-width: 1100px;
          margin: 0 auto 5rem auto;
          width: 90%;
          flex: 1;
          padding-top: 2rem;
        }
        .sl-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .sl-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border, #b58a3b);
          border-radius: 14px;
          padding: 1.5rem;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .sl-card:hover {
          transform: translateY(-4px);
          border-color: var(--gold-bright, #c46a24);
          box-shadow: 0 8px 25px rgba(251, 191, 36, 0.2);
        }
        .sl-title {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright, #c46a24);
          font-size: 1.25rem;
          margin: 0 0 0.5rem 0;
        }
        .sl-desc {
          color: var(--text-gold, #5a3e31);
          font-size: 0.88rem;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <div className="lists-container">
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontSize: "2.2rem", margin: "0 0 0.5rem 0" }}>
            🌿 Vedic Samagri Lists
          </h1>
          <p style={{ color: "var(--text-gold, #5a3e31)", fontSize: "0.95rem" }}>
            Explore complete samagri preparations and download ritual PDFs
          </p>

          <input
            type="text"
            placeholder="Search samagri list by title or keyword..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            style={{
              marginTop: "1rem",
              padding: "0.75rem 1.2rem",
              width: "100%",
              maxWidth: "500px",
              background: "#fffdf7",
              border: "1px solid var(--gold-border, #b58a3b)",
              borderRadius: "25px",
              color: "#472d22",
              outline: "none",
            }}
          />
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "var(--gold-bright, #c46a24)" }}>
            🪔 Loading sacred lists...
          </div>
        ) : lists.length > 0 ? (
          <>
            <div className="sl-grid">
              {lists.map((item) => (
                <div
                  key={item._id}
                  className="sl-card"
                  onClick={() => navigate(`/samagri-list/${item._id}`)}
                >
                  <div>
                    <h3 className="sl-title">{item.samagriListTitle}</h3>
                    <p className="sl-desc">{item.samagriListDescription}</p>
                  </div>
                  <div style={{ marginTop: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px dashed rgba(212, 175, 55, 0.2)", paddingTop: "0.8rem" }}>
                    <span style={{ fontSize: "0.78rem", color: "var(--gold-bright, #c46a24)" }}>
                      {item.headers?.length || 0} Sections Included
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "#2f6b48", fontWeight: "700" }}>
                      View & Download PDF →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "2.5rem" }}>
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  style={{ padding: "0.5rem 1.2rem", background: "#fffdf7", border: "1px solid var(--gold-border, #b58a3b)", color: "var(--gold-bright, #c46a24)", borderRadius: "8px", cursor: page === 1 ? "not-allowed" : "pointer" }}
                >
                  ← Previous
                </button>
                <span style={{ alignSelf: "center", color: "var(--text-gold, #5a3e31)" }}>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  disabled={page === pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  style={{ padding: "0.5rem 1.2rem", background: "#fffdf7", border: "1px solid var(--gold-border, #b58a3b)", color: "var(--gold-bright, #c46a24)", borderRadius: "8px", cursor: page === pagination.totalPages ? "not-allowed" : "pointer" }}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem", background: "rgba(31, 2, 6, 0.7)", borderRadius: "14px", border: "1px dashed var(--gold-border, #b58a3b)" }}>
            No samagri lists found matching your search.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

// =========================================================================
// 3. SINGLE SAMAGRI LIST VIEW & A4 PDF GENERATOR
// =========================================================================
export const SingleSamagriList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pdfRef = useRef(null);

  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    fetchSingleList();
  }, [id]);

  const fetchSingleList = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/samagriList/get-single/${id}`);
      if (res.data && res.data.success) {
        setList(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching list:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!pdfRef.current || !list) return;
    setDownloading(true);

    try {
      let html2pdf = window.html2pdf;
      if (!html2pdf) {
        const module = await import("html2pdf.js");
        html2pdf = module.default || module;
      }

      const opt = {
        margin: [8, 8, 8, 8],
        filename: `${list.samagriListTitle.replace(/[^a-zA-Z0-9]/g, "_")}_Samagri_List.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      await html2pdf().set(opt).from(pdfRef.current).save();
    } catch (err) {
      console.error("PDF Export Error:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8eed8", color: "#c46a24", display: "flex", alignItems: "center", justifyContent: "center" }}>
        🪔 Loading Samagri List...
      </div>
    );
  }

  if (!list) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8eed8", color: "#472d22", padding: "4rem 1rem", textAlign: "center" }}>
        <h2>⚠️ Samagri List Not Found</h2>
        <button onClick={() => navigate(-1)} style={{ marginTop: "1rem", padding: "0.6rem 1.2rem", background: "#c46a24", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 700 }}>
          ← Go Back
        </button>
      </div>
    );
  }

  const headers = list.headers || [];
  const isSingleHeader = headers.length <= 1;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%)", color: "#472d22", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "2rem auto 5rem auto", width: "92%", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <button
            onClick={() => navigate(-1)}
            style={{ background: "transparent", border: "1px solid rgba(212,175,55,0.4)", color: "#c46a24", padding: "0.5rem 1.2rem", borderRadius: "20px", cursor: "pointer", fontWeight: 600 }}
          >
            ← Back to All Lists
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            style={{
              padding: "0.75rem 1.8rem",
              background: "linear-gradient(135deg, #c46a24 0%, #c46a24 100%)",
              border: "none",
              color: "#f8eed8",
              fontWeight: 800,
              fontFamily: "Cormorant Garamond, Georgia, serif",
              borderRadius: "25px",
              cursor: downloading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 15px rgba(251, 191, 36, 0.4)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {downloading ? "⏳ Preparing PDF..." : "📥 Download as A4 PDF"}
          </button>
        </div>

        {/* PRINTABLE / EXPORTABLE PDF CONTAINER */}
        <div
          ref={pdfRef}
          style={{
            background: "#ffffff",
            color: "#1f2937",
            padding: "24px",
            borderRadius: "8px",
            boxShadow: "0 10px 30px rgba(71, 45, 34, 0.42)",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {/* 1. BRANDING HEADER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "2px solid #b45309",
              paddingBottom: "10px",
              marginBottom: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "28px" }}>🕉️</span>
              <div>
                <h2 style={{ margin: 0, fontFamily: "Cormorant Garamond, Georgia, serif", color: "#78350f", fontSize: "20px", fontWeight: "800" }}>
                  DIVINE POOJA RITUALS
                </h2>
                <div style={{ fontSize: "11px", color: "#6b7280" }}>
                  Authentic Vedic Ceremonies & Complete Puja Samagri
                </div>
              </div>
            </div>

            <div style={{ textAlign: "right", fontSize: "11px", color: "#4b5563" }}>
              <div>🌐 <strong>www.divinepooja.com</strong></div>
              <div>📞 Support: +91 98765 43210</div>
              <div>📅 Date: {new Date().toLocaleDateString("en-IN")}</div>
            </div>
          </div>

          {/* 2. TITLE & HIGHLIGHTED DESCRIPTION */}
          <div
            style={{
              background: "#f8eed8",
              border: "1px solid #c46a24",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "16px",
            }}
          >
            <h1
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                color: "#78350f",
                fontSize: "18px",
                margin: "0 0 4px 0",
                fontWeight: "800",
                textTransform: "uppercase",
              }}
            >
              {list.samagriListTitle}
            </h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#451a03", lineHeight: "1.4" }}>
              {list.samagriListDescription}
            </p>
          </div>

          {/* 3. ITEMS CONTENT LAYOUT */}
          {isSingleHeader ? (
            /* SINGLE HEADER -> 2-COLUMN TABLE */
            <div>
              {headers.map((h, hIdx) => {
                const items = h.samagriItems || [];
                const mid = Math.ceil(items.length / 2);
                const col1 = items.slice(0, mid);
                const col2 = items.slice(mid);

                return (
                  <div key={hIdx}>
                    {h.headerTitle && (
                      <div
                        style={{
                          background: "#78350f",
                          color: "#472d22",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          fontWeight: "700",
                          fontSize: "13px",
                          marginBottom: "8px",
                          letterSpacing: "0.5px",
                        }}
                      >
                        ❖ {h.headerTitle.toUpperCase()}
                      </div>
                    )}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                        <thead>
                          <tr style={{ background: "#f3f4f6", borderBottom: "1px solid #7c5e4e" }}>
                            <th style={{ textAlign: "left", padding: "5px" }}>Samagri Item</th>
                            <th style={{ textAlign: "right", padding: "5px" }}>Quantity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {col1.map((it, i) => (
                            <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e" }}>
                              <td style={{ padding: "5px", color: "#111827" }}>
                                {i + 1}. {it.itemName || "Item"}
                              </td>
                              <td style={{ padding: "5px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                                {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                        <thead>
                          <tr style={{ background: "#f3f4f6", borderBottom: "1px solid #7c5e4e" }}>
                            <th style={{ textAlign: "left", padding: "5px" }}>Samagri Item</th>
                            <th style={{ textAlign: "right", padding: "5px" }}>Quantity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {col2.map((it, i) => (
                            <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e" }}>
                              <td style={{ padding: "5px", color: "#111827" }}>
                                {mid + i + 1}. {it.itemName || "Item"}
                              </td>
                              <td style={{ padding: "5px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                                {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* MULTIPLE HEADERS -> SIDE-BY-SIDE (2 COLUMNS) */
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "start" }}>
              {headers.map((h, hIdx) => (
                <div
                  key={hIdx}
                  style={{
                    border: "1px solid #7c5e4e",
                    borderRadius: "6px",
                    overflow: "hidden",
                    background: "#fafafa",
                  }}
                >
                  <div
                    style={{
                      background: "#78350f",
                      color: "#472d22",
                      padding: "6px 10px",
                      fontWeight: "700",
                      fontSize: "12px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    ❖ {h.headerTitle.toUpperCase()}
                  </div>

                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                    <tbody>
                      {(h.samagriItems || []).map((it, i) => (
                        <tr key={i} style={{ borderBottom: "1px dotted #7c5e4e", background: i % 2 === 0 ? "#fff" : "#f9fafb" }}>
                          <td style={{ padding: "5px 8px", color: "#111827" }}>
                            {i + 1}. {it.itemName || "Item"}
                          </td>
                          <td style={{ padding: "5px 8px", textAlign: "right", fontWeight: "600", color: "#065f46" }}>
                            {it.itemQuantity} {it.itemQtType?.quantityShortForm || it.itemQtType?.typeName || ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          {/* 4. FOOTER NOTE */}
          <div
            style={{
              marginTop: "20px",
              paddingTop: "8px",
              borderTop: "1px dashed #7c5e4e",
              textAlign: "center",
              fontSize: "10px",
              color: "#6b7280",
            }}
          >
            ✦ Please ensure all ingredients are clean and freshly prepared before ritual commencement. May the divine energies bring peace and prosperity. ✦
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default {
  AddSamagriList,
  SamagriLists,
  SingleSamagriList,
};