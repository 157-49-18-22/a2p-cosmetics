import React from 'react';
import { Sparkles, Leaf, Droplets } from 'lucide-react';
import './ValueProps.css';

const ValueProps = () => {
  const props = [
    { 
      icon: <Sparkles size={32} />, 
      title: 'Premium Quality', 
      text: 'Meticulously crafted formulas using the finest natural ingredients for exceptional results.' 
    },
    { 
      icon: <Leaf size={32} />, 
      title: 'Natural Ingredients', 
      text: 'Harnessing the power of botanicals and clean formulations for healthy, radiant skin.' 
    },
    { 
      icon: <Droplets size={32} />, 
      title: 'Deep Hydration', 
      text: 'Advanced moisture-locking technology for long-lasting hydration and suppleness.' 
    },
  ];

  return (
    <section className="value-props">
      <div className="container">
        <div className="props-grid">
          {props.map((prop, idx) => (
            <div key={idx} className="prop-card">
              <div className="prop-icon-box">
                <div className="icon-inner">{prop.icon}</div>
              </div>
              <h3>{prop.title}</h3>
              <p>{prop.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
