import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const handleMenuToggle = () => setMenuOpen(!menuOpen);
  const handleLinkClick = () => setMenuOpen(false);
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/logomain.png" alt="Fit & Lift Logo" />
        <span className="logo-text">FIT AND LIFT</span>
      </div>
      <button className="navbar-menu" onClick={handleMenuToggle} aria-label="Menu">
        &#9776;
      </button>
      <ul className={`navbar-links${menuOpen ? ' active' : ''}`}>
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={handleLinkClick}>Home</Link></li>
        <li><Link to="/trainers" className={location.pathname === '/trainers' ? 'active' : ''} onClick={handleLinkClick}>Trainers</Link></li>
        <li><Link to="/membership" className={location.pathname === '/membership' ? 'active' : ''} onClick={handleLinkClick}>Membership</Link></li>
        <li><Link to="/schedule" className={location.pathname === '/schedule' ? 'active' : ''} onClick={handleLinkClick}>Schedule</Link></li>
        <li><Link to="/gallery" className={location.pathname === '/gallery' ? 'active' : ''} onClick={handleLinkClick}>Gallery</Link></li>
        <li><Link to="/location" className={location.pathname === '/location' ? 'active' : ''} onClick={handleLinkClick}>Location</Link></li>
        <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={handleLinkClick}>Contact</Link></li>
      </ul>
      <Link to="/contact" className="navbar-cta" onClick={handleLinkClick}>Join Now</Link>
    </nav>
  );
}

export default Navbar;
