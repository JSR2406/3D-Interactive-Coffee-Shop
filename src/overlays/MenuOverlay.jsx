import React, { useEffect, useRef } from 'react';
import { COFFEE_ITEMS, PASTRY_ITEMS } from '../data/coffeeMenu';
import '../styles/overlay.css';

export const MenuOverlay = ({ activeMenu, setActiveMenu, addToCart, cartFull, cartCount }) => {
  const items = activeMenu === 'espresso' ? COFFEE_ITEMS : PASTRY_ITEMS;
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  useEffect(() => {
    if (!activeMenu) return;
    closeRef.current?.focus();
    const close = event => {
      if (event.key === "Escape") setActiveMenu(null);
      if (event.key === "Tab") {
        const buttons = panelRef.current?.querySelectorAll("button:not([disabled])");
        if (!buttons?.length) return;
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    };
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('keydown', close);
      document.getElementById(activeMenu === 'espresso' ? 'coffee-menu-button' : 'pastry-menu-button')?.focus();
    };
  }, [activeMenu, setActiveMenu]);
  if (activeMenu === null) return null;

  return (
    <section className="menu-overlay open" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="menu-title">
      <div className="overlay-header">
        <h2 id="menu-title">{activeMenu === 'espresso' ? 'Signature Brews' : 'Artisan Pastries'}</h2>
        <button 
          className="close-btn" ref={closeRef} type="button" 
          onClick={() => setActiveMenu(null)}
          aria-label="Close menu"
        >&times;</button>
      </div>

      <p role="status" aria-live="polite">Demo selections: {cartCount}{cartFull ? " (limit reached)" : ""}. No real order is placed.</p>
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
                className="add-to-cart" type="button" disabled={cartFull} aria-label={"Add demo selection: " + item.name} 
                onClick={() => addToCart(item)}
              >
                Add demo selection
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
    </section>
  );
};
