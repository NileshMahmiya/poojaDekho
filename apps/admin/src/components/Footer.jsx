import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-col">
          <h3>Divine Pooja</h3>
          <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
            Your trusted platform for authentic Vedic rituals, certified
            pandits, and pure samagri delivery.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/services">Pooja Services</a></li>
            <li><a href="#samagri">Samagri List</a></li>
            <li><a href="#gift">Gift A Pooja</a></li>
            <li><a href="#pandit">Our Pandits</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="#faq">FAQs</a></li>
            <li><a href="#terms">Terms & Privacy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Us</h3>
          <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
            📞 +91 98765 43210
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
            ✉️ support@divinepooja.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; 2026 Divine Pooja Services. All Rights Reserved. Designed with devotion.
      </div>
    </footer>
  );
};

export default Footer;