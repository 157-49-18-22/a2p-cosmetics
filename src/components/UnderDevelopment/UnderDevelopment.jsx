import React, { useState, useEffect, useRef } from 'react';
import { 
  Leaf, 
  Droplets,
  Sparkles,
  Flower2,
  Zap,
  ChevronRight,
  Send,
  MessageCircle,
  LucideCheckCircle,
  Menu,
  X,
  ShieldCheck,
  Waves,
  Wind
} from 'lucide-react';
import './UnderDevelopment.css';

// Professional Hand-Crafted SVGs for Socials
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-1 2.1-3 2.4c1.5 1 2 2.5 1.1 4.5-1.1-1.3-2.5-2.2-4.1-2.2-2.8 0-5.1 2.3-5.1 5.1 0 .4 0 .8.1 1.2-4.2-.2-7.9-2.2-10.4-5.3-.4.7-.6 1.5-.6 2.4 0 1.7.9 3.3 2.1 4.2-.8 0-1.5-.2-2.2-.6v.1c0 2.4 1.7 4.4 3.9 4.9-.4.1-.8.2-1.3.2-.3 0-.6 0-.9-.1.6 2 2.4 3.4 4.5 3.5-1.7 1.3-3.8 2.1-6.1 2.1-.4 0-.8 0-1.2-.1 2.1 1.4 4.7 2.2 7.5 2.2 9.1 0 14-7.5 14-14 0-.2 0-.4 0-.6.9-.7 1.5-1.5 2.3-2.4z"></path>
  </svg>
);

