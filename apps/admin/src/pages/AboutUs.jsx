import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const AboutUs = () => {
  return (
    <div className="about-page-container">
      {/* Embedded CSS Styles */}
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

        .about-page-container {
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

        /* Content Layout */
        .content-section {
          max-width: 1000px;
          margin: 0 auto;
          padding: 1rem 5% 4rem 5%;
        }

        .about-card {
          background: var(--card-bg);
          border: 2px solid var(--gold-border);
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 10px 30px rgba(71, 45, 34, 0.42);
          margin-bottom: 2.5rem;
        }

        .about-card h2 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.6rem;
          margin-bottom: 1rem;
        }

        .about-card p {
          color: var(--text-gold);
          font-size: 0.95rem;
          font-weight: 300;
          margin-bottom: 1.2rem;
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin: 3rem 0;
        }

        .stat-box {
          background: var(--card-bg-light);
          border: 1px solid var(--gold-border);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .stat-number {
          font-family: Cormorant Garamond, Georgia, serif;
          font-size: 2.2rem;
          color: var(--gold-bright);
          font-weight: 700;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-gold);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Values Grid */
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .value-card {
          background: #fffdf7;
          border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
        }

        .value-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .value-card h3 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .value-card p {
          font-size: 0.85rem;
          color: var(--text-gold);
          font-weight: 300;
        }

        /* Footer */
        footer.about-footer {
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
      `}</style>

      {/* Dynamic Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="page-header">
        <h1>Our Spiritual Mission</h1>
        <div className="divider">
          <span className="divider-flower">❀</span>
        </div>
        <p>Bridging ancient Sanatan traditions with modern convenience</p>
      </header>

      {/* Content Section */}
      <main className="content-section">
        {/* Story Card */}
        <section className="about-card">
          <h2>Preserving Sacred Heritage</h2>
          <p>
            PoojaDekho was founded with a single sacred vision: to make
            authentic, Vedic-compliant spiritual ceremonies accessible to
            devotees worldwide regardless of geographical barriers.
          </p>
          <p>
            We work closely with certified Gurujis trained in renowned Gurukuls
            across Varanasi, Haridwar, and South India. Every mantra recited,
            every Samagri item picked, and every ritual executed adheres
            strictly to Vedic scriptures.
          </p>
        </section>

        {/* Stats */}
        <section className="stats-grid">
          <div className="stat-box">
            <div className="stat-number">25,000+</div>
            <div className="stat-label">Poojas Completed</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">500+</div>
            <div className="stat-label">Certified Pandits</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">40+</div>
            <div className="stat-label">Countries Served</div>
          </div>
        </section>

        {/* Core Values */}
        <section className="about-card">
          <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
            Our Core Pillars
          </h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">📜</div>
              <h3>Vedic Purity</h3>
              <p>
                Every ritual is performed in complete alignment with traditional
                Shastras and authentic Vidhi.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🪔</div>
              <h3>Pure Samagri</h3>
              <p>
                We source 100% natural, unadulterated organic herbs, pure cow
                ghee, and sacred ingredients.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Devotee First</h3>
              <p>
                Transparent pricing, live streaming options, and personalized
                astrological guidance.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="about-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>PoojaDekho</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              Your trusted platform for authentic Vedic rituals, certified
              pandits, and pure samagri delivery.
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
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Info</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              📞 +91 98765 43210
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>
              ✉️ support@divinepooja.com
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} PoojaDekho Services. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;