import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

// ==========================================
// CONFIG & MEDIA UTILS
// ==========================================
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const POOJA_API = `${API_BASE_URL}/pooja-details`;
const SERVER_URL = "http://localhost:8000";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='140' viewBox='0 0 100 140'><rect width='100%' height='100%' fill='%23f8eed8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23c46a24' font-size='14'>🕉️ No Image</text></svg>";

const getMediaUrl = (filePath) => {
  if (!filePath) return "";
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const cleanPath = filePath.replace(/\\/g, "/");
  const normalizedPath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  return `${SERVER_URL}/${normalizedPath}`;
};

// ==========================================
// AXIOS API SERVICE LAYER
// ==========================================
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const addressService = {
  getAddresses: async () => {
    const response = await api.get("/address/get-all-address");
    return response.data;
  },
  addAddress: async (addressData) => {
    const response = await api.post("/address/add-address", addressData);
    return response.data;
  },
  updateAddress: async (id, addressData) => {
    const response = await api.put(`/address/update-address/${id}`, addressData);
    return response.data;
  },
  deleteAddress: async (id) => {
    const response = await api.delete(`/address/delete-address/${id}`);
    return response.data;
  },
};

const bookingService = {
  bookPooja: async (bookingPayload) => {
    const response = await api.post("/booking/book-pooja", bookingPayload);
    return response.data;
  },
};

// Helper: Formats address object to match backend's bookingAddressSchema
const formatAddressForBooking = (addr) => {
  if (!addr) return null;
  return {
    fullName: addr.fullName || "",
    phoneNumber: addr.phoneNumber || addr.mobile || "",
    addressLine1: addr.addressLine1 || "",
    addressLine2: addr.addressLine2 || "",
    city: addr.city || "",
    state: addr.state || "",
    pincode: addr.pincode || "",
    country: addr.country || "India",
    addressType: (addr.addressType || "home").toLowerCase(),
  };
};

