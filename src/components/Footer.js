import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <Link to="/">
            <img src={process.env.PUBLIC_URL + "/images/logo.png"} alt="CloudMosaic" className="footer-logo" />
          </Link>
          <p>Transforming businesses through cloud innovation and human expertise.</p>
          <p style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
            <i className="fas fa-phone-alt" style={{ color: 'var(--accent-color)' }}></i> +1 (720) 221-7062
          </p>
          <div className="social-links">
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
          </div>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/products">Products</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-section">
          <h4>Our Services</h4>
          <Link to="/services#cloud">Cloud Migration</Link>
          <Link to="/services#security">Security & Compliance</Link>
          <Link to="/services#hr">HR Consulting</Link>
          <Link to="/services#web">Web Development</Link>
        </div>
        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Subscribe for tech insights</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button><i className="fas fa-paper-plane"></i></button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 CloudMosaic. All Rights Reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
      </div>
    </footer>
  );
}

export default Footer;