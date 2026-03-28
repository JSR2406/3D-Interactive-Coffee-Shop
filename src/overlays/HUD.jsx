import '../styles/hud.css';

export const HUD = ({ cartCount }) => {
  return (
    <nav className="hud-container">
      <div className="hud-logo">
        <h1>NOIR & BREW</h1>
        <p>Specialty Coffee &middot; Artisan Pastries</p>
      </div>
      
      <div className="hud-hint">
        <p>&larr; Drag to explore &middot; Click objects to discover &rarr;</p>
      </div>

      <div className="hud-cart">
        <div className="cart-icon-wrapper">
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="cart-icon"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </div>
    </nav>
  );
};
