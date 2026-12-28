import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    queryType: "Pandit Availability",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg({ text: "", type: "" });

    try {
      const res = await axios.post(`${API_BASE_URL}/contact/add-enquiry`, {
        fullName: formData.fullName.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim().toLowerCase(),
        queryType: formData.queryType,
        message: formData.message.trim(),
      });

      setResponseMsg({
        text: res.data.message || "Consultation request received! Our Acharya will reach out to you shortly.",
        type: "success",
      });

      // Reset form on success
      setFormData({
        fullName: "",
        mobile: "",
        email: "",
        queryType: "Pandit Availability",
        message: "",
      });
    } catch (err) {
      setResponseMsg({
        text: err.response?.data?.message || "Failed to submit request. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page-container">
      {/* Embedded Component CSS */}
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
          --card-bg-light: #f8eed8;
          --text-gold: #5a3e31;
          --text-light: #472d22;
        }

        .contact-page-container {
          font-family: DM Sans, sans-serif;
          background: linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%);
          color: var(--text-light);
          min-height: 100vh;
          line-height: 1.6;
        }

        /* Page Header */
        .page-header {
          text-align: center;
          padding: 3.5rem 1rem 2rem 1rem;
        }

        .page-header h1 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 2.5rem;
        }

        .divider {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0.8rem 0;
        }

        .divider::before,
        .divider::after {
          content: '';
          width: 100px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-border), transparent);
        }

        .divider-flower {
          color: var(--saffron-gold);
          padding: 0 10px;
          font-size: 0.8rem;
        }

        /* Contact Grid Layout */
        .contact-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 1rem 5% 5rem 5%;
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 2.5rem;
        }

        .contact-info-card {
          background: var(--card-bg);
          border: 2px solid var(--gold-border);
          border-radius: 16px;
          padding: 2.2rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .contact-icon {
          font-size: 1.5rem;
          background: rgba(245, 158, 11, 0.15);
          border: 1px solid var(--saffron-gold);
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-text h4 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.05rem;
        }

        .contact-text p {
          color: var(--text-gold);
          font-size: 0.88rem;
          font-weight: 300;
        }

        .why-consult-box {
          border-top: 1px dashed rgba(212, 175, 55, 0.3);
          padding-top: 1.2rem;
          margin-top: 0.5rem;
        }

        .why-consult-box h3 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.1rem;
          margin-bottom: 0.8rem;
        }

        .why-list {
          list-style: none;
          padding: 0;
        }

        .why-list li {
          color: var(--text-gold);
          font-size: 0.85rem;
          margin-bottom: 0.6rem;
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }

        /* Contact Form */
        .contact-form-card {
          background: var(--card-bg);
          border: 2px solid var(--gold-border);
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
        }

        .contact-form-card h2 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-group label {
          display: block;
          font-size: 0.85rem;
          color: var(--text-gold);
          margin-bottom: 0.4rem;
        }

        .input-container input,
        .input-container textarea,
        .input-container select {
          width: 100%;
          padding: 0.75rem 1rem;
          background-color: #fffdf7;
          border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 8px;
          color: var(--text-light);
          font-size: 0.95rem;
          font-family: DM Sans, sans-serif;
          transition: all 0.3s ease;
          outline: none;
        }

        .input-container select option {
          background: var(--secondary-maroon);
          color: var(--text-light);
        }

        .input-container input:focus,
        .input-container textarea:focus,
        .input-container select:focus {
          border-color: var(--gold-bright);
          box-shadow: 0 0 8px rgba(251, 191, 36, 0.3);
        }

        .btn-submit {
          width: 100%;
          padding: 0.85rem;
          margin-top: 0.5rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, var(--saffron-orange) 100%);
          border: 1px solid var(--gold-bright);
          border-radius: 8px;
          color: #f8eed8;
          font-family: Cormorant Garamond, Georgia, serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-submit:hover:not(:disabled) {
          background: linear-gradient(135deg, var(--gold-bright) 0%, var(--saffron-gold) 100%);
          transform: translateY(-2px);
        }

        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .alert-box {
          padding: 0.8rem;
          border-radius: 8px;
          margin-bottom: 1.2rem;
          font-size: 0.88rem;
          text-align: center;
        }

        .alert-box.success {
          background: rgba(74, 222, 128, 0.15);
          border: 1px solid #2f6b48;
          color: #2f6b48;
        }

        .alert-box.error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid #9b2c2c;
          color: #9b2c2c;
        }

        /* Footer */
        footer.contact-footer {
          background: var(--deep-dark);
          border-top: 2px solid var(--gold-border);
          padding: 3rem 5% 1.5rem 5%;
        }

        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2.5rem;
          margin-bottom: 2rem;
        }

        .footer-col h3 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }

        .footer-col ul {
          list-style: none;
        }

        .footer-col ul li {
          margin-bottom: 0.6rem;
        }

        .footer-col ul li a {
          color: var(--text-gold);
          text-decoration: none;
          font-size: 0.88rem;
        }

        .footer-bottom {
          text-align: center;
          border-top: 1px solid rgba(212, 175, 55, 0.2);
          padding-top: 1.5rem;
          font-size: 0.8rem;
          color: var(--text-gold);
        }

        @media (max-width: 850px) {
          .contact-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Reusable Auth-Aware Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="page-header">
        <h1>Consult A PanditJi</h1>
        <div className="divider">
          <span className="divider-flower">❀</span>
        </div>
        <p>Get personalized astrological guidance, Muhurat selection, and ritual advice from verified Vedic Acharyas.</p>
      </header>

      {/* Main Section Grid */}
      <main className="contact-container">
        {/* Left Side Consultation Info & Benefits Card */}
        <div className="contact-info-card">
          <div className="contact-item">
            <div className="contact-icon">🛕</div>
            <div className="contact-text">
              <h4>Direct Acharya Guidance</h4>
              <p>Speak directly with senior Gurujis trained in Karmakanda & Vedic Shastras.</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div className="contact-text">
              <h4>Helpline Support</h4>
              <p>+91 98765 43210 / +91 11 2345 6789</p>
              <p style={{ fontSize: "0.78rem", opacity: 0.8 }}>Mon-Sun: 6:00 AM - 9:00 PM IST</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div className="contact-text">
              <h4>Email Consultation</h4>
              <p>support@divinepooja.com</p>
            </div>
          </div>

          {/* WHY CONSULT A PANDITJI SECTION */}
          <div className="why-consult-box">
            <h3>Why Consult Our PanditJis?</h3>
            <ul className="why-list">
              <li>
                <span>✨</span>
                <span><strong>Personalized Nakshatra & Gotra Analysis:</strong> Identify exact rituals tailored to your birth chart and planetary positions.</span>
              </li>
              <li>
                <span>✨</span>
                <span><strong>Accurate Shastrik Muhurat:</strong> Find auspicious dates for Weddings, Griha Pravesh, Business Launch, and Namakaran.</span>
              </li>
              <li>
                <span>✨</span>
                <span><strong>Dosha Remedies:</strong> Get authentic guidance for Kaal Sarp, Rahu-Ketu, Shani Sade Sati, or Mangal Dosha Nivarana.</span>
              </li>
              <li>
                <span>✨</span>
                <span><strong>Samagri & Vidhi Advice:</strong> Understand necessary ritual ingredients and preparation steps before performing any Pooja.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side Form Card */}
        <div className="contact-form-card">
          <h2>Request A Call Back</h2>

          {responseMsg.text && (
            <div className={`alert-box ${responseMsg.type}`}>
              {responseMsg.type === "success" ? "✅ " : "⚠️ "}
              {responseMsg.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <div className="input-container">
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Ramesh Sharma"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="mobile">Mobile Number *</label>
              <div className="input-container">
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <div className="input-container">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="queryType">Consultation Topic *</label>
              <div className="input-container">
                <select
                  id="queryType"
                  name="queryType"
                  value={formData.queryType}
                  onChange={handleChange}
                >
                  <option value="Pandit Availability">Pandit Availability & Booking</option>
                  <option value="Muhurat / Panchang Question">Muhurat / Panchang Selection</option>
                  <option value="Pooja Booking Inquiry">Pooja Vidhi Consultation</option>
                  <option value="Samagri Package Query">Dosha Remedy / Astrological Question</option>
                  <option value="Other">Other Query</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Consultation Details *</label>
              <div className="input-container">
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your query, preferred consultation time, or specific ritual questions..."
                  required
                ></textarea>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Submitting Request..." : "Request PanditJi Call Back"}
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>PoojaDekho</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Your trusted platform for authentic Vedic rituals, certified pandits, and pure samagri delivery.
            </p>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/view-pooja">Services</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Consult PanditJi</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Info</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>📞 +91 98765 43210</p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✉️ support@divinepooja.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} PoojaDekho Services. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default ContactUs;