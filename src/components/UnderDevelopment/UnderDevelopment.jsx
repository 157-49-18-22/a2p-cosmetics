import React, { useState, useEffect } from 'react';
import './UnderDevelopment.css';

const UnderDevelopment = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [collectedEmails, setCollectedEmails] = useState([]);

  useEffect(() => {
    // Load existing emails from localStorage
    const saved = localStorage.getItem('a2p_subscribers');
    if (saved) setCollectedEmails(JSON.parse(saved));

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleKeyDown = (e) => {
      // Secret Key: Alt + A to see admin list
      if (e.altKey && e.key.toLowerCase() === 'a') {
        setShowAdmin(prev => !prev);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    try {
      // Submit to Formspree
      const response = await fetch('https://formspree.io/f/xjgpwyrv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          subject: 'New A2P Cosmetics Subscriber',
          message: `A new user subscribed with email: ${email}`
        })
      });

      if (response.ok) {
        // Backup: Save to localStorage
        const newEmails = [...collectedEmails, { email, date: new Date().toLocaleString() }];
        setCollectedEmails(newEmails);
        localStorage.setItem('a2p_subscribers', JSON.stringify(newEmails));
        
        setIsSubscribed(true);
        setEmail('');
      } else {
        alert("Oops! There was a problem submitting your form. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="landing-wrapper">
      {/* Admin Panel (Hidden by default, Alt+A to open) */}
      {showAdmin && (
        <div className="admin-panel-overlay">
          <div className="admin-modal">
            <div className="admin-header">
              <h3>Admin: Collected Emails</h3>
              <button onClick={() => setShowAdmin(false)}>Close</button>
            </div>
            <div className="admin-list">
              {collectedEmails.length === 0 ? (
                <p>No emails collected yet.</p>
              ) : (
                collectedEmails.map((item, index) => (
                  <div key={index} className="admin-item">
                    <span className="item-email">{item.email}</span>
                    <span className="item-date">{item.date}</span>
                  </div>
                ))
              )}
            </div>
            <button className="clear-btn" onClick={() => {
              if(window.confirm('Clear all emails from local storage?')) {
                setCollectedEmails([]);
                localStorage.removeItem('a2p_subscribers');
              }
            }}>Clear Local Logs</button>
          </div>
        </div>
      )}

      {/* Decorative Background Elements */}
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      <div className="bg-shape shape-3"></div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <img src="/A2P final logo.png" alt="A2P" className="logo-small" />
            <span>A2P COSMETICS</span>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#collections">Sneak Peek</a>
            <button className="nav-btn" onClick={() => document.querySelector('.hero-form')?.scrollIntoView({ behavior: 'smooth' })}>
              Notify Me
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text-block">
            <div className="logo-main-wrapper">
              <img 
                src="/A2P final logo.png" 
                alt="A2P Cosmetics Logo" 
                className="hero-logo"
              />
            </div>
            <span className="pre-title">Arriving Spring 2026</span>
            <h1 className="hero-title">
              Redefining <br />
              <span>Timeless Beauty</span>
            </h1>
            <p className="hero-subtitle">
              We are meticulously crafting a sanctuary for high-performance skincare and curated cosmetic elegance. 
              Our new digital flagship is currently being perfected just for you.
            </p>
            
            <div className="hero-cta-wrapper">
              {isSubscribed ? (
                <div className="success-pill">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  You're on the list! Check your inbox soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="hero-form">
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Enter your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Join Early Access'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="visual-card">
            <div className="card-inner">
              <div className="card-face">
                <div className="card-label">Pure Radiance</div>
                <div className="card-stats">Coming Soon</div>
              </div>
            </div>
            <div className="floating-badge">98% Natural</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="about">
        <div className="section-header">
          <h2>Our Philosophy</h2>
          <div className="header-line"></div>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>Organic Essentials</h3>
            <p>Sourced from the finest natural gardens to ensure pure, skin-loving results.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Radiant Science</h3>
            <p>Combining traditional wisdom with breakthrough dermatological research.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🐰</div>
            <h3>Cruelty Free</h3>
            <p>Ethics at our core. We never test on animals and follow sustainable practices.</p>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="preview-section" id="collections">
        <div className="preview-content">
          <div className="glass-teaser">
            <div className="teaser-label">Collection 01</div>
            <h3>The Dewy Glow Set</h3>
            <p>Our debut collection features skin-transforming essentials designed for the modern individual.</p>
            <div className="progress-container">
              <div className="progress-label">
                <span>Production Progress</span>
                <span>85%</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/A2P final logo.png" alt="A2P" className="footer-logo" />
            <p>Elevating beauty through conscious craft.</p>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">Pinterest</a>
            <a href="#" className="social-link">LinkedIn</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} A2P COSMETICS. ALL RIGHTS RESERVED.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UnderDevelopment;
