import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      {/* Dramatic Background Image */}
      <div className="about-bg-overlay">
        <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=1600" alt="Botanical Contrast" />
      </div>

      <div className="container">
        <div className="about-premium-card">
          <div className="about-grid">
            <div className="about-header">
              <span className="about-tag">A2P PHILOSOPHY</span>
              <h2 className="about-main-title">The Art of Science & Nature</h2>
              <div className="about-initial-letter">A</div>
            </div>
            <div className="about-body">
              <p className="about-highlight">
                Experience the difference that A2P Cosmetics can make in your skincare and hair care routine. Transform your skin and hair with the power of science and nature today.
              </p>
              <div className="about-detailed-text">
                <p>
                  Discover a new level of beauty with A2P Cosmetics, where cutting-edge science meets the wonders of nature to unlock your true potential. Our expert team of scientists and researchers has developed a unique approach that combines the latest advancements in biotechnology with carefully selected natural ingredients.
                </p>
                <p>
                  At A2P Cosmetics, we understand that everyone's skin and hairs are unique, which is why our product range caters to a variety of skin and hair types and concerns. Whether you're looking to hydrate, brighten, or combat signs of aging, our skincare solutions are formulated to address your specific needs.
                </p>
              </div>
              <div className="about-signature-block">
                <p>Team A2P Cosmetics</p>
                <div className="sig-line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
