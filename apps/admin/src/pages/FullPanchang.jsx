import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const DEFAULT_LOCATION = {
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  latitude: 19.076,
  longitude: 72.8777,
  label: "Mumbai, Maharashtra, India",
};

const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const renderTimeRange = (item) => {
  if (!item) return "N/A";
  const start = item.startTime || item.start || "";
  const end = item.endTime || item.end || "";
  if (!start && !end) return "N/A";
  if (start && end) return `${start} - ${end}`;
  return start || end;
};

// Safe helper to handle strings or objects returned by backend
const formatComplexValue = (val) => {
  if (!val) return "N/A";
  if (typeof val === "string" || typeof val === "number") return val;
  if (typeof val === "object") {
    if (val.name) return val.name;
    if (val.vikram) return `Vikram ${val.vikram}${val.shaka ? ` / Shaka ${val.shaka}` : ''}`;
    return JSON.stringify(val);
  }
  return "N/A";
};

const FullPanchang = () => {
  const locationState = useLocation();

  // READ PASSED STATE FROM HOME PAGE (or fallback to defaults)
  const passedLocation = locationState.state?.location || DEFAULT_LOCATION;
  const passedDate = locationState.state?.date || getTodayDate();

  const [panchangDate, setPanchangDate] = useState(passedDate);
  const [selectedLocation, setSelectedLocation] = useState(passedLocation);
  const [cityInput, setCityInput] = useState(passedLocation.label || DEFAULT_LOCATION.label);

  const [panchangData, setPanchangData] = useState(null);
  const [panchangError, setPanchangError] = useState("");

  const [citySuggestions, setCitySuggestions] = useState([]);
  const [isSearchingCity, setIsSearchingCity] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const citySearchContainerRef = useRef(null);

  const formattedDisplayDate = (() => {
    try {
      if (!panchangDate) return getTodayDate();
      const [year, month, day] = panchangDate.split("-");
      const d = new Date(Number(year), Number(month) - 1, Number(day));
      return d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return panchangDate;
    }
  })();

  const locationDisplay =
    selectedLocation?.city && selectedLocation?.state
      ? `${selectedLocation.city}, ${selectedLocation.state}`
      : selectedLocation?.label || "Mumbai, Maharashtra";

  // 1. FETCH PANCHANG API
  useEffect(() => {
    let isMounted = true;

    const fetchPanchang = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/panchang/get-panchang`,
          {
            params: {
              date: panchangDate,
              city: selectedLocation?.city || DEFAULT_LOCATION.city,
              state: selectedLocation?.state || DEFAULT_LOCATION.state,
              country: selectedLocation?.country || DEFAULT_LOCATION.country,
              latitude: selectedLocation?.latitude ?? DEFAULT_LOCATION.latitude,
              longitude: selectedLocation?.longitude ?? DEFAULT_LOCATION.longitude,
            },
          }
        );

        if (isMounted) {
          if (response.data?.success) {
            setPanchangData(response.data.panchang || {});
            setPanchangError("");
          } else {
            setPanchangError("Unable to load Panchang data.");
          }
        }
      } catch (error) {
        if (isMounted) {
          console.error("Panchang API error:", error);
          setPanchangError("Failed to fetch Panchang data.");
        }
      }
    };

    fetchPanchang();

    return () => {
      isMounted = false;
    };
  }, [
    panchangDate,
    selectedLocation?.city,
    selectedLocation?.state,
    selectedLocation?.country,
    selectedLocation?.latitude,
    selectedLocation?.longitude,
  ]);

  // 2. CITY AUTOCOMPLETE SEARCH
  useEffect(() => {
    const query = cityInput?.trim() || "";

    if (!query || query.length < 2 || query === selectedLocation?.label) {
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

        if (response.data?.success) {
          const apiData = response.data.data;
          const rawItems =
            apiData?.results ||
            apiData?.features ||
            (Array.isArray(apiData) ? apiData : []);

          const formattedList = rawItems
            .map((item, index) => {
              const props = item.properties || item;
              const city = props.city || props.name || props.address_line1 || "";
              const state = props.state || "";
              const country = props.country || "";
              const parts = [city, state, country].filter(Boolean);
              const label =
                parts.length > 0
                  ? parts.join(", ")
                  : props.formatted || "Unknown Location";

              return {
                id: props.place_id || `${label}-${index}`,
                label,
                city: city || props.name || "Unknown",
                state,
                country,
                latitude: props.lat ?? props.latitude ?? null,
                longitude: props.lon ?? props.longitude ?? null,
              };
            })
            .filter((item) => item.latitude !== null && item.longitude !== null);

          setCitySuggestions(formattedList);
          setShowDropdown(formattedList.length > 0);
        }
      } catch (error) {
        console.error("City search error:", error);
        setCitySuggestions([]);
        setShowDropdown(false);
      } finally {
        setIsSearchingCity(false);
      }
    }, 400);

    return () => clearTimeout(debounceTimer);
  }, [cityInput, selectedLocation?.label]);

  // 3. CLICK OUTSIDE LISTENER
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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectCity = (cityObj) => {
    const newLocation = {
      city: cityObj.city || "Mumbai",
      state: cityObj.state || "Maharashtra",
      country: cityObj.country || "India",
      latitude: cityObj.latitude ?? DEFAULT_LOCATION.latitude,
      longitude: cityObj.longitude ?? DEFAULT_LOCATION.longitude,
      label:
        cityObj.label ||
        `${cityObj.city}, ${cityObj.state}, ${cityObj.country}`,
    };

    setCityInput(newLocation.label);
    setSelectedLocation(newLocation);
    setShowDropdown(false);
    setCitySuggestions([]);
  };

  const getVaraName = (vara) => {
    const varas = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return varas[vara] || vara || "N/A";
  };

  return (
    <div className="full-panchang-container">
      <style>{`
        :root {
          --primary-maroon: #4a000b;
          --secondary-maroon: #2b0006;
          --deep-dark: #1a0004;
          --saffron-orange: #d97706;
          --saffron-gold: #f59e0b;
          --gold-bright: #fbbf24;
          --gold-light: #fef3c7;
          --gold-border: #d4af37;
          --card-bg: rgba(43, 0, 6, 0.85);
          --text-gold: #f3e5ab;
          --text-light: #fffdf5;
        }

        * {
          box-sizing: border-box;
        }

        .full-panchang-container {
          min-height: 100vh;
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #2b0006 0%, #4a000b 50%, #1a0004 100%);
          color: var(--text-light);
        }

        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(75%) sepia(80%) saturate(400%) hue-rotate(5deg);
          cursor: pointer;
        }

        .fp-header {
          text-align: center;
          padding: 3.5rem 1rem 1.5rem 1rem;
        }

        .fp-header h1 {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 2.5rem;
          margin: 0 0 0.5rem 0;
        }

        .fp-date {
          color: var(--text-gold);
          font-size: 1.1rem;
          font-weight: 600;
        }

        .fp-location {
          color: var(--gold-bright);
          font-size: 0.95rem;
          margin-top: 0.2rem;
        }

        .fp-controls-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .fp-controls {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          background: rgba(20, 0, 4, 0.7);
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid var(--gold-border);
        }

        .control-group {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .control-label {
          color: var(--gold-bright);
          font-weight: 600;
          white-space: nowrap;
        }

        .date-input,
        .city-input {
          padding: 0.55rem 0.8rem;
          border-radius: 8px;
          background: rgba(10, 0, 3, 0.8);
          border: 1px solid var(--gold-border);
          color: #fff;
          outline: none;
          font-family: inherit;
        }

        .date-input {
          cursor: pointer;
        }

        .city-search-wrapper {
          position: relative;
          min-width: 300px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .city-input-wrapper {
          position: relative;
          flex: 1;
        }

        .city-input {
          width: 100%;
          padding-right: 2rem;
        }

        .search-loader {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gold-bright);
          font-size: 0.8rem;
        }

        .city-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          z-index: 9999;
          background: rgba(26, 0, 4, 0.98);
          border: 1px solid var(--gold-border);
          border-radius: 8px;
          max-height: 220px;
          overflow-y: auto;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.9);
          list-style: none;
          padding: 4px 0;
          margin: 0;
        }

        .city-dropdown-item {
          padding: 0.65rem 0.9rem;
          cursor: pointer;
          font-size: 0.88rem;
          color: var(--text-gold);
          border-bottom: 1px solid rgba(212, 175, 55, 0.15);
          text-align: left;
          transition: background 0.2s ease;
        }

        .city-dropdown-item:hover {
          background: rgba(74, 0, 11, 0.9);
        }

        .fp-sections-grid {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 0 1.5rem 5rem 1.5rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.8rem;
        }

        .fp-card {
          background: rgba(31, 2, 6, 0.85);
          border: 1px solid var(--gold-border);
          border-radius: 14px;
          padding: 1.8rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .fp-card-title {
          font-family: 'Cinzel', serif;
          color: var(--gold-bright);
          font-size: 1.2rem;
          border-bottom: 1px dashed rgba(212, 175, 55, 0.3);
          padding-bottom: 0.6rem;
          margin: 0 0 1rem 0;
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .fp-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(212, 175, 55, 0.1);
          font-size: 0.9rem;
        }

        .fp-row-label {
          color: var(--text-gold);
        }

        .fp-row-val {
          color: var(--text-light);
          font-weight: 600;
          text-align: right;
          word-break: break-word;
        }

        .choghadiya-badge {
          display: inline-block;
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          margin-left: 0.4rem;
        }

        .good { background: rgba(74, 222, 128, 0.2); color: #4ade80; border: 1px solid #4ade80; }
        .bad { background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid #f87171; }
        .neutral { background: rgba(251, 191, 36, 0.2); color: #fbbf24; border: 1px solid #fbbf24; }

        .error-message {
          text-align: center;
          padding: 4rem 1rem;
          color: #f87171;
        }

        @media (max-width: 700px) {
          .fp-header h1 { font-size: 1.8rem; }
          .fp-controls { flex-direction: column; align-items: stretch; }
          .control-group { width: 100%; }
          .date-input { flex: 1; }
          .city-search-wrapper { width: 100%; min-width: unset; flex-direction: column; align-items: stretch; }
          .fp-sections-grid { grid-template-columns: 1fr; padding: 0 1rem 4rem 1rem; }
          .fp-card { padding: 1.2rem; }
        }
      `}</style>

      <Navbar />

      <header className="fp-header">
        <h1>Vedic Sampurna Panchang</h1>
        <div className="fp-date">{formattedDisplayDate}</div>
        <div className="fp-location">📍 {locationDisplay}</div>
      </header>

      <div className="fp-controls-container">
        <div className="fp-controls">
          {/* DATE CONTROL */}
          <div className="control-group">
            <label className="control-label" htmlFor="panchang-date">Select Date:</label>
            <input
              id="panchang-date"
              type="date"
              className="date-input"
              value={panchangDate}
              onChange={(e) => e.target.value && setPanchangDate(e.target.value)}
              onClick={(e) => e.target.showPicker && e.target.showPicker()}
              onKeyDown={(e) => e.preventDefault()}
            />
          </div>

          {/* CITY AUTOCOMPLETE SEARCH */}
          <div ref={citySearchContainerRef} className="city-search-wrapper">
            <label className="control-label">City Search:</label>
            <div className="city-input-wrapper">
              <input
                type="text"
                className="city-input"
                placeholder="Search city..."
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                onFocus={() => { if (citySuggestions.length > 0) setShowDropdown(true); }}
              />
              {isSearchingCity && <span className="search-loader">⌛</span>}
              {showDropdown && citySuggestions.length > 0 && (
                <ul className="city-dropdown">
                  {citySuggestions.map((item) => (
                    <li key={item.id} className="city-dropdown-item" onClick={() => handleSelectCity(item)}>
                      📍 {item.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ERROR DISPLAY */}
      {!panchangData && panchangError && (
        <div className="error-message">⚠️ {panchangError}</div>
      )}

      {/* FULL PANCHANG CARDS DISPLAY */}
      <main className="fp-sections-grid">
        {/* CALENDAR & SAMVAT */}
        <div className="fp-card">
          <h3 className="fp-card-title">📅 Calendar & Samvat</h3>
          <div className="fp-row">
            <span className="fp-row-label">Vara (Day)</span>
            <span className="fp-row-val">{getVaraName(panchangData?.vara)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Masa (Month)</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.masa)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Paksha</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.paksha)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Ritu (Season)</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.ritu)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Ayana</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.ayana)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Samvat</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.samvat)}</span>
          </div>
        </div>

        {/* TITHI */}
        <div className="fp-card">
          <h3 className="fp-card-title">🌙 Tithi</h3>
          {Array.isArray(panchangData?.tithi) && panchangData.tithi.length > 0 ? (
            panchangData.tithi.map((t, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">{t.name || "N/A"}</span>
                <span className="fp-row-val">{renderTimeRange(t)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Tithi</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* NAKSHATRA */}
        <div className="fp-card">
          <h3 className="fp-card-title">✨ Nakshatra</h3>
          {Array.isArray(panchangData?.nakshatra) && panchangData.nakshatra.length > 0 ? (
            panchangData.nakshatra.map((n, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">{n.name || "N/A"}</span>
                <span className="fp-row-val">{renderTimeRange(n)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Nakshatra</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* YOGA */}
        <div className="fp-card">
          <h3 className="fp-card-title">🧘 Yoga</h3>
          {Array.isArray(panchangData?.yoga) && panchangData.yoga.length > 0 ? (
            panchangData.yoga.map((y, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">{y.name || "N/A"}</span>
                <span className="fp-row-val">{renderTimeRange(y)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Yoga</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* KARANA */}
        <div className="fp-card">
          <h3 className="fp-card-title">☸️ Karana</h3>
          {Array.isArray(panchangData?.karana) && panchangData.karana.length > 0 ? (
            panchangData.karana.map((k, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">{k.name || "N/A"}</span>
                <span className="fp-row-val">{renderTimeRange(k)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Karana</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* SUN & MOON */}
        <div className="fp-card">
          <h3 className="fp-card-title">☀️ Sun & Moon Timings</h3>
          <div className="fp-row"><span className="fp-row-label">Sunrise</span><span className="fp-row-val">{panchangData?.sunrise || "N/A"}</span></div>
          <div className="fp-row"><span className="fp-row-label">Sunset</span><span className="fp-row-val">{panchangData?.sunset || "N/A"}</span></div>
          <div className="fp-row"><span className="fp-row-label">Moonrise</span><span className="fp-row-val">{panchangData?.moonrise || "N/A"}</span></div>
          <div className="fp-row"><span className="fp-row-label">Moonset</span><span className="fp-row-val">{panchangData?.moonset || "N/A"}</span></div>
        </div>

        {/* RASHI */}
        <div className="fp-card">
          <h3 className="fp-card-title">🪐 Rashi & Nakshatra</h3>
          <div className="fp-row">
            <span className="fp-row-label">Sun Rashi</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.sunRashi)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Moon Rashi</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.moonRashi)}</span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Sun Nakshatra</span>
            <span className="fp-row-val">{formatComplexValue(panchangData?.sunNakshatra)}</span>
          </div>
        </div>

        {/* SHUBH MUHURTA */}
        <div className="fp-card">
          <h3 className="fp-card-title">🌟 Shubh Muhurta</h3>
          <div className="fp-row"><span className="fp-row-label">Abhijit Muhurta</span><span className="fp-row-val">{renderTimeRange(panchangData?.abhijitMuhurta)}</span></div>
          <div className="fp-row"><span className="fp-row-label">Brahma Muhurta</span><span className="fp-row-val">{renderTimeRange(panchangData?.brahmaMuhurta)}</span></div>
        </div>

        {/* INAUSPICIOUS TIMINGS */}
        <div className="fp-card">
          <h3 className="fp-card-title">⚠️ Inauspicious Timings</h3>
          <div className="fp-row"><span className="fp-row-label">Rahu Kalam</span><span className="fp-row-val">{renderTimeRange(panchangData?.rahuKalam)}</span></div>
          <div className="fp-row"><span className="fp-row-label">Yamaganda Kalam</span><span className="fp-row-val">{renderTimeRange(panchangData?.yamagandaKalam)}</span></div>
          <div className="fp-row"><span className="fp-row-label">Gulika Kalam</span><span className="fp-row-val">{renderTimeRange(panchangData?.gulikaKalam)}</span></div>
        </div>

        {/* DAY CHOGHADIYA */}
        <div className="fp-card">
          <h3 className="fp-card-title">☀️ Day Choghadiya</h3>
          {panchangData?.choghadiya?.day?.length > 0 ? (
            panchangData.choghadiya.day.map((c, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">
                  {c.name}
                  <span className={`choghadiya-badge ${c.rating === "good" || c.rating === "Good" ? "good" : c.rating === "bad" || c.rating === "Bad" ? "bad" : "neutral"}`}>
                    {c.rating || "Neutral"}
                  </span>
                </span>
                <span className="fp-row-val">{renderTimeRange(c)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Choghadiya</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* NIGHT CHOGHADIYA */}
        <div className="fp-card">
          <h3 className="fp-card-title">🌙 Night Choghadiya</h3>
          {panchangData?.choghadiya?.night?.length > 0 ? (
            panchangData.choghadiya.night.map((c, i) => (
              <div key={i} className="fp-row">
                <span className="fp-row-label">
                  {c.name}
                  <span className={`choghadiya-badge ${c.rating === "good" || c.rating === "Good" ? "good" : c.rating === "Bad" ? "bad" : "neutral"}`}>
                    {c.rating || "Neutral"}
                  </span>
                </span>
                <span className="fp-row-val">{renderTimeRange(c)}</span>
              </div>
            ))
          ) : (
            <div className="fp-row"><span className="fp-row-label">Choghadiya</span><span className="fp-row-val">N/A</span></div>
          )}
        </div>

        {/* FESTIVALS & GRAHAN */}
        <div className="fp-card">
          <h3 className="fp-card-title">🚩 Festivals & Grahan</h3>
          <div className="fp-row">
            <span className="fp-row-label">Festivals</span>
            <span className="fp-row-val">
              {Array.isArray(panchangData?.festivals) && panchangData.festivals.length > 0
                ? panchangData.festivals.join(", ")
                : "None Today"}
            </span>
          </div>
          <div className="fp-row">
            <span className="fp-row-label">Eclipse (Grahan)</span>
            <span className="fp-row-val">{panchangData?.grahan || "No Eclipse"}</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FullPanchang;