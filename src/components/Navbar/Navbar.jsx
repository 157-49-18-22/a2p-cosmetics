import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Hamburger Menu Icon (Mobile Only) */}
        <div className="mobile-only menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>

        {/* Logo - Centered on Mobile */}
        <div className="logo">
          <img src="/A2P final logo.png" alt="A2P Cosmetics" />
        </div>

        {/* Desktop Navigation */}
        <ul className="nav-links desktop-only">
          <li><a href="#home">HOME</a></li>
          <li><a href="#shop">SHOP ALL</a></li>
          <li><a href="#cleansers">CLEANSERS</a></li>
          <li><a href="#serums">SERUMS</a></li>
          <li><a href="#moisturizers">MOISTURIZERS</a></li>
        </ul>

        {/* Right Icons */}
        <div className="nav-icons">
          <div className="search-bar desktop-only">
            <input type="text" placeholder="Search..." />
            <Search className="icon" size={20} />
          </div>
          <Search className="icon mobile-only" size={20} />
          <Heart className="icon" size={20} />
          <ShoppingBag className="icon" size={20} />
        </div>

        {/* Mobile Sidebar Menu */}
        <div className={`mobile-sidebar ${isMenuOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
             <div className="logo-small">
               <img src="/A2P final logo.png" alt="A2P Cosmetics" />
             </div>
             <X className="close-sidebar" size={28} onClick={() => setIsMenuOpen(false)} />
          </div>
          <ul className="mobile-nav-links">
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>HOME</a></li>
            <li><a href="#shop" onClick={() => setIsMenuOpen(false)}>SHOP ALL</a></li>
            <li><a href="#cleansers" onClick={() => setIsMenuOpen(false)}>CLEANSERS</a></li>
            <li><a href="#serums" onClick={() => setIsMenuOpen(false)}>SERUMS</a></li>
            <li><a href="#moisturizers" onClick={() => setIsMenuOpen(false)}>MOISTURIZERS</a></li>
          </ul>
        </div>
        
        {/* Overlay for sidebar */}
        {isMenuOpen && <div className="sidebar-overlay" onClick={() => setIsMenuOpen(false)}></div>}
      </div>
    </nav>
  );
};

export default Navbar;
