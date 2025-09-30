import React from 'react';
import './Footer.css';
import { FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-logo">
        <img src="/logomain.png" alt="Fit & Lift Logo" />
        <span className="footer-brand">Fit & Lift</span>
      </div>
      <div className="footer-links">
        <a href="/" className="footer-link">Home</a>
        <a href="/trainers" className="footer-link">Trainers</a>
        <a href="/schedule" className="footer-link">Schedule</a>
        <a href="/gallery" className="footer-link">Gallery</a>
        <a href="/location" className="footer-link">Location</a>
      </div>
      <div className="footer-contact">
        <span>Phone: <a href="tel:+917002439401">+91 7002439401</a></span>
        <span>WhatsApp: <a href="https://wa.me/7002439401" target="_blank" rel="noopener noreferrer">Chat Now</a></span>
      </div>
      <div className="footer-socials">
        <a href="https://instagram.com/fitlift" target="_blank" rel="noopener noreferrer" className="footer-social-link">
          <FaInstagram className="footer-social-icon" />
          Instagram
        </a>
        <a href="https://facebook.com/fitlift" target="_blank" rel="noopener noreferrer" className="footer-social-link">
          <FaFacebook className="footer-social-icon" />
          Facebook
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>&copy; {new Date().getFullYear()} Fit & Lift. All rights reserved.</span>
    </div>
  </footer>
);

export default Footer;