// ==========================================
// CUSTOM VEDIC CALENDAR COMPONENT
// ==========================================
const VedicDatePicker = ({ selectedDate, onDateSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(() => {
    return selectedDate ? new Date(selectedDate) : new Date();
  });

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // First day & total days in month
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Tomorrow midnight for past-date blocking
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handlePrevMonth = () => {
    const now = new Date();
    if (year === now.getFullYear() && month <= now.getMonth()) return;
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const calendarCells = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarCells.push(new Date(year, month, day));
  }

  const formatToISOString = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  return (
    <div
      style={{
        background: "#fffdf7",
        border: "1px solid var(--gold-border, #b58a3b)",
        borderRadius: "12px",
        padding: "1rem",
        marginTop: "0.5rem",
        boxShadow: "0 10px 25px rgba(71, 45, 34, 0.42)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <button
          type="button"
          onClick={handlePrevMonth}
          style={{
            background: "rgba(212, 175, 55, 0.15)",
            border: "1px solid var(--gold-border, #b58a3b)",
            color: "var(--gold-bright, #c46a24)",
            borderRadius: "6px",
            padding: "0.3rem 0.7rem",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ←
        </button>
        <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontWeight: "700", fontSize: "1rem" }}>
          {monthNames[month]} {year}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          style={{
            background: "rgba(212, 175, 55, 0.15)",
            border: "1px solid var(--gold-border, #b58a3b)",
            color: "var(--gold-bright, #c46a24)",
            borderRadius: "6px",
            padding: "0.3rem 0.7rem",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          →
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: "700", color: "var(--text-gold, #5a3e31)" }}>
        {dayNames.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", textAlign: "center" }}>
        {calendarCells.map((dateObj, idx) => {
          if (!dateObj) {
            return <div key={`empty-${idx}`} style={{ height: "34px" }} />;
          }

          const isPast = dateObj < tomorrow;
          const dateString = formatToISOString(dateObj);
          const isSelected = selectedDate === dateString;

          return (
            <button
              key={dateString}
              type="button"
              disabled={isPast}
              onClick={() => onDateSelect(dateString)}
              style={{
                height: "34px",
                border: isSelected ? "2px solid var(--gold-bright, #c46a24)" : "1px solid rgba(212, 175, 55, 0.15)",
                borderRadius: "8px",
                background: isSelected ? "linear-gradient(135deg, #b58a3b, #9e4f14)" : isPast ? "rgba(40, 0, 8, 0.3)" : "rgba(25, 0, 5, 0.7)",
                color: isSelected ? "#000" : isPast ? "rgba(255, 255, 255, 0.2)" : "#fff",
                fontWeight: isSelected ? "800" : "500",
                fontSize: "0.85rem",
                cursor: isPast ? "not-allowed" : "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {dateObj.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ==========================================
// MODAL SUB-COMPONENTS
// ==========================================

const AddressCard = ({ address, isSelected, onSelect, onEdit, onDelete, isDeleting }) => {
  return (
    <div
      onClick={() => onSelect(address)}
      style={{
        border: isSelected ? "2px solid var(--gold-bright, #c46a24)" : "1px solid rgba(212, 175, 55, 0.3)",
        background: isSelected ? "rgba(212, 175, 55, 0.12)" : "#fffdf7",
        borderRadius: "12px",
        padding: "1rem",
        marginBottom: "0.8rem",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
        <span
          style={{
            background: isSelected ? "var(--gold-bright, #c46a24)" : "rgba(212, 175, 55, 0.2)",
            color: isSelected ? "#000" : "var(--gold-bright, #c46a24)",
            padding: "0.2rem 0.6rem",
            borderRadius: "12px",
            fontSize: "0.75rem",
            fontWeight: "700",
            textTransform: "uppercase",
          }}
        >
          {address.isDefault ? `✓ ${address.addressType || "home"} (Default)` : address.addressType || "home"}
        </span>
        <div style={{ display: "flex", gap: "0.5rem" }} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => onEdit(address)}
            style={{ background: "transparent", border: "none", color: "var(--gold-bright, #c46a24)", cursor: "pointer", fontSize: "0.8rem", textDecoration: "underline" }}
          >
            Edit
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onDelete(address._id)}
            style={{ background: "transparent", border: "none", color: "#9b2c2c", cursor: "pointer", fontSize: "0.8rem", textDecoration: "underline" }}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      <div style={{ color: "#472d22", fontWeight: "600", fontSize: "0.95rem" }}>{address.fullName}</div>
      <div style={{ color: "var(--text-gold, #7c5e4e)", fontSize: "0.85rem", marginTop: "0.2rem" }}>
        📞 {address.phoneNumber}
      </div>
      <div style={{ color: "var(--text-gold, #7c5e4e)", fontSize: "0.85rem", marginTop: "0.4rem", lineHeight: "1.4" }}>
        {address.addressLine1}
        {address.addressLine2 ? `, ${address.addressLine2}` : ""}<br />
        {address.city}, {address.state} - {address.pincode}, {address.country || "India"}
      </div>
    </div>
  );
};

const AddressForm = ({ initialData, onSubmit, onCancel, isSubmitting, title = "Address Details" }) => {
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || "",
    phoneNumber: initialData?.phoneNumber || initialData?.mobile || "",
    addressLine1: initialData?.addressLine1 || "",
    addressLine2: initialData?.addressLine2 || "",
    city: initialData?.city || "",
    state: initialData?.state || "",
    pincode: initialData?.pincode || "",
    country: initialData?.country || "India",
    addressType: (initialData?.addressType || "home").toLowerCase(),
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";
    if (!formData.addressLine1.trim()) newErrors.addressLine1 = "Address line 1 is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.65rem 0.8rem",
    background: "#fffdf7",
    border: "1px solid var(--gold-border, rgba(212, 175, 55, 0.4))",
    borderRadius: "8px",
    color: "#472d22",
    fontSize: "0.9rem",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.8rem",
    color: "var(--text-gold, #c46a24)",
    marginBottom: "0.3rem",
    fontWeight: "600",
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
      <h3 style={{ color: "var(--gold-bright, #c46a24)", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "1.1rem", marginBottom: "1rem" }}>
        {title}
      </h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "0.8rem" }}>
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Rahul Sharma" style={inputStyle} />
          {errors.fullName && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.fullName}</span>}
        </div>
        <div>
          <label style={labelStyle}>Phone Number *</label>
          <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="+91 98765 43210" style={inputStyle} />
          {errors.phoneNumber && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.phoneNumber}</span>}
        </div>
      </div>

      <div style={{ marginBottom: "0.8rem" }}>
        <label style={labelStyle}>Address Line 1 *</label>
        <input type="text" name="addressLine1" value={formData.addressLine1} onChange={handleChange} placeholder="Flat/House No, Building, Street" style={inputStyle} />
        {errors.addressLine1 && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.addressLine1}</span>}
      </div>

      <div style={{ marginBottom: "0.8rem" }}>
        <label style={labelStyle}>Address Line 2 (Optional)</label>
        <input type="text" name="addressLine2" value={formData.addressLine2} onChange={handleChange} placeholder="Landmark / Area" style={inputStyle} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8rem", marginBottom: "0.8rem" }}>
        <div>
          <label style={labelStyle}>City *</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Mumbai" style={inputStyle} />
          {errors.city && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.city}</span>}
        </div>
        <div>
          <label style={labelStyle}>State *</label>
          <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="Maharashtra" style={inputStyle} />
          {errors.state && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.state}</span>}
        </div>
        <div>
          <label style={labelStyle}>Pincode *</label>
          <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="400001" style={inputStyle} />
          {errors.pincode && <span style={{ color: "#9b2c2c", fontSize: "0.75rem" }}>{errors.pincode}</span>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1rem" }}>
        <div>
          <label style={labelStyle}>Country</label>
          <input type="text" name="country" value={formData.country} onChange={handleChange} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Address Type</label>
          <select name="addressType" value={formData.addressType} onChange={handleChange} style={inputStyle}>
            <option value="home">Home</option>
            <option value="work">Work</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginTop: "1.2rem" }}>
        {onCancel && (
          <button type="button" onClick={onCancel} style={{ padding: "0.65rem 1.2rem", background: "transparent", border: "1px solid var(--gold-border, rgba(212, 175, 55, 0.4))", color: "#7c5e4e", borderRadius: "8px", cursor: "pointer" }}>
            Cancel
          </button>
        )}
        <button type="submit" disabled={isSubmitting} style={{ padding: "0.65rem 1.4rem", background: "linear-gradient(135deg, #b58a3b, #9e4f14)", border: "none", color: "#fff8e9", fontWeight: "700", borderRadius: "8px", cursor: "pointer" }}>
          {isSubmitting ? "Saving..." : "Save Address"}
        </button>
      </div>
    </form>
  );
};

const PoojaDetailsStep = ({ pooja, bookingDetails, onChange, onDateChange, onNext }) => {
  const [showCalendar, setShowCalendar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookingDetails.poojaDate) {
      alert("Please select a sacred date from the calendar.");
      return;
    }
    onNext();
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    background: "#fffdf7",
    border: "1px solid var(--gold-border, rgba(212, 175, 55, 0.4))",
    borderRadius: "8px",
    color: "#472d22",
    fontSize: "0.9rem",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.85rem",
    color: "var(--text-gold, #c46a24)",
    marginBottom: "0.3rem",
    fontWeight: "600",
    textAlign: "left",
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "flex", gap: "1rem", background: "rgba(212, 175, 55, 0.08)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(212, 175, 55, 0.2)", marginBottom: "1.5rem", alignItems: "center" }}>
        {pooja.poojaThumbnail && (
          <img src={getMediaUrl(pooja.poojaThumbnail)} alt={pooja.title} style={{ width: "70px", height: "70px", borderRadius: "8px", objectFit: "cover" }} />
        )}
        <div style={{ textAlign: "left" }}>
          <h4 style={{ color: "var(--gold-bright, #c46a24)", fontSize: "1.1rem", margin: 0, fontFamily: "Cormorant Garamond, Georgia, serif" }}>
            {pooja.title}
          </h4>
          <div style={{ color: "#2f6b48", fontWeight: "800", fontSize: "1.1rem", marginTop: "0.2rem" }}>
            ₹{pooja.price}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={labelStyle}>Full Name *</label>
        <input type="text" name="fullName" required value={bookingDetails.fullName} onChange={onChange} placeholder="Enter your full name" style={inputStyle} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1rem" }}>
        <div>
          <label style={labelStyle}>Mobile Number *</label>
          <input type="tel" name="mobile" required value={bookingDetails.mobile} onChange={onChange} placeholder="+91 98765 43210" style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Email Address *</label>
          <input type="email" name="email" required value={bookingDetails.email} onChange={onChange} placeholder="name@example.com" style={inputStyle} />
        </div>
      </div>

      {/* TOGGLEABLE CALENDAR PICKER */}
      <div style={{ marginBottom: "1.5rem", position: "relative" }}>
        <label style={labelStyle}>Select Auspicious Pooja Date *</label>
        
        {/* Fake Input that acts as a dropdown trigger */}
        <div
          onClick={() => setShowCalendar(!showCalendar)}
          style={{
            ...inputStyle,
            cursor: "pointer",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderColor: showCalendar ? "var(--gold-bright, #c46a24)" : "rgba(212, 175, 55, 0.4)"
          }}
        >
          <span style={{ color: bookingDetails.poojaDate ? "#fff" : "#7c5e4e" }}>
            {bookingDetails.poojaDate
              ? new Date(bookingDetails.poojaDate).toLocaleDateString("en-IN", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "Click here to select a date..."}
          </span>
          <span style={{ fontSize: "1.1rem" }}>📅</span>
        </div>

        {/* Floating Calendar */}
        {showCalendar && (
          <div style={{ position: "relative", zIndex: 10 }}>
            <VedicDatePicker 
              selectedDate={bookingDetails.poojaDate} 
              onDateSelect={(date) => {
                onDateChange(date);
                setShowCalendar(false); // Close automatically when date is selected
              }} 
            />
          </div>
        )}
      </div>

      <button type="submit" style={{ width: "100%", padding: "0.85rem", background: "linear-gradient(135deg, #b58a3b, #9e4f14)", border: "none", color: "#fff8e9", fontWeight: "700", fontSize: "1rem", borderRadius: "8px", cursor: "pointer" }}>
        Proceed to Address →
      </button>
    </form>
  );
};

const AddressSelectionStep = ({ isLoggedIn, selectedAddress, onSelectAddress, onBack, onNext }) => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(isLoggedIn);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchAddresses = useCallback(async () => {
    if (!isLoggedIn) return;
    setLoading(true);
    setError("");
    try {
      const response = await addressService.getAddresses();
      const list = response.addresses || response.data || [];
      setAddresses(list);

      if (list.length > 0 && !selectedAddress) {
        const defaultAddr = list.find((a) => a.isDefault) || list[0];
        onSelectAddress(defaultAddr);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch saved addresses.");
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, selectedAddress, onSelectAddress]);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const handleSaveAddress = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingAddress) {
        const updated = await addressService.updateAddress(editingAddress._id, formData);
        const newAddr = updated.address || updated.data || formData;
        setAddresses((prev) => prev.map((a) => (a._id === editingAddress._id ? newAddr : a)));
        onSelectAddress(newAddr);
      } else {
        const created = await addressService.addAddress(formData);
        const newAddr = created.address || created.data || formData;
        setAddresses((prev) => [...prev, newAddr]);
        onSelectAddress(newAddr);
      }
      setShowAddForm(false);
      setEditingAddress(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save address.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;
    setDeletingId(id);
    try {
      await addressService.deleteAddress(id);
      const remaining = addresses.filter((a) => a._id !== id);
      setAddresses(remaining);
      if (selectedAddress?._id === id) {
        onSelectAddress(remaining[0] || null);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete address.");
    } finally {
      setDeletingId(null);
    }
  };

  if (!isLoggedIn) {
    return (
      <div>
        <AddressForm
          title="Enter Delivery & Pooja Address"
          initialData={selectedAddress}
          onSubmit={(guestAddr) => {
            onSelectAddress(guestAddr);
            onNext();
          }}
          onCancel={null}
        />
        <div style={{ marginTop: "1rem" }}>
          <button type="button" onClick={onBack} style={{ padding: "0.65rem 1.2rem", background: "transparent", border: "1px solid rgba(212, 175, 55, 0.4)", color: "#7c5e4e", borderRadius: "8px", cursor: "pointer" }}>
            ← Back
          </button>
        </div>
      </div>
    );
  }

  if (showAddForm || editingAddress) {
    return (
      <AddressForm
        title={editingAddress ? "Edit Address" : "Add New Address"}
        initialData={editingAddress}
        isSubmitting={isSubmitting}
        onSubmit={handleSaveAddress}
        onCancel={() => {
          setShowAddForm(false);
          setEditingAddress(null);
        }}
      />
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h3 style={{ color: "var(--gold-bright, #c46a24)", fontSize: "1.1rem", margin: 0, fontFamily: "Cormorant Garamond, Georgia, serif" }}>
          Select Address
        </h3>
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          style={{ background: "transparent", border: "1px solid var(--gold-bright, #c46a24)", color: "var(--gold-bright, #c46a24)", padding: "0.4rem 0.8rem", borderRadius: "6px", fontSize: "0.8rem", cursor: "pointer", fontWeight: "600" }}
        >
          + Add New Address
        </button>
      </div>

      {loading ? (
        <div style={{ color: "var(--gold-bright, #c46a24)", padding: "2rem 0", textAlign: "center" }}>
          ⏳ Loading saved addresses...
        </div>
      ) : error ? (
        <div style={{ color: "#9b2c2c", padding: "1rem", border: "1px solid #9b2c2c", borderRadius: "8px", textAlign: "center" }}>
          {error}
          <button type="button" onClick={fetchAddresses} style={{ display: "block", margin: "0.5rem auto 0 auto", color: "#c46a24", background: "transparent", border: "none", cursor: "pointer", textDecoration: "underline" }}>
            Retry
          </button>
        </div>
      ) : addresses.length === 0 ? (
        <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--text-gold, #7c5e4e)" }}>
          <p>No saved addresses found.</p>
          <button type="button" onClick={() => setShowAddForm(true)} style={{ marginTop: "0.5rem", padding: "0.6rem 1.2rem", background: "linear-gradient(135deg, #b58a3b, #9e4f14)", border: "none", color: "#fff8e9", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
            Add Address Now
          </button>
        </div>
      ) : (
        <div style={{ maxHeight: "300px", overflowY: "auto", paddingRight: "0.3rem" }}>
          {addresses.map((addr) => (
            <AddressCard
              key={addr._id}
              address={addr}
              isSelected={selectedAddress?._id === addr._id}
              onSelect={onSelectAddress}
              onEdit={(a) => setEditingAddress(a)}
              onDelete={handleDeleteAddress}
              isDeleting={deletingId === addr._id}
            />
          ))}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
        <button type="button" onClick={onBack} style={{ padding: "0.65rem 1.2rem", background: "transparent", border: "1px solid rgba(212, 175, 55, 0.4)", color: "#7c5e4e", borderRadius: "8px", cursor: "pointer" }}>
          ← Back
        </button>
        <button
          type="button"
          disabled={!selectedAddress}
          onClick={onNext}
          style={{
            padding: "0.65rem 1.4rem",
            background: !selectedAddress ? "#4b5563" : "linear-gradient(135deg, #b58a3b, #9e4f14)",
            border: "none",
            color: "#fff8e9",
            fontWeight: "700",
            borderRadius: "8px",
            cursor: !selectedAddress ? "not-allowed" : "pointer",
          }}
        >
          Review Booking →
        </button>
      </div>
    </div>
  );
};

const BookingReviewStep = ({ pooja, bookingDetails, address, onBack, onConfirm, isSubmitting }) => {
  return (
    <div>
      <h3 style={{ color: "var(--gold-bright, #c46a24)", fontSize: "1.2rem", fontFamily: "Cormorant Garamond, Georgia, serif", marginBottom: "1rem", textAlign: "center" }}>
        Review Booking Details
      </h3>

      <div style={{ background: "#fffdf7", border: "1px solid rgba(212, 175, 55, 0.3)", borderRadius: "12px", padding: "1.2rem", textAlign: "left", marginBottom: "1.5rem" }}>
        <div style={{ borderBottom: "1px dashed rgba(212, 175, 55, 0.3)", paddingBottom: "0.8rem", marginBottom: "0.8rem" }}>
          <div style={{ fontSize: "0.8rem", color: "var(--text-gold, #7c5e4e)" }}>Pooja</div>
          <div style={{ color: "var(--gold-bright, #c46a24)", fontWeight: "700", fontSize: "1.05rem" }}>{pooja.title}</div>
          <div style={{ color: "#2f6b48", fontWeight: "800", fontSize: "1.1rem", marginTop: "0.2rem" }}>₹{pooja.price}</div>
        </div>

        <div style={{ borderBottom: "1px dashed rgba(212, 175, 55, 0.3)", paddingBottom: "0.8rem", marginBottom: "0.8rem" }}>
          <div style={{ fontSize: "0.8rem", color: "var(--text-gold, #7c5e4e)" }}>Booking Details</div>
          <div style={{ color: "#472d22", fontSize: "0.9rem", marginTop: "0.2rem" }}>📅 <strong>Date:</strong> {bookingDetails.poojaDate}</div>
          <div style={{ color: "#472d22", fontSize: "0.9rem", marginTop: "0.2rem" }}>👤 <strong>Name:</strong> {bookingDetails.fullName}</div>
          <div style={{ color: "#472d22", fontSize: "0.9rem", marginTop: "0.2rem" }}>📞 <strong>Mobile:</strong> {bookingDetails.mobile}</div>
          <div style={{ color: "#472d22", fontSize: "0.9rem", marginTop: "0.2rem" }}>✉️ <strong>Email:</strong> {bookingDetails.email}</div>
        </div>

        <div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-gold, #7c5e4e)" }}>Address</div>
          <div style={{ color: "#472d22", fontSize: "0.85rem", marginTop: "0.2rem", lineHeight: "1.4" }}>
            {address?.addressLine1}
            {address?.addressLine2 ? `, ${address.addressLine2}` : ""}<br />
            {address?.city}, {address?.state} - {address?.pincode}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button type="button" disabled={isSubmitting} onClick={onBack} style={{ padding: "0.75rem 1.2rem", background: "transparent", border: "1px solid rgba(212, 175, 55, 0.4)", color: "#7c5e4e", borderRadius: "8px", cursor: "pointer" }}>
          ← Edit Details
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onConfirm}
          style={{
            padding: "0.75rem 1.6rem",
            background: "linear-gradient(135deg, #b58a3b, #9e4f14)",
            border: "none",
            color: "#fff8e9",
            fontWeight: "800",
            fontSize: "1rem",
            borderRadius: "8px",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          {isSubmitting ? <>⏳ Booking your Pooja...</> : <>🪔 Confirm Booking</>}
        </button>
      </div>
    </div>
  );
};

const BookingSuccess = ({ bookingResult, pooja, bookingDetails, onClose }) => {
  const bookingId = bookingResult?.booking?.bookingID || bookingResult?.booking?._id || "CONFIRMED";

  return (
    <div style={{ textAlign: "center", padding: "1rem 0" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>✅</div>
      <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "#2f6b48", fontSize: "1.6rem", margin: "0 0 0.5rem 0" }}>
        Pooja Booked Successfully!
      </h2>
      <p style={{ color: "var(--text-gold, #7c5e4e)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        May Lord Ganesha bless you with happiness and prosperity. Our team will contact you shortly.
      </p>

      <div style={{ background: "#fffdf7", border: "1px solid rgba(212, 175, 55, 0.4)", borderRadius: "12px", padding: "1rem", textAlign: "left", marginBottom: "1.5rem" }}>
        <div style={{ fontSize: "0.8rem", color: "#c46a24", marginBottom: "0.3rem" }}>
          Booking ID: <strong>#{bookingId}</strong>
        </div>
        <div style={{ color: "#472d22", fontSize: "0.95rem" }}><strong>Ritual:</strong> {pooja?.title}</div>
        <div style={{ color: "#472d22", fontSize: "0.95rem", marginTop: "0.2rem" }}><strong>Date:</strong> {bookingDetails?.poojaDate}</div>
        <div style={{ color: "#472d22", fontSize: "0.95rem", marginTop: "0.2rem" }}><strong>Devotee:</strong> {bookingDetails?.fullName}</div>
      </div>

      <button type="button" onClick={onClose} style={{ width: "100%", padding: "0.85rem", background: "linear-gradient(135deg, #b58a3b, #9e4f14)", border: "none", color: "#fff8e9", fontWeight: "800", fontSize: "1rem", borderRadius: "8px", cursor: "pointer" }}>
        Done
      </button>
    </div>
  );
};

const BookingError = ({ errorMessage, onRetry }) => {
  return (
    <div style={{ textAlign: "center", padding: "1rem 0" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>❌</div>
      <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "#9b2c2c", fontSize: "1.5rem", margin: "0 0 0.5rem 0" }}>
        Booking Failed
      </h2>
      <p style={{ color: "#9b2c2c", fontSize: "0.95rem", background: "rgba(239, 68, 68, 0.1)", padding: "0.8rem", borderRadius: "8px", border: "1px solid rgba(239, 68, 68, 0.3)", marginBottom: "1.5rem" }}>
        {errorMessage || "We were unable to complete your booking. Please try again."}
      </p>

      <button type="button" onClick={onRetry} style={{ width: "100%", padding: "0.85rem", background: "linear-gradient(135deg, #b58a3b, #9e4f14)", border: "none", color: "#fff8e9", fontWeight: "800", fontSize: "1rem", borderRadius: "8px", cursor: "pointer" }}>
        Try Again
      </button>
    </div>
  );
};

// ==========================================
// MASTER BOOKING MODAL CONTAINER
// ==========================================
const BookPoojaModal = ({ isOpen, onClose, pooja, user }) => {
  const isLoggedIn = Boolean(user && (user._id || user.id));
  const [currentStep, setCurrentStep] = useState(1);

  const [bookingDetails, setBookingDetails] = useState({
    fullName: user?.fullName || user?.name || "",
    mobile: user?.mobile || user?.phoneNumber || user?.phone || "",
    email: user?.email || "",
    poojaDate: "",
  });

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen || !pooja) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (isoDate) => {
    setBookingDetails((prev) => ({ ...prev, poojaDate: isoDate }));
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    setErrorMessage("");

    const formattedAddress = formatAddressForBooking(selectedAddress);

    const payload = {
      pooja: pooja._id || pooja.id,
      poojaDate: bookingDetails.poojaDate,
      fullName: bookingDetails.fullName,
      mobile: bookingDetails.mobile,
      email: bookingDetails.email,
      address: formattedAddress,
    };

    try {
      const response = await bookingService.bookPooja(payload);
      setBookingResult(response);
      setCurrentStep(4);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (err.response?.status === 401
          ? "Session expired. Please log in again."
          : "Network error. Failed to connect to server.");
      setErrorMessage(message);
      setCurrentStep(5);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(71, 45, 34, 0.42)",
        backdropFilter: "blur(5px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "var(--card-bg, #fffdf7)",
          border: "2px solid var(--gold-border, rgba(212, 175, 55, 0.6))",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "520px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "1.8rem",
          boxShadow: "0 20px 50px rgba(71, 45, 34, 0.42)",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem", borderBottom: "1px solid rgba(212, 175, 55, 0.2)", paddingBottom: "0.8rem" }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright, #c46a24)", fontSize: "1.3rem", margin: 0 }}>
            🪔 Book Sacred Ritual
          </h2>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            style={{ background: "transparent", border: "none", color: "#7c5e4e", fontSize: "1.5rem", cursor: "pointer", lineHeight: 1 }}
          >
            ✕
          </button>
        </div>

        {currentStep <= 3 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", fontSize: "0.8rem", color: "var(--text-gold, #7c5e4e)" }}>
            <span style={{ fontWeight: currentStep === 1 ? "700" : "400", color: currentStep === 1 ? "#c46a24" : "inherit" }}>1. Details & Date</span>
            <span>→</span>
            <span style={{ fontWeight: currentStep === 2 ? "700" : "400", color: currentStep === 2 ? "#c46a24" : "inherit" }}>2. Address</span>
            <span>→</span>
            <span style={{ fontWeight: currentStep === 3 ? "700" : "400", color: currentStep === 3 ? "#c46a24" : "inherit" }}>3. Review</span>
          </div>
        )}

        {currentStep === 1 && (
          <PoojaDetailsStep
            pooja={pooja}
            bookingDetails={bookingDetails}
            onChange={handleInputChange}
            onDateChange={handleDateChange}
            onNext={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 2 && (
          <AddressSelectionStep isLoggedIn={isLoggedIn} selectedAddress={selectedAddress} onSelectAddress={(addr) => setSelectedAddress(addr)} onBack={() => setCurrentStep(1)} onNext={() => setCurrentStep(3)} />
        )}

        {currentStep === 3 && (
          <BookingReviewStep pooja={pooja} bookingDetails={bookingDetails} address={selectedAddress} onBack={() => setCurrentStep(2)} onConfirm={handleConfirmBooking} isSubmitting={isSubmitting} />
        )}

        {currentStep === 4 && (
          <BookingSuccess bookingResult={bookingResult} pooja={pooja} bookingDetails={bookingDetails} onClose={onClose} />
        )}

        {currentStep === 5 && (
          <BookingError errorMessage={errorMessage} onRetry={() => setCurrentStep(3)} />
        )}
      </div>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT (SinglePooja)
// ==========================================
const SinglePooja = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pooja, setPooja] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedPhoto, setSelectedPhoto] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from localStorage");
      }
    }
  }, []);

  const fetchSinglePooja = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`${POOJA_API}/get-pooja/${id}`);
      const data = await res.json();

      if (res.ok && data.pooja) {
        setPooja(data.pooja);
        setSelectedPhoto(getMediaUrl(data.pooja.poojaThumbnail));
      } else {
        setErrorMessage(data.message || "Pooja details not found.");
      }
    } catch (err) {
      setErrorMessage("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchSinglePooja();
  }, [fetchSinglePooja]);

  if (loading) {
    return (
      <div style={{ background: "var(--main-bg)", minHeight: "100vh", color: "var(--text-light)" }}>
        <Navbar />
        <div style={{ textAlign: "center", padding: "6rem 1rem", color: "var(--gold-bright)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⌛</div>
          Fetching sacred ritual details...
        </div>
      </div>
    );
  }

  if (errorMessage || !pooja) {
    return (
      <div style={{ background: "var(--main-bg)", minHeight: "100vh", color: "var(--text-light)" }}>
        <Navbar />
        <div style={{ maxWidth: "800px", margin: "4rem auto", padding: "2rem", background: "var(--card-bg)", borderRadius: "16px", border: "1px solid var(--gold-border)", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>⚠️</div>
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "#9b2c2c" }}>Pooja Not Found</h2>
          <p style={{ color: "var(--text-gold)", margin: "1rem 0" }}>{errorMessage || "The requested ritual does not exist."}</p>
          <button className="btn-action" onClick={() => navigate("/pooja-offerings")}>
            ← Back to All Poojas
          </button>
        </div>
      </div>
    );
  }

  const allPhotos = [
    getMediaUrl(pooja.poojaThumbnail),
    ...(pooja.poojaPhotos || []).map((p) => getMediaUrl(p)),
  ];

  return (
    <div style={{ background: "var(--main-bg)", minHeight: "100vh", color: "var(--text-light)" }}>
      <Navbar />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem" }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: "transparent", border: "none", color: "var(--saffron-gold)", fontSize: "0.9rem", cursor: "pointer", fontWeight: "600", marginBottom: "1.5rem" }}
        >
          ← Back to Pooja List
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>
          <div>
            <div
              style={{
                height: "380px",
                background: "#fffdf7",
                borderRadius: "16px",
                border: "2px solid var(--gold-border)",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(71, 45, 34, 0.42)",
                marginBottom: "1rem",
                position: "relative",
              }}
            >
              <img
                src={selectedPhoto || FALLBACK_IMAGE}
                alt={pooja.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = FALLBACK_IMAGE;
                }}
                style={{ width: "100%", height: "100%", objectFit: "cover", cursor: "pointer" }}
                onClick={() => setLightboxIndex(allPhotos.indexOf(selectedPhoto))}
              />
              <span style={{ position: "absolute", bottom: "10px", right: "10px", background: "rgba(71, 45, 34, 0.42)", color: "var(--gold-bright)", padding: "0.3rem 0.8rem", borderRadius: "6px", fontSize: "0.8rem" }}>
                🔍 Click to Expand
              </span>
            </div>

            <div style={{ display: "flex", gap: "0.8rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
              {allPhotos.map((photoUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedPhoto(photoUrl)}
                  style={{
                    width: "75px",
                    height: "75px",
                    borderRadius: "8px",
                    border: selectedPhoto === photoUrl ? "2px solid var(--gold-bright)" : "1px solid var(--gold-border)",
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    opacity: selectedPhoto === photoUrl ? 1 : 0.6,
                    transition: "all 0.2s",
                  }}
                >
                  <img src={photoUrl} alt={`Thumb ${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              {pooja.poojaCategory && (
                <span
                  style={{
                    background: "rgba(212, 175, 55, 0.15)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold-bright)",
                    padding: "0.3rem 0.8rem",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    display: "inline-block",
                    marginBottom: "0.8rem",
                  }}
                >
                  🪔 {pooja.poojaCategory.categoryName}
                </span>
              )}

              <h1 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "2.3rem", lineHeight: "1.2", marginBottom: "1rem" }}>
                {pooja.title}
              </h1>

              <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#2f6b48" }}>
                  ₹{pooja.price}
                </span>
                <span style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
                  (Inclusive of Samagri & Dakshina)
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.8rem",
                  marginBottom: "1.8rem",
                  background: "var(--card-bg)",
                  padding: "1rem",
                  borderRadius: "12px",
                  border: "1px solid var(--gold-border)",
                }}
              >
                <div style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✔️ <strong>Experienced Panditji</strong></div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✔️ <strong>Complete Samagri Provided</strong></div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✔️ <strong>Custom Muhurat Timing</strong></div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✔️ <strong>Vedic Sankalp Included</strong></div>
              </div>
            </div>

            <div>
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="btn-action"
                style={{ width: "100%", padding: "1rem", fontSize: "1.1rem", fontWeight: "700" }}
              >
                🪔 Book This Pooja Now
              </button>
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "1.4rem", marginBottom: "1rem" }}>
            📖 About This Ritual
          </h2>
          <p style={{ color: "var(--text-gold)", fontSize: "1rem", lineHeight: "1.7", whiteSpace: "pre-line" }}>
            {pooja.poojaDescription}
          </p>

          {pooja.poojaCategory?.description && (
            <div style={{ marginTop: "1.8rem", paddingTop: "1.5rem", borderTop: "1px dashed rgba(212, 175, 55, 0.3)" }}>
              <h3 style={{ color: "var(--gold-bright)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                Category Significance: {pooja.poojaCategory.categoryName}
              </h3>
              <p style={{ color: "var(--text-gold)", fontSize: "0.9rem", lineHeight: "1.5" }}>
                {pooja.poojaCategory.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* BOOK POOJA MODAL */}
      <BookPoojaModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        pooja={pooja}
        user={user}
      />

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div
          style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(71, 45, 34, 0.42)", zIndex: 4000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
          onClick={() => setLightboxIndex(null)}
        >
          <button onClick={() => setLightboxIndex(null)} style={{ position: "absolute", top: "20px", right: "20px", background: "transparent", border: "none", color: "#472d22", fontSize: "2rem", cursor: "pointer" }}>✕</button>
          <img src={allPhotos[lightboxIndex]} alt="Expanded View" style={{ maxWidth: "90vw", maxHeight: "85vh", objectFit: "contain", borderRadius: "8px", border: "1px solid var(--gold-border)" }} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default SinglePooja;