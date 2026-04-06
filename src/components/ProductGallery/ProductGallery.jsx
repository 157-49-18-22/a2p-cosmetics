import React from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import './ProductGallery.css';

const ProductGallery = () => {
  const products = [
    {
      name: 'AURÉLIA Paris',
      title: 'Ultra-Radiance Serum',
      price: '$89.00',
      oldPrice: '$120.00',
      tag: 'BESTSELLER',
      desc: 'Advanced formula for instant glow.',
      benefits: ['Age-Defying', 'Deep Hydration'],
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'LUMIÈRE Luxe',
      title: 'Hydrating Cream Cleanser',
      price: '$42.00',
      tag: 'NEW',
      desc: 'Gentle daily botanical cleanser.',
      benefits: ['Long Lasting', 'Paraben Free'],
      color: 'purple',
      image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'ESSENCE Pure',
      title: 'Ultimate Hydration Lotion',
      price: '$68.00',
      oldPrice: '$85.00',
      tag: 'BESTSELLER',
      desc: 'Deep 24-hour moisture lock.',
      benefits: ['Eco Friendly', 'Gentle Care'],
      color: 'orange',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="shop" className="product-gallery">
      <div className="container">
        <div className="section-header">
          <p className="section-label">NEW ARRIVALS</p>
          <h2 className="section-title">Discover Our Latest Collection</h2>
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
                  <div className="action-btn-circle"><Heart size={18} /></div>
                  <div className="action-btn-circle"><Eye size={18} /></div>
                  <div className="action-btn-circle"><ShoppingBag size={18} /></div>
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
        <div className="view-all">
          <button className="btn btn-dark">VIEW ALL PRODUCTS</button>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
