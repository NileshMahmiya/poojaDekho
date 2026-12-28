import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const POOJA_API = "http://localhost:8000/api/v1/pooja-details";
const CATEGORY_API = "http://localhost:8000/api/v1/poojaCategory";
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='140' viewBox='0 0 100 140'><rect width='100%' height='100%' fill='%232b0006'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23fbbf24' font-size='14'>🕉️ No Image</text></svg>";

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

const ViewPooja = () => {
  const navigate = useNavigate();

  // Data States
  const [poojas, setPoojas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalPoojas: 0,
    totalPages: 1,
  });

  // UI & Search / Filter States
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // FETCH POOJAS
  const fetchPoojas = useCallback(async (page = 1, search = "", categoryId = "") => {
    setLoading(true);
    setErrorMessage("");
    try {
      let url = `${POOJA_API}/get-all-poojas?page=${page}&limit=10`;
      if (search) url += `&search=${encodeURIComponent(search)}`;
      if (categoryId) url += `&category=${encodeURIComponent(categoryId)}`;

      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        setPoojas(data.poojas || []);
        if (data.pagination) {
          setPagination({
            currentPage: data.pagination.currentPage || page,
            limit: data.pagination.limit || 10,
            totalPoojas: data.pagination.totalPoojas || 0,
            totalPages: data.pagination.totalPages || 1,
          });
        }
      } else {
        if (res.status === 404) {
          setPoojas([]);
          setPagination({ currentPage: page, limit: 10, totalPoojas: 0, totalPages: 1 });
        } else {
          setErrorMessage(data.message || "Failed to fetch poojas.");
        }
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // FETCH CATEGORIES
  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${CATEGORY_API}/getAll-pooja-category`);
      const data = await res.json();
      if (res.ok) {
        const catList = Array.isArray(data)
          ? data
          : data.categories || data.data || [];
        setCategories(catList);
      }
    } catch (err) {
      console.log("Error loading categories filter", err);
    }
  }, []);

  useEffect(() => {
    fetchPoojas(1, searchQuery, selectedCategory);
    fetchCategories();
  }, [fetchPoojas, fetchCategories]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPoojas(1, searchQuery, selectedCategory);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, fetchPoojas]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && newPage !== pagination.currentPage) {
      setPagination((prev) => ({ ...prev, currentPage: newPage }));
      fetchPoojas(newPage, searchQuery, selectedCategory);
    }
  };

  return (
    <div style={{ background: "var(--main-bg)", minHeight: "100vh", color: "var(--text-light)" }}>
      <Navbar />

      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "2rem 1rem" }}>
        {/* Banner Section */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "2.4rem", marginBottom: "0.4rem" }}>
            🪔 Sacred Pooja Offerings
          </h1>
          <p style={{ color: "var(--text-gold)", fontSize: "1rem" }}>
            Book authentic Vedic rituals performed by verified Panditjis for peace, prosperity, and health.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          style={{
            display: "flex",
            gap: "0.6rem",
            overflowX: "auto",
            paddingBottom: "0.8rem",
            marginBottom: "1.5rem",
          }}
        >
          <button
            onClick={() => setSelectedCategory("")}
            style={{
              padding: "0.5rem 1.2rem",
              borderRadius: "20px",
              border: "1px solid var(--gold-border)",
              background: selectedCategory === "" ? "var(--saffron-gold)" : "rgba(20, 0, 4, 0.7)",
              color: selectedCategory === "" ? "#2b0006" : "var(--gold-bright)",
              fontWeight: selectedCategory === "" ? "700" : "500",
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontSize: "0.88rem",
            }}
          >
            All Ceremonies
          </button>

          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat._id)}
              style={{
                padding: "0.5rem 1.2rem",
                borderRadius: "20px",
                border: "1px solid var(--gold-border)",
                background: selectedCategory === cat._id ? "var(--saffron-gold)" : "rgba(20, 0, 4, 0.7)",
                color: selectedCategory === cat._id ? "#2b0006" : "var(--gold-bright)",
                fontWeight: selectedCategory === cat._id ? "700" : "500",
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontSize: "0.88rem",
              }}
            >
              {cat.categoryName}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.8rem",
            background: "var(--card-bg)",
            padding: "1rem",
            borderRadius: "12px",
            border: "1px solid var(--gold-border)",
          }}
        >
          <div className="search-box" style={{ flex: 1, minWidth: "240px", maxWidth: "450px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search pooja by title or price..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Showing {poojas.length} of {pagination.totalPoojas} pooja(s)
            </span>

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
                onClick={() => setViewMode("grid")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "grid" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "grid" ? "#2b0006" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                ☷ Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                style={{
                  padding: "0.4rem 0.9rem",
                  background: viewMode === "list" ? "var(--saffron-gold)" : "transparent",
                  color: viewMode === "list" ? "#2b0006" : "var(--text-gold)",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                ☰ List
              </button>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div style={{ background: "rgba(220, 38, 38, 0.2)", border: "1px solid var(--danger-red)", color: "#fca5a5", padding: "0.8rem", borderRadius: "8px", marginBottom: "1.5rem" }}>
            ⚠️ {errorMessage}
          </div>
        )}

        {/* Content Area */}
        {loading && poojas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--gold-bright)" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⌛</div>
            Loading sacred offerings...
          </div>
        ) : poojas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem", background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--gold-border)" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.8rem" }}>🪔</div>
            <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.3rem" }}>
              No Poojas Found
            </h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginTop: "0.3rem" }}>
              Try adjusting your search query or category filter.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          /* GRID VIEW */
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.8rem" }}>
            {poojas.map((pooja) => {
              const thumbUrl = getMediaUrl(pooja.poojaThumbnail);

              return (
                <div
                  key={pooja._id}
                  onClick={() => navigate(`/pooja/${pooja._id}`)}
                  style={{
                    background: "var(--card-bg)",
                    border: "1.5px solid var(--gold-border)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.45)",
                    transition: "transform 0.25s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ height: "200px", background: "#1a0004", overflow: "hidden", position: "relative" }}>
                    <img
                      src={thumbUrl || FALLBACK_IMAGE}
                      alt={pooja.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        bottom: "10px",
                        right: "10px",
                        background: "rgba(0, 0, 0, 0.85)",
                        border: "1px solid var(--gold-border)",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "8px",
                        fontWeight: "700",
                        color: "#4ade80",
                        fontSize: "0.95rem",
                      }}
                    >
                      ₹{pooja.price}
                    </div>

                    {pooja.poojaCategory && (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          background: "rgba(20, 0, 4, 0.85)",
                          color: "var(--gold-bright)",
                          border: "1px solid var(--gold-border)",
                          padding: "0.2rem 0.6rem",
                          borderRadius: "6px",
                          fontSize: "0.75rem",
                          fontWeight: "600",
                        }}
                      >
                        {pooja.poojaCategory.categoryName}
                      </div>
                    )}
                  </div>

                  <div style={{ padding: "1.2rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 style={{ fontFamily: "Cinzel, serif", color: "var(--gold-bright)", fontSize: "1.15rem", marginBottom: "0.5rem" }}>
                        {pooja.title}
                      </h3>
                      <p
                        style={{
                          color: "var(--text-gold)",
                          fontSize: "0.85rem",
                          lineHeight: "1.4",
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          marginBottom: "1rem",
                        }}
                      >
                        {pooja.poojaDescription}
                      </p>
                    </div>

                    <div style={{ borderTop: "1px dashed rgba(212, 175, 55, 0.3)", paddingTop: "0.8rem", textAlign: "right" }}>
                      <span style={{ color: "var(--saffron-gold)", fontWeight: "600", fontSize: "0.85rem" }}>
                        View Details & Rituals →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="table-responsive" style={{ background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--gold-border)" }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: "60px", textAlign: "center" }}>S.No</th>
                  <th style={{ width: "80px" }}>Thumbnail</th>
                  <th>Pooja Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Description</th>
                  <th style={{ width: "140px", textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {poojas.map((pooja, idx) => {
                  const serialNo = (pagination.currentPage - 1) * pagination.limit + idx + 1;
                  const thumbUrl = getMediaUrl(pooja.poojaThumbnail);

                  return (
                    <tr key={pooja._id} style={{ cursor: "pointer" }} onClick={() => navigate(`/pooja/${pooja._id}`)}>
                      <td style={{ textAlign: "center", fontWeight: "600", color: "var(--gold-bright)" }}>
                        {serialNo}
                      </td>
                      <td>
                        <div style={{ width: "50px", height: "50px", background: "#1a0004", borderRadius: "6px", border: "1px solid var(--gold-border)", overflow: "hidden" }}>
                          <img
                            src={thumbUrl || FALLBACK_IMAGE}
                            alt={pooja.title}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_IMAGE;
                            }}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        </div>
                      </td>
                      <td style={{ fontWeight: 600, color: "var(--gold-bright)" }}>{pooja.title}</td>
                      <td>
                        <span style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--gold-bright)", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" }}>
                          {pooja.poojaCategory?.categoryName || "N/A"}
                        </span>
                      </td>
                      <td style={{ color: "#4ade80", fontWeight: "700" }}>₹{pooja.price}</td>
                      <td style={{ maxWidth: "320px", whiteSpace: "normal" }}>{pooja.poojaDescription}</td>
                      <td style={{ textAlign: "center" }}>
                        <button className="btn-action" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}>
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "2rem" }}>
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid var(--gold-border)", background: "rgba(20, 0, 4, 0.8)", color: "var(--gold-bright)", cursor: "pointer" }}
            >
              Previous
            </button>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                style={{
                  padding: "0.5rem 0.9rem",
                  borderRadius: "6px",
                  border: "1px solid var(--gold-border)",
                  background: p === pagination.currentPage ? "var(--gold-bright)" : "rgba(20, 0, 4, 0.8)",
                  color: p === pagination.currentPage ? "#2b0006" : "var(--text-gold)",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid var(--gold-border)", background: "rgba(20, 0, 4, 0.8)", color: "var(--gold-bright)", cursor: "pointer" }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewPooja;