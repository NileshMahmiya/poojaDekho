import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const GiftPooja = () => {
  const navigate = useNavigate();

  const handleGiftPoojaClick = () => {
    // Flag in sessionStorage so ViewPooja page knows the user came from Gift A Pooja flow
    sessionStorage.setItem("isGiftFlow", "true");
    
    // Send user to view-pooja route
    navigate("/view-pooja");
  };

  return (
    <div className="gift-pooja-container">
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

        .gift-pooja-container {
          font-family: DM Sans, sans-serif;
          background: linear-gradient(135deg, #f8eed8 0%, #f8eed8 50%, #fffdf7 100%);
          color: var(--text-light);
          min-height: 100vh;
          line-height: 1.6;
        }

        /* Hero Header */
        .gift-hero {
          text-align: center;
          padding: 4rem 1.5rem 2.5rem 1.5rem;
          background: radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
        }

        .gift-hero-badge {
          display: inline-block;
          background: rgba(251, 191, 36, 0.15);
          border: 1px solid var(--gold-border);
          color: var(--gold-bright);
          padding: 0.4rem 1.2rem;
          border-radius: 25px;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .gift-hero h1 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 2.8rem;
          line-height: 1.2;
          margin-bottom: 1rem;
        }

        .gift-hero p {
          max-width: 750px;
          margin: 0 auto 2rem auto;
          color: var(--text-gold);
          font-size: 1.05rem;
          font-weight: 300;
        }

        .divider {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 1.5rem 0;
        }

        .divider::before, .divider::after {
          content: '';
          width: 120px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-border), transparent);
        }

        .divider-symbol {
          color: var(--saffron-gold);
          padding: 0 12px;
          font-size: 1.2rem;
        }

        /* Section Layout */
        .gift-section {
          max-width: 1150px;
          margin: 0 auto;
          padding: 2rem 1.5rem 4rem 1.5rem;
        }

        /* Why Gift Section */
        .why-gift-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.8rem;
          margin-top: 2rem;
        }

        .why-card {
          background: var(--card-bg);
          border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          transition: transform 0.3s ease, border-color 0.3s ease;
          box-shadow: 0 8px 25px rgba(71, 45, 34, 0.42);
        }

        .why-card:hover {
          transform: translateY(-5px);
          border-color: var(--gold-bright);
        }

        .why-icon {
          font-size: 2.8rem;
          margin-bottom: 1rem;
        }

        .why-card h3 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          font-size: 1.25rem;
          margin-bottom: 0.8rem;
        }

        .why-card p {
          color: var(--text-gold);
          font-size: 0.9rem;
          line-height: 1.6;
          font-weight: 300;
        }

        /* Call To Action Banner */
        .gift-cta-box {
          text-align: center;
          background: var(--card-bg);
          border: 2px solid var(--gold-border);
          border-radius: 18px;
          padding: 3.5rem 2rem;
          margin: 3.5rem 0;
          box-shadow: 0 12px 35px rgba(71, 45, 34, 0.42);
        }

        .btn-gift-main {
          padding: 1.1rem 3.5rem;
          background: linear-gradient(135deg, var(--saffron-gold) 0%, var(--saffron-orange) 100%);
          border: 2px solid var(--gold-bright);
          color: #f8eed8;
          font-family: Cormorant Garamond, Georgia, serif;
          font-weight: 800;
          font-size: 1.3rem;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4);
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
        }

        .btn-gift-main:hover {
          background: linear-gradient(135deg, var(--gold-bright) 0%, var(--saffron-gold) 100%);
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 30px rgba(251, 191, 36, 0.6);
        }

        /* How It Works Strip */
        .how-it-works-box {
          background: #fffdf7;
          border: 2px solid var(--gold-border);
          border-radius: 18px;
          padding: 2.5rem;
          margin-top: 3rem;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .step-item {
          text-align: center;
        }

        .step-num {
          width: 40px;
          height: 40px;
          background: var(--gold-bright);
          color: #000;
          font-weight: 800;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem auto;
          font-family: Cormorant Garamond, Georgia, serif;
        }

        .step-item h4 {
          font-family: Cormorant Garamond, Georgia, serif;
          color: var(--gold-bright);
          margin-bottom: 0.5rem;
        }

        .step-item p {
          font-size: 0.85rem;
          color: var(--text-gold);
          font-weight: 300;
        }

        @media (max-width: 768px) {
          .gift-hero h1 { font-size: 2rem; }
          .btn-gift-main { font-size: 1.1rem; padding: 1rem 2.2rem; }
        }
      `}</style>

      {/* Sticky Header */}
      <Navbar />

      {/* Hero Banner */}
      <header className="gift-hero">
        <span className="gift-hero-badge">🎁 Divine Sanatan Gifting</span>
        <h1>Gift A Sacred Pooja To Loved Ones</h1>
        <p>
          Beyond material gifts that fade with time, give the eternal gift of <strong>Divine Protection, Health, Prosperity, and Peace</strong>. We perform authentic Vedic Sankalps in their name and deliver sacred Prashad to their doorstep.
        </p>

        <div className="divider">
          <span className="divider-symbol">🕉️ ❀ 🕉️</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="gift-section">

        <div className="how-it-works-box">
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", textAlign: "center", fontSize: "1.8rem" }}>
            How Gift-A-Pooja Works
          </h2>

          <div className="steps-grid">
            <div className="step-item">
              <div className="step-num">1</div>
              <h4>Click Gift A Pooja</h4>
              <p>Browse through our sacred offerings and select a ritual for your loved one.</p>
            </div>

            <div className="step-item">
              <div className="step-num">2</div>
              <h4>Enter Recipient Details</h4>
              <p>Provide their Name, Phone, and address for Sankalp and Prashad delivery.</p>
            </div>

            <div className="step-item">
              <div className="step-num">3</div>
              <h4>Instant Digital Card</h4>
              <p>We dispatch a personalized digital gift card directly via WhatsApp / SMS.</p>
            </div>

            <div className="step-item">
              <div className="step-num">4</div>
              <h4>Ritual & Prashad</h4>
              <p>Panditji performs Sankalp in their name and sacred Prashad is delivered home.</p>
            </div>
          </div>
        </div>


        {/* WHY GIFT A POOJA SECTION */}
        <section style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "2rem" }}>
            Why Gift A Sacred Ritual?
          </h2>
          <p style={{ color: "var(--text-gold)", maxWidth: "700px", margin: "0.5rem auto 0 auto", fontSize: "0.95rem" }}>
            According to Vedic Shastras, invoking divine deities on behalf of someone generates <strong>Anukampa (Divine Karma)</strong> that surrounds them with protective grace.
          </p>

          <div className="why-gift-grid">
            <div className="why-card">
              <div className="why-icon">🪔</div>
              <h3>Vedic Sankalp in Their Name</h3>
              <p>Certified Panditjis recite the specific Name, Gotra, and Nakshatra of your recipient during the live ritual to direct all spiritual energy towards them.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">📦</div>
              <h3>Blessed Prashad Hamper</h3>
              <p>An auspicious hamper containing pure Cow Ghee Prashad, Dry Fruits, Energized Yantra, Kalava, and Kumkum is delivered directly to their address.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">📲</div>
              <h3>Live Streaming & Gift Card</h3>
              <p>Your recipient gets a personalized digital gift card via WhatsApp / Email along with a dedicated private video link to join the Pooja live from anywhere.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">🙏</div>
              <h3>Universal Blessings</h3>
              <p>Ideal for Birthdays, Anniversaries, New Job, Griha Pravesh, Recovery from Illness, or simply showing parents how much you care.</p>
            </div>
          </div>
        </section>

        {/* SINGLE CTA BUTTON SECTION */}
        <section className="gift-cta-box">
          <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", fontSize: "2rem", marginBottom: "0.8rem" }}>
            Ready To Bless Someone Today?
          </h2>
          <p style={{ color: "var(--text-gold)", maxWidth: "600px", margin: "0 auto 2.2rem auto", fontSize: "0.95rem" }}>
            Explore our catalog of sacred offerings and book a ritual dedicated to your loved ones.
          </p>

          <button className="btn-gift-main" onClick={handleGiftPoojaClick}>
            🎁 Gift A Pooja Now
          </button>
        </section>

       
      </main>

      {/* Footer */}
      <footer style={{ background: "var(--deep-dark)", borderTop: "2px solid var(--gold-border)", padding: "3rem 5% 1.5rem 5%", marginTop: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", marginBottom: "2rem" }}>
          <div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", marginBottom: "1rem" }}>PoojaDekho</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>Your trusted platform for authentic Vedic rituals, certified pandits, and pure samagri delivery.</p>
          </div>
          <div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", marginBottom: "1rem" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}><Link to="/view-pooja" style={{ color: "var(--text-gold)", textDecoration: "none" }}>Services</Link></li>
              <li style={{ marginBottom: "0.5rem" }}><Link to="/gift-pooja" style={{ color: "var(--text-gold)", textDecoration: "none" }}>Gift A Pooja</Link></li>
              <li style={{ marginBottom: "0.5rem" }}><Link to="/about" style={{ color: "var(--text-gold)", textDecoration: "none" }}>About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "var(--gold-bright)", marginBottom: "1rem" }}>Contact Support</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>📞 +91 98765 43210</p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-gold)" }}>✉️ support@divinepooja.com</p>
          </div>
        </div>
        <div style={{ textAlign: "center", borderTop: "1px solid rgba(212, 175, 55, 0.2)", paddingTop: "1.5rem", fontSize: "0.8rem", color: "var(--text-gold)" }}>
          &copy; {new Date().getFullYear()} PoojaDekho Services. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default GiftPooja;