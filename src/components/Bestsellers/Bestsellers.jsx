import React from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import './Bestsellers.css';

const Bestsellers = () => {
  const products = [
    {
      name: 'VADNE Paris',
      title: 'Radiant Glow Serum',
      price: '$89.00',
      oldPrice: '$120.00',
      tag: 'BESTSELLER',
      desc: 'Top-rated brightening complex.',
      benefits: ['Instant Glow', 'Vitamin C+'],
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'BANNE Luxe',
      title: 'Ultimate Hydration Lotion',
      price: '$68.00',
      oldPrice: '$85.00',
      tag: 'BESTSELLER',
      desc: 'Best-selling moisture lock.',
      benefits: ['All Day Dew', 'SPF 30+'],
      color: 'purple',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'NÉCESSAIRE Pure',
      title: 'Rejuvenating Night Cream',
      price: '$75.00',
      tag: 'BESTSELLER',
      desc: 'Expert overnight recovery.',
      benefits: ['Repairing', 'Silky Smooth'],
      color: 'orange',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'ACT+ACRE Luxe',
      title: 'Vitamin C Serum',
      price: '$92.00',
      tag: 'BESTSELLER',
      desc: 'Premium citrus brightening.',
      benefits: ['Radiance', 'Fine Lines'],
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section className="bestsellers">
      <div className="container">
        <div className="section-header">
          <p className="section-label">CUSTOMER FAVORITES</p>
          <h2 className="section-title">Our Bestsellers</h2>
        </div>
        <div className="gradient-grid">
          {products.map((product, idx) => (
            <div key={idx} className="gradient-card">
              <div className={`card-top ${product.color}`}>
                <span className="price-badge">{product.price}</span>
                <div className="img-container">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="bg-decor-1"></div>
                <div className="bg-decor-2"></div>
                {product.tag && <span className="product-tag">{product.tag}</span>}
                {/* Real Icons for hover actions */}
                <div className="product-actions-floating">
                  <div className="action-btn-circle"><Heart size={16} /></div>
                  <div className="action-btn-circle"><Eye size={16} /></div>
                  <div className="action-btn-circle"><ShoppingBag size={16} /></div>
                </div>
              </div>
              <div className="card-bottom">
                <div className="info-main">
                  <h4 className="prod-name">{product.name}</h4>
                  <p className="prod-desc">{product.desc}</p>
                  <div className="prod-rating">⭐⭐⭐⭐⭐</div>
                </div>
                <div className="info-side">
                  <h5 className="side-title">KEY BENEFITS</h5>
                  <ul>
                    {product.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
                <div className="card-footer">
                  <button className="add-btn">ADD TO CART</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