const UnderDevelopment = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [collectedEmails, setCollectedEmails] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const ingredientsRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('a2p_subscribers');
    if (saved) setCollectedEmails(JSON.parse(saved));

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 150) el.classList.add('active');
      });
    };

    const handleKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'a') setShowAdmin(prev => !prev);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);

    try {
      const response = await fetch('https://formspree.io/f/xjgpwyrv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email })
      });

      if (response.ok) {
        const newEmails = [...collectedEmails, { email, date: new Date().toLocaleString() }];
        setCollectedEmails(newEmails);
        localStorage.setItem('a2p_subscribers', JSON.stringify(newEmails));
        setIsSubscribed(true);
        setEmail('');
      } else {
        alert("Submission failed. Re-try.");
      }
    } catch (error) {
      console.error(error);
      alert("Error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="landing-wrapper">
      {showAdmin && (
        <div className="admin-panel-overlay">
          <div className="admin-modal">
            <div className="admin-header">
              <h3>Subscribers Log</h3>
              <button onClick={() => setShowAdmin(false)}>Close</button>
            </div>
            <div className="admin-list">
              {collectedEmails.map((item, index) => (
                <div key={index} className="admin-item">
                  <span className="item-email">{item.email}</span>
                  <span className="item-date">{item.date}</span>
                </div>
              ))}
            </div>
            <button className="clear-btn" onClick={() => {
              if(window.confirm('Clear?')) {
                setCollectedEmails([]);
                localStorage.removeItem('a2p_subscribers');
              }
            }}>Clear Logs</button>
          </div>
        </div>
      )}

      <div className="silk-bg">
        <div className="silk-gradient pink"></div>
        <div className="silk-gradient gold"></div>
      </div>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo-group">
            <img src="/A2P final logo.png" alt="A2P" className="logo-main-nav" />
            <div className="brand-text-stack">
              <span className="brand-name-main">A2P COSMETICS</span>
              <span className="brand-tagline-nav">Timeless Radiance</span>
            </div>
          </div>
          
          <div className="nav-navigation-group">
            <div className="nav-links-luxury">
              <a href="#about"><span>Vision</span></a>
              <a href="#ingredients"><span>Science</span></a>
              <a href="#" className="nav-special-link"><span>Collection</span></a>
            </div>
            <button className="nav-cta-circle desktop-only" onClick={() => document.querySelector('.luxury-form')?.scrollIntoView({ behavior: 'smooth' })}>The Inner Circle</button>
            <button className="hamburger-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <div className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-content">
            <div className="mobile-nav-links">
              <a href="#about" onClick={() => setIsMenuOpen(false)}><span>Vision</span></a>
              <a href="#ingredients" onClick={() => setIsMenuOpen(false)}><span>Science</span></a>
              <a href="#" className="nav-special-link" onClick={() => setIsMenuOpen(false)}><span>Collection</span></a>
            </div>
            <button className="nav-cta-circle mobile-only" onClick={() => {
              setIsMenuOpen(false);
              document.querySelector('.luxury-form')?.scrollIntoView({ behavior: 'smooth' });
            }}>The Inner Circle</button>
            
            <div className="mobile-menu-footer">
              <div className="mobile-socials">
                <a href="#"><InstagramIcon size={24} /></a>
                <a href="#"><TwitterIcon size={24} /></a>
              </div>
              <p>© {new Date().getFullYear()} A2P COSMETICS</p>
            </div>
          </div>
        </div>
      </nav>

      <section className="hero-section" ref={heroRef}>
        <div className="hero-content reveal">
          <div className="badge-luxury">Coming Soon • 2026</div>
          <h1 className="hero-heading">Elevating <br /><span className="shimmer-text">Natural Radiance</span></h1>
          <p className="hero-paragraph">Experience the harmony of science and botanical luxury. A2P Cosmetics is a curated sanctuary where timeless elegance meets modern performance.</p>
          
          <div className="input-container-luxury">
            {isSubscribed ? (
              <div className="success-message-luxury">
                <LucideCheckCircle size={20} color="var(--primary)" /> Welcome to the circle.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="luxury-form">
                <input type="email" placeholder="Your Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button type="submit" disabled={isLoading}>
                  {isLoading ? 'Wait...' : 'Notify Me'} <ChevronRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="hero-visual-luxury reveal">
          <div className="product-showcase">
            <div className="real-product-wrapper">
              <img src="/cosmetic_hero.png" alt="A2P" className="main-product-image" />
              <div className="image-overlay-glow"></div>
            </div>
            <div className="product-base-glow"></div>
            <div className="ing-bubble bubble-1"><Leaf size={24} color="var(--primary)" /></div>
            <div className="ing-bubble bubble-2"><Droplets size={24} color="#3498db" /></div>
            <div className="ing-bubble bubble-3"><Sparkles size={20} color="#f1c40f" /></div>
          </div>
        </div>
      </section>

      <section className="story-section reveal" id="about" ref={aboutRef}>
        <div className="story-grid">
          <div className="story-text">
            <span className="section-label">The A2P Philosophy</span>
            <h2>Unlock Your <br /><i>Beauty Potential</i></h2>
            <div className="story-paragraphs">
              <p>Discover a new level of beauty with A2P Cosmetics, where cutting-edge science meets the wonders of nature. Our expert team of scientists and researchers has developed a unique approach that combines the latest advancements in biotechnology with carefully selected natural ingredients.</p>
              <p>This fusion allows us to create innovative skincare, hair care, and body care solutions that are both effective and sustainable. Whether you're looking to hydrate, brighten, or combat signs of aging, our high-performing formulas are meticulously crafted to be gentle on your skin and hair, delivering transformative results for your unique needs.</p>
              <p className="team-signature"><i>Transform your skin and hair with the power of science and nature today.</i><br /><strong>Team - A2P Cosmetics</strong></p>
            </div>
          </div>
          <div className="story-stats">
            <div className="stat-item"><span className="stat-num">Biotech</span><span className="stat-label">Innovation</span></div>
            <div className="stat-item"><span className="stat-num">Pure</span><span className="stat-label">Botanicals</span></div>
          </div>
        </div>
      </section>

      <section className="collections-section reveal">
        <div className="section-header-luxury">
          <span className="section-label">A2P Collections</span>
          <h2>Scientific <i>Elegance</i></h2>
          <p>Innovative solutions across the spectrum of beauty.</p>
        </div>
        <div className="collections-grid">
          <div className="collection-card">
            <div className="collection-visual"><ShieldCheck size={40} strokeWidth={1} /></div>
            <div className="collection-info">
              <h3>Precision Skincare</h3>
              <p>Harnessing biotechnology to hydrate, brighten, and combat signs of aging with meticulously tested formulas.</p>
            </div>
          </div>
          <div className="collection-card">
            <div className="collection-visual"><Waves size={40} strokeWidth={1} /></div>
            <div className="collection-info">
              <h3>Advanced Hair Care</h3>
              <p>Targeted solutions designed to promote hair growth and restore natural shine for every unique hair type.</p>
            </div>
          </div>
          <div className="collection-card">
            <div className="collection-visual"><Wind size={40} strokeWidth={1} /></div>
            <div className="collection-info">
              <h3>Holistic Body Care</h3>
              <p>Experience the transformation with sustainable and high-performing solutions for total body rejuvenation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ingredients-section reveal" id="ingredients" ref={ingredientsRef}>
        <div className="section-header-luxury"><h2>The Essence</h2><p>What makes us exceptional.</p></div>
        <div className="ingredients-grid">
          {[
            { name: 'Rosehip Oil', icon: <Flower2 size={32} strokeWidth={1.5} />, desc: 'Rejuvenation.' },
            { name: 'Hyaluronic', icon: <Droplets size={32} strokeWidth={1.5} />, desc: 'Moisture lock.' },
            { name: 'Pearl Powder', icon: <Sparkles size={32} strokeWidth={1.5} />, desc: 'Luminosity.' },
            { name: 'Vitamin C', icon: <Zap size={32} strokeWidth={1.5} />, desc: 'Brightening.' }
          ].map((item, id) => (
            <div className="ingredient-card" key={id}>
              <div className="ing-icon-luxury">{item.icon}</div>
              <h3>{item.name}</h3><p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer-luxury">
        <div className="footer-content-luxury">
          <div className="footer-brand-block"><img src="/A2P final logo.png" alt="A2P" className="footer-logo-luxury" /><p>Redefining Beauty.</p></div>
          <div className="footer-links-luxury">
            <div className="link-group"><h4>Social</h4><a href="#" className="footer-social-link"><InstagramIcon /> Instagram</a><a href="#" className="footer-social-link"><TwitterIcon /> Twitter</a></div>
            <div className="link-group"><h4>Company</h4><a href="#">Privacy</a><a href="#">Ethics</a></div>
          </div>
        </div>
        <div className="footer-copyright-luxury">© {new Date().getFullYear()} A2P COSMETICS.</div>
      </footer>
    </div>
  );
};

export default UnderDevelopment;
