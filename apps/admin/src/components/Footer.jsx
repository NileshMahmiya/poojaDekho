import { Link } from "react-router-dom";
import { BrandLogo, LotusDivider, MandalaWatermark } from "./BrandMark";

const Footer = () => {
  return (
    <footer style={{ position: "relative", overflow: "hidden" }}>
      <MandalaWatermark
        size={380}
        opacity={0.055}
        style={{ position: "absolute", right: -110, bottom: -110 }}
      />

      <div className="footer-grid" style={{ position: "relative", zIndex: 1 }}>
        <div className="footer-col">
          <BrandLogo tone="light" to="/" />
          <p
            style={{
              fontSize: "0.86rem",
              color: "rgba(255, 248, 233, 0.76)",
              marginTop: "0.9rem",
              lineHeight: 1.7,
              maxWidth: "300px",
            }}
          >
            Your trusted platform for authentic Vedic rituals, learned pandits,
            pure samagri checklists, and daily Panchang wisdom.
          </p>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/view-pooja">Pooja Services</Link></li>
            <li><Link to="/samagri-list">Samagri Lists</Link></li>
            <li><Link to="/gift-pooja">Gift a Pooja</Link></li>
            <li><Link to="/full-panchang">Full Panchang</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Care &amp; Support</h3>
          <ul>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
            <li><Link to="/track-booking">Track Booking</Link></li>
            <li><Link to="/login">Sign In</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <p style={{ fontSize: "0.86rem", color: "rgba(255, 248, 233, 0.78)" }}>
            Need guidance choosing a muhurat or vidhi? Reach our sewa desk.
          </p>
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.15rem",
              color: "#d7b670",
              marginTop: "0.6rem",
            }}
          >
            support@poojadekho.com
          </p>
        </div>
      </div>

      <LotusDivider tone="light" style={{ margin: "2.2rem auto 0", position: "relative", zIndex: 1 }} />

      <div className="footer-bottom" style={{ position: "relative", zIndex: 1 }}>
        <span>&copy; {new Date().getFullYear()} PoojaDekho. All rights reserved.</span>
        <span style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: "0.95rem", color: "rgba(215, 182, 112, 0.88)" }}>
          Shubham Karoti Kalyanam — May auspiciousness light every home.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
