import React from 'react';
import MITOSIS from '../assets/MITOSIS.svg'
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Side: Brand & Tagline */}
        <div className="footer-brand">
          <div className="footer-logo-section">
            {/* Replace src with your actual logo path */}
            <img src={MITOSIS} alt="Mitosis" className="footer-logo" />
            <span className="brand-name">MITOSIS</span>
          </div>
          
          <p className="footer-tagline">
            The Network for Programmable Liquidity
          </p>

          <p className="copyright-text">
            Mitosis 2025 All right reserved
          </p>
        </div>

        {/* Right Side: Navigation Columns */}
        <div className="footer-links-container">
          
          {/* Column 1: Resources */}
          <div className="footer-column">
            <h4 className="column-title">RESOURCES</h4>
            <ul className="link-list">
              <li><a href="#">Mitosis</a></li>
              <li><a href="#">Morse</a></li>
              <li><a href="#">Docs</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Github</a></li>
              <li><a href="#">Mitosis University</a></li>
            </ul>
          </div>

          {/* Column 2: Social */}
          <div className="footer-column">
            <h4 className="column-title">SOCIAL</h4>
            <ul className="link-list">
              <li><a href="#">Discord</a></li>
              <li><a href="#">Twitter (X)</a></li>
              <li><a href="#">Telegram</a></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="footer-column">
            <h4 className="column-title">LEGAL</h4>
            <ul className="link-list">
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;