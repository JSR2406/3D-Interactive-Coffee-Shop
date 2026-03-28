import React from 'react';
import { COFFEE_ITEMS, PASTRY_ITEMS } from '../data/coffeeMenu';
import '../styles/overlay.css';

export const MenuOverlay = ({ activeMenu, setActiveMenu, addToCart }) => {
  const items = activeMenu === 'espresso' ? COFFEE_ITEMS : PASTRY_ITEMS;
  const isOpen = activeMenu !== null;

  return (
    <div className={`menu-overlay ${isOpen ? 'open' : ''}`}>
      <div className="overlay-header">
        <h2>{activeMenu === 'espresso' ? 'Signature Brews' : 'Artisan Pastries'}</h2>
        <button 
          className="close-btn" 
          onClick={() => setActiveMenu(null)}
          aria-label="Close menu"
        >&times;</button>
      </div>

      <div className="overlay-content">
        {items.map((item, index) => (
          <div 
            key={item.id} 
            className="item-card" 
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="item-main">
              <span className="item-emoji">{item.emoji}</span>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </div>
            
            <div className="item-footer">
              <span className="price-badge">${item.price.toFixed(2)}</span>
              <button 
                className="add-to-cart" 
                onClick={() => addToCart(item)}
              >
                Add to Order
              </button>
            </div>
            
            <div className="item-tags">
              {item.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
