import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ValueProps from './components/ValueProps/ValueProps';
import ProductGallery from './components/ProductGallery/ProductGallery';
import Bestsellers from './components/Bestsellers/Bestsellers';
import CTASection from './components/CTASection/CTASection';
import AboutSection from './components/AboutSection/AboutSection';
import AdSection from './components/AdSection/AdSection';
import Footer from './components/Footer/Footer';
import './App.css';

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <ProductGallery />
        <CTASection />
        <Bestsellers />
        <AdSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
