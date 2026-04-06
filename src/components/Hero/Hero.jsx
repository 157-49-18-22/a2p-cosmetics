import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-top-text fade-in-up">PURE • NATURAL • LUXURIOUS</p>
        <h1 className="hero-title fade-in-up">Elevate Your Skincare Ritual</h1>
        <p className="hero-subtitle fade-in-up">
          Experience the transformative power of nature with A2P Cosmetics' premium collection of handcrafted skincare and haircare.
        </p>
        <div className="hero-buttons fade-in-up">
          <button className="btn btn-dark">SHOP NOW →</button>
          <button className="btn btn-outline">VIEW BESTSELLERS</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
