import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Menu, X, ChevronRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <Wallet size={24} />
          </div>
          <span className="logo-text">Pay<span className="primary-gradient-text">X</span></span>
        </Link>

        <div className="nav-links desktop-only">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        <div className="nav-actions desktop-only">
          <Link to="/signin" className="btn-link">Sign In</Link>
          <a href="#" className="btn btn-primary">
            Get Started <ChevronRight size={18} />
          </a>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu glass-panel animate-fade-in">
          <a href="#features" className="mobile-link">Features</a>
          <a href="#how-it-works" className="mobile-link">How it Works</a>
          <a href="#pricing" className="mobile-link">Pricing</a>
          <div className="mobile-actions">
            <Link to="/signin" className="btn btn-outline" style={{ width: '100%' }}>Sign In</Link>
            <a href="#" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Get Started</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
