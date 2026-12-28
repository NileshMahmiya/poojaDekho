import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>🕉️ Divine</text></svg>";

const DEFAULT_LOCATION = {
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  latitude: 19.0760,
  longitude: 72.8777,
  label: "Mumbai, Maharashtra, India",
};

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

const renderTimeRange = (item) => {
  if (!item) return null;
  const start = item.startTime || item.start || "";
  const end = item.endTime || item.end || "";
  if (!start && !end) return null;

  return (
    <span style={{ fontSize: "0.8rem", color: "#f8eed8", opacity: 0.95, display: "block" }}>
      {start && end ? `${start} - ${end}` : start || end}
    </span>
  );
};

const Home = () => {
  const navigate = useNavigate();

  // Carousel State
  const [poojaList, setPoojaList] = useState([]);
  const [loadingPoojas, setLoadingPoojas] = useState(true);

  // Panchang Controls & Data State
  const [panchangDate, setPanchangDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedLocation, setSelectedLocation] = useState(DEFAULT_LOCATION);
  const [cityInput, setCityInput] = useState(DEFAULT_LOCATION.label);

  const [panchangData, setPanchangData] = useState(null);
  const [loadingPanchang, setLoadingPanchang] = useState(true);
  const [isUpdatingPanchang, setIsUpdatingPanchang] = useState(false);
  const [panchangError, setPanchangError] = useState("");

  // Daily Mantra State
  const [dailyMantra, setDailyMantra] = useState(null);
  const [loadingMantra, setLoadingMantra] = useState(true);

  // Ref to track if data was loaded once
  const hasLoadedPanchangRef = useRef(false);

  // City Autocomplete States
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [isSearchingCity, setIsSearchingCity] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const citySearchContainerRef = useRef(null);

  // 1. Fetch Carousel Poojas
  useEffect(() => {
    const fetchPoojas = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/pooja-details/get-all-poojas`);
        const fetchedData = response.data.poojas || response.data.data || [];
        setPoojaList(fetchedData);
      } catch (err) {
        console.error("Failed to fetch poojas:", err);
      } finally {
        setLoadingPoojas(false);
      }
    };
    fetchPoojas();
  }, []);

  // 2. Fetch Random Daily Mantra (Supports direct property mapping)
useEffect(() => {



  const fetchDailyMantra = async () => {
    try {
      setLoadingMantra(true);

      const response = await axios.get(
        `${API_BASE_URL}/daily-mantra/random-mantra`
      );

      console.log("Random mantra API response:", response.data);

      const mantraData = response.data?.mantra;

      if (mantraData?.mantra) {
        setDailyMantra(mantraData.mantra);
      } else {
        setDailyMantra(null);
      }
    } catch (err) {
      console.error(
        "Failed to fetch random daily mantra:",
        err.response?.data || err.message
      );

      setDailyMantra(null);
    } finally {
      setLoadingMantra(false);
    }
  };

  fetchDailyMantra();
}, []);

  // 3. Fetch Panchang Data
  useEffect(() => {
    let isSubscribed = true;

    const fetchPanchang = async () => {
      if (!hasLoadedPanchangRef.current) {
        setLoadingPanchang(true);
      } else {
        setIsUpdatingPanchang(true);
      }
      setPanchangError("");

      try {
        const response = await axios.get(`${API_BASE_URL}/panchang/get-panchang`, {
          params: {
            date: panchangDate,
            city: selectedLocation.city || DEFAULT_LOCATION.city,
            state: selectedLocation.state || DEFAULT_LOCATION.state,
            country: selectedLocation.country || DEFAULT_LOCATION.country,
            latitude: selectedLocation.latitude ?? DEFAULT_LOCATION.latitude,
            longitude: selectedLocation.longitude ?? DEFAULT_LOCATION.longitude,
          },
        });

        if (isSubscribed) {
          if (response.data && response.data.success) {
            setPanchangData(response.data.panchang || {});
            hasLoadedPanchangRef.current = true;
            setPanchangError("");
          } else {
            setPanchangError("Unable to update Panchang for this location.");
          }
        }
      } catch (err) {
        console.error("Panchang API error:", err);
        if (isSubscribed) {
          setPanchangError(
            err.response?.data?.message || "Failed to update Panchang. Previous data kept."
          );
        }
      } finally {
        if (isSubscribed) {
          setLoadingPanchang(false);
          setIsUpdatingPanchang(false);
        }
      }
    };

    fetchPanchang();

    return () => {
      isSubscribed = false;
    };
  }, [
    panchangDate,
    selectedLocation.city,
    selectedLocation.state,
    selectedLocation.country,
    selectedLocation.latitude,
    selectedLocation.longitude,
  ]);

  // 4. Debounced City Autocomplete Search
  useEffect(() => {
    const query = cityInput ? cityInput.trim() : "";

    if (!query || query.length < 2 || query === selectedLocation.label) {
      setCitySuggestions([]);
      setShowDropdown(false);
      return;
    }

    const debounceTimer = setTimeout(async () => {
      setIsSearchingCity(true);
      try {
        const response = await axios.get(`${API_BASE_URL}/search/search`, {
          params: { query },
        });

        if (response.data && response.data.success) {
          const apiData = response.data.data;
          const rawItems =
            apiData.results || apiData.features || (Array.isArray(apiData) ? apiData : []);

          const formattedList = rawItems.map((item, index) => {
            const props = item.properties || item;
            const city = props.city || props.name || props.address_line1 || "";
            const state = props.state || "";
            const country = props.country || "";

            const parts = [city, state, country].filter(Boolean);
            const label = parts.length > 0 ? parts.join(", ") : props.formatted;

            return {
              id: props.place_id || index,
              label: label || "Unknown Location",
              city: city || props.name || "Unknown",
              state: state || "",
              country: country || "",
              latitude: props.lat ?? props.latitude ?? null,
              longitude: props.lon ?? props.longitude ?? null,
            };
          });

          setCitySuggestions(formattedList);
          setShowDropdown(formattedList.length > 0);
        }
      } catch (err) {
        console.error("City search error:", err);
        setCitySuggestions([]);
        setShowDropdown(false);
      } finally {
        setIsSearchingCity(false);
      }
    }, 400);

    return () => clearTimeout(debounceTimer);
  }, [cityInput, selectedLocation.label]);

  // Close Autocomplete Dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        citySearchContainerRef.current &&
        !citySearchContainerRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectCity = (cityObj) => {
    setCityInput(cityObj.label);
    setSelectedLocation({
      city: cityObj.city || "Mumbai",
      state: cityObj.state || "Maharashtra",
      country: cityObj.country || "India",
      latitude: cityObj.latitude ?? DEFAULT_LOCATION.latitude,
      longitude: cityObj.longitude ?? DEFAULT_LOCATION.longitude,
      label: cityObj.label || `${cityObj.city}, ${cityObj.state}, ${cityObj.country}`,
    });
    setShowDropdown(false);
    setCitySuggestions([]);
  };

  const handleViewFullPanchang = () => {
    navigate("/full-panchang", {
      state: {
        date: panchangDate,
        location: selectedLocation,
      },
    });
  };

  const limitedPoojaList = poojaList.slice(0, 8);
  const formattedDisplayDate = new Date(`${panchangDate}T00:00:00`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", year: "numeric" }
  );

  return (
    <>
      <style>{`
        :root {
          --primary-maroon: #f8eed8;
          --secondary-maroon: #f8eed8;
          --deep-dark: #fffdf7;
          --saffron-orange: #c46a24;
          --saffron-gold: #c46a24;
          --gold-bright: #c46a24;
          --gold-light: #f8eed8;
          --gold-border: #b58a3b;
          --card-bg: #fffdf7;
          --text-gold: #5a3e31;
          --text-light: #472d22;
        }

        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(75%) sepia(80%) saturate(400%) hue-rotate(5deg);
          cursor: pointer;
        }

        .panchang-grid-compact {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin-top: 1.2rem;
          position: relative;
        }

        .panchang-card-compact {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 10px;
          padding: 0.9rem 1rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .panchang-card-compact:hover {
          border-color: var(--gold-bright);
        }

        .panchang-compact-header {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.2);
          padding-bottom: 0.3rem;
          margin-bottom: 0.2rem;
        }

        .panchang-compact-title {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 0.95rem;
          font-weight: 700;
          margin: 0;
        }

        .btn-view-full-panchang {
          padding: 0.75rem 2rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, var(--saffron-orange) 100%);
          border: 1px solid var(--gold-bright);
          color: #f8eed8;
          font-family: Cormorant Garamond, Georgia, serif;
          font-weight: 800;
          font-size: 0.95rem;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-view-full-panchang:hover {
          background: linear-gradient(135deg, var(--gold-bright) 0%, var(--saffron-gold) 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(251, 191, 36, 0.5);
        }
      `}</style>

      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-header">
          <h1>Book Sacred Ceremonies Online</h1>
          <p>
            Experience authentic Vedic rituals performed by certified Gurujis at your doorstep or online.
          </p>
        </div>

        <div className="carousel-container">
          <div className="carousel-track">
            {loadingPoojas ? (
              <div style={{ color: "var(--gold-bright)", padding: "1rem" }}>
                ⏳ Loading sacred rituals...
              </div>
            ) : limitedPoojaList.length > 0 ? (
              [...limitedPoojaList, ...limitedPoojaList].map((item, index) => {
                const displayPrice =
                  item.discountedPrice ||
                  item.price ||
                  (item.packages && item.packages[0]?.price) ||
                  null;

                return (
                  <div
                    className="pooja-card"
                    key={index}
                    onClick={() => navigate(`/pooja/${item._id || item.id}`)}
                    style={{ cursor: "pointer", position: "relative" }}
                  >
                    <div
                      className="pooja-thumb"
                      style={{
                        overflow: "hidden",
                        borderRadius: "10px",
                        background: "#fffdf7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                      }}
                    >
                      <img
                        src={getMediaUrl(item.poojaThumbnail) || FALLBACK_IMAGE}
                        alt={item.title}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = FALLBACK_IMAGE;
                        }}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          padding: "4px",
                        }}
                      />
                    </div>

                    <div className="pooja-info" style={{ textAlign: "center" }}>
                      <div className="pooja-category">
                        {item.poojaCategory?.categoryName || "Sacred Ritual"}
                      </div>
                      <div className="pooja-title">{item.title}</div>

                      {displayPrice && (
                        <div
                          style={{
                            marginTop: "0.4rem",
                            fontSize: "1.05rem",
                            fontWeight: "700",
                            color: "#2f6b48",
                            textAlign: "center",
                          }}
                        >
                          ₹{displayPrice.toLocaleString("en-IN")}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ color: "var(--text-gold)", padding: "1rem" }}>
                Explore our wide collection of Vedic rituals below
              </div>
            )}
          </div>
        </div>
      </section>

      {/* QUICK ACTION BANNER */}
      <section className="action-banner">
        <div
          className="action-banner-container"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1.2rem",
            flexWrap: "wrap",
          }}
        >
          <Link to="/view-pooja" className="btn-solid">
            🪔 Book Pooja Online
          </Link>
          <Link to="/contact-us" className="btn-outline">
            📞 Consult PanditJi
          </Link>
        </div>
      </section>

      {/* TODAY'S PANCHANG SECTION */}
      <section className="panchang-section" style={{ padding: "2.5rem 1.5rem" }}>
        <div className="section-title" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "2rem", margin: 0 }}>
            Today's Panchang
          </h2>
          <div style={{ color: "var(--text-gold)", fontSize: "0.95rem", fontWeight: "600", marginTop: "0.2rem" }}>
            {formattedDisplayDate}
          </div>
          <div style={{ color: "var(--gold-bright)", fontSize: "0.88rem", marginTop: "0.1rem" }}>
            📍 {selectedLocation.city && selectedLocation.state ? `${selectedLocation.city}, ${selectedLocation.state}` : selectedLocation.label}
          </div>
          <div className="divider" style={{ margin: "0.6rem 0 1.2rem 0" }}>
            <span className="divider-flower">❀</span>
          </div>
        </div>

        <div className="panchang-card" style={{ maxWidth: "1050px", margin: "0 auto", overflow: "visible" }}>
          {/* Controls Bar */}
          <div
            className="panchang-controls"
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              background: "#fffdf7",
              padding: "0.8rem",
              borderRadius: "10px",
              border: "1px solid var(--gold-border)",
            }}
          >
            {/* Date Input */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <label htmlFor="panchang-date" style={{ color: "var(--gold-bright)", fontWeight: "600", fontSize: "0.85rem" }}>
                Date:
              </label>
              <input
                type="date"
                id="panchang-date"
                value={panchangDate}
                onChange={(e) => setPanchangDate(e.target.value)}
                onClick={(e) => e.target.showPicker && e.target.showPicker()}
                onKeyDown={(e) => e.preventDefault()}
                style={{
                  padding: "0.45rem 0.7rem",
                  borderRadius: "6px",
                  background: "#fffdf7",
                  border: "1px solid var(--gold-border)",
                  color: "#472d22",
                  outline: "none",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                }}
              />
            </div>

            {/* City Search Autocomplete */}
            <div
              ref={citySearchContainerRef}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                position: "relative",
                minWidth: "260px",
              }}
            >
              <label htmlFor="panchang-city-input" style={{ color: "var(--gold-bright)", fontWeight: "600", fontSize: "0.85rem", whiteSpace: "nowrap" }}>
                City Search:
              </label>

              <div style={{ position: "relative", flex: 1 }}>
                <input
                  type="text"
                  id="panchang-city-input"
                  placeholder="Search city..."
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  onFocus={() => {
                    if (citySuggestions.length > 0) setShowDropdown(true);
                  }}
                  style={{
                    width: "100%",
                    padding: "0.45rem 1.8rem 0.45rem 0.7rem",
                    borderRadius: "6px",
                    background: "#fffdf7",
                    border: "1px solid var(--gold-border)",
                    color: "var(--text-light)",
                    fontSize: "0.85rem",
                    outline: "none",
                  }}
                />

                {isSearchingCity && (
                  <span
                    style={{
                      position: "absolute",
                      right: "8px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "0.75rem",
                      color: "var(--gold-bright)",
                    }}
                  >
                    ⌛
                  </span>
                )}

                {/* Autocomplete Dropdown Overlay */}
                {showDropdown && citySuggestions.length > 0 && (
                  <ul
                    style={{
                      position: "absolute",
                      top: "calc(100% + 4px)",
                      left: 0,
                      right: 0,
                      zIndex: 9999,
                      background: "#fffdf7",
                      border: "1px solid var(--gold-border)",
                      borderRadius: "6px",
                      maxHeight: "200px",
                      overflowY: "auto",
                      boxShadow: "0 8px 25px rgba(71, 45, 34, 0.42)",
                      listStyle: "none",
                      padding: "4px 0",
                      margin: 0,
                    }}
                  >
                    {citySuggestions.map((item) => (
                      <li
                        key={item.id}
                        onClick={() => handleSelectCity(item)}
                        style={{
                          padding: "0.55rem 0.8rem",
                          cursor: "pointer",
                          fontSize: "0.82rem",
                          color: "var(--text-gold)",
                          borderBottom: "1px solid rgba(212, 175, 55, 0.15)",
                          textAlign: "left",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#f8eed8")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        📍 {item.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Subtle updating indicator */}
          {isUpdatingPanchang && (
            <div
              style={{
                textAlign: "center",
                padding: "0.4rem",
                marginTop: "0.8rem",
                color: "var(--gold-bright)",
                fontSize: "0.85rem",
                background: "rgba(251, 191, 36, 0.1)",
                borderRadius: "6px",
                border: "1px dashed var(--gold-border)",
              }}
            >
              ⏳ Updating Panchang...
            </div>
          )}

          {/* Error Message */}
          {panchangError && (
            <div
              style={{
                textAlign: "center",
                padding: "0.5rem",
                marginTop: "0.8rem",
                color: "#9b2c2c",
                fontSize: "0.85rem",
                background: "rgba(239, 68, 68, 0.1)",
                borderRadius: "6px",
                border: "1px solid #9b2c2c",
              }}
            >
              ⚠️ {panchangError}
            </div>
          )}

          {/* Initial Loading Screen */}
          {loadingPanchang && !panchangData ? (
            <div style={{ textAlign: "center", padding: "2.5rem 1rem", color: "var(--gold-bright)", fontSize: "1rem" }}>
              🪔 Calculating Panchang...
            </div>
          ) : panchangData ? (
            <>
              <div className="panchang-grid-compact">
                {/* 1. TITHI */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>🌙</span>
                    <h3 className="panchang-compact-title">Tithi</h3>
                  </div>
                  {Array.isArray(panchangData.tithi) && panchangData.tithi.length > 0 ? (
                    panchangData.tithi.map((item, idx) => (
                      <div key={idx} style={{ marginBottom: "0.3rem" }}>
                        <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "var(--text-light)" }}>
                          {item.name || "N/A"}
                        </div>
                        {renderTimeRange(item)}
                      </div>
                    ))
                  ) : (
                    <div style={{ color: "var(--text-gold)", fontSize: "0.82rem" }}>N/A</div>
                  )}
                </div>

                {/* 2. NAKSHATRA */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>✨</span>
                    <h3 className="panchang-compact-title">Nakshatra</h3>
                  </div>
                  {Array.isArray(panchangData.nakshatra) && panchangData.nakshatra.length > 0 ? (
                    panchangData.nakshatra.map((item, idx) => (
                      <div key={idx} style={{ marginBottom: "0.3rem" }}>
                        <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "var(--text-light)" }}>
                          {item.name || "N/A"}
                        </div>
                        {renderTimeRange(item)}
                      </div>
                    ))
                  ) : (
                    <div style={{ color: "var(--text-gold)", fontSize: "0.82rem" }}>N/A</div>
                  )}
                </div>

                {/* 3. YOGA */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>🧘</span>
                    <h3 className="panchang-compact-title">Yoga</h3>
                  </div>
                  {Array.isArray(panchangData.yoga) && panchangData.yoga.length > 0 ? (
                    panchangData.yoga.map((item, idx) => (
                      <div key={idx} style={{ marginBottom: "0.3rem" }}>
                        <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "var(--text-light)" }}>
                          {item.name || "N/A"}
                        </div>
                        {renderTimeRange(item)}
                      </div>
                    ))
                  ) : (
                    <div style={{ color: "var(--text-gold)", fontSize: "0.82rem" }}>N/A</div>
                  )}
                </div>

                {/* 4. KARANA */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>☸️</span>
                    <h3 className="panchang-compact-title">Karana</h3>
                  </div>
                  {Array.isArray(panchangData.karana) && panchangData.karana.length > 0 ? (
                    panchangData.karana.map((item, idx) => (
                      <div key={idx} style={{ marginBottom: "0.3rem" }}>
                        <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "var(--text-light)" }}>
                          {item.name || "N/A"}
                        </div>
                        {renderTimeRange(item)}
                      </div>
                    ))
                  ) : (
                    <div style={{ color: "var(--text-gold)", fontSize: "0.82rem" }}>N/A</div>
                  )}
                </div>

                {/* 5. SUNRISE / SUNSET */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>☀️</span>
                    <h3 className="panchang-compact-title">Sunrise / Sunset</h3>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-gold)" }}>Sunrise: </span>
                    <strong style={{ fontSize: "0.85rem", color: "#f8eed8" }}>{panchangData.sunrise || "N/A"}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-gold)" }}>Sunset: </span>
                    <strong style={{ fontSize: "0.85rem", color: "#f8eed8" }}>{panchangData.sunset || "N/A"}</strong>
                  </div>
                </div>

                {/* 6. MOONRISE / MOONSET */}
                <div className="panchang-card-compact">
                  <div className="panchang-compact-header">
                    <span style={{ fontSize: "1.1rem" }}>🌕</span>
                    <h3 className="panchang-compact-title">Moonrise / Moonset</h3>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-gold)" }}>Moonrise: </span>
                    <strong style={{ fontSize: "0.85rem", color: "#f8eed8" }}>{panchangData.moonrise || "N/A"}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-gold)" }}>Moonset: </span>
                    <strong style={{ fontSize: "0.85rem", color: "#f8eed8" }}>{panchangData.moonset || "N/A"}</strong>
                  </div>
                </div>
              </div>

              {/* VIEW FULL PANCHANG BUTTON */}
              <div style={{ textAlign: "center", marginTop: "1.8rem" }}>
                <button className="btn-view-full-panchang" onClick={handleViewFullPanchang}>
                  🪔 View Full Detailed Panchang →
                </button>
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* GIFT A POOJA SECTION */}
      <section className="gift-section" id="gift">
        <div className="section-title">
          <h2>Gift A Pooja</h2>
          <div className="divider"><span className="divider-flower">❀</span></div>
          <p>Send divine blessings and divine energy to family & friends anywhere in the world</p>
        </div>

        <div className="gift-container">
          <div className="gift-reasons">
            <div className="reason-card">
              <div className="reason-icon">🎁</div>
              <div className="reason-text">
                <h4>Meaningful Spiritual Gift</h4>
                <p>Offer long-lasting spiritual peace and divine grace instead of temporary material gifts.</p>
              </div>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🌐</div>
              <div className="reason-text">
                <h4>Live Online Darshan</h4>
                <p>Your loved ones can join the sacred rituals live from anywhere in the world via HD streaming.</p>
              </div>
            </div>
            <div className="reason-card">
              <div className="reason-icon">📦</div>
              <div className="reason-text">
                <h4>Blessed Prasad Delivered</h4>
                <p>Consecrated Prasad, Yantra, and sacred threads are safely delivered directly to their doorstep.</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", background: "#fffdf7", padding: "2rem", borderRadius: "12px", border: "1px solid var(--gold-border)" }}>
            <span style={{ fontSize: "3.5rem" }}>✨🪔✨</span>
            <h3 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: "var(--gold-bright)", margin: "1rem 0" }}>Surprise Someone Special</h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>Book a ritual in their name for birthdays, anniversaries, or milestones.</p>
            <Link to="/gift-pooja" className="btn-outline">Gift Pooja Now</Link>
          </div>
        </div>
      </section>

      {/* VERIFIED PANDITJIS SECTION */}
      <section className="pandit-section" style={{ padding: "4rem 1.5rem" }}>
        <div className="section-title">
          <h2>Why Our Partnered Panditjis Are Trusted</h2>
          <div className="divider"><span className="divider-flower">❀</span></div>
          <p>Vedic purity, rigorous background checks, and decades of ritual mastery</p>
        </div>

        <div style={{ maxWidth: "1150px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.8rem" }}>
          <div style={{ background: "rgba(31, 2, 6, 0.85)", border: "1px solid var(--gold-border)", borderRadius: "16px", padding: "1.8rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.8rem", marginBottom: "0.8rem" }}>📜</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>Gurukul Certified</h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.88rem", lineHeight: "1.6" }}>Trained in Gurukuls across Varanasi, Haridwar, Kanchi, and Ujjain with formal degrees in Karmakanda & Jyotish Shastra.</p>
          </div>
          <div style={{ background: "rgba(31, 2, 6, 0.85)", border: "1px solid var(--gold-border)", borderRadius: "16px", padding: "1.8rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.8rem", marginBottom: "0.8rem" }}>⏳</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>15+ Years Avg. Experience</h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.88rem", lineHeight: "1.6" }}>Senior Acharyas who have conducted over 50,000+ Havan, Rudrabhishek, and Griha Pravesh ceremonies.</p>
          </div>
          <div style={{ background: "rgba(31, 2, 6, 0.85)", border: "1px solid var(--gold-border)", borderRadius: "16px", padding: "1.8rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.8rem", marginBottom: "0.8rem" }}>🪔</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>Vedic Vidhi Precision</h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.88rem", lineHeight: "1.6" }}>Every Mantra, Sankalp, and Havan offering follows strict Shastrik Vidhi with authentic pronunciation.</p>
          </div>
          <div style={{ background: "rgba(31, 2, 6, 0.85)", border: "1px solid var(--gold-border)", borderRadius: "16px", padding: "1.8rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.8rem", marginBottom: "0.8rem" }}>🛡️</div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>100% Verified & Punctual</h3>
            <p style={{ color: "var(--text-gold)", fontSize: "0.88rem", lineHeight: "1.6" }}>Background-verified, courteous, and dedicated to delivering a deeply spiritual experience.</p>
          </div>
        </div>
      </section>

      {/* DYNAMIC MANTRA OF THE DAY SECTION */}
      <section className="mantra-section">
        <div className="mantra-card">
          <span style={{ color: "var(--saffron-gold)", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase" }}>
            Mantra of the Day
          </span>

          {loadingMantra ? (
            <div style={{ color: "var(--gold-bright)", margin: "1rem 0", fontSize: "0.95rem" }}>
              ⌛ Loading divine mantra...
            </div>
          ) : dailyMantra ? (
            <>
              <div className="mantra-text" style={{ margin: "0.8rem 0" }}>
                "{typeof dailyMantra === "string" ? dailyMantra : dailyMantra.mantra || dailyMantra.shloka || dailyMantra.title}"
              </div>
              {(dailyMantra.meaning || dailyMantra.translation) && (
                <div className="mantra-meaning">
                  "{dailyMantra.meaning || dailyMantra.translation}"
                </div>
              )}
            </>
          ) : (
            <>
              <div className="mantra-text">
                "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥"
              </div>
              <div className="mantra-meaning">
                "May the Divine Light illuminate our intellect and lead us along the righteous path."
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;