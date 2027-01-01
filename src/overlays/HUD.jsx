import '../styles/hud.css';

export const HUD = ({ cartCount, resetCount, mode, openMenu, prefersStatic, toggleStatic, canToggle, menuOpen }) => (
  <header className="hud-container" inert={menuOpen ? "" : undefined}>
    <div className="hud-logo">
      <h1>NOIR &amp; BREW</h1>
      <p>Specialty Coffee · Artisan Pastries</p>
      <p className="demo-label">Visual demo · No real ordering or payment</p>
    </div>
    <nav className="hud-controls" aria-label="Explore sample menu">
      <button type="button" className="hud-button" id="coffee-menu-button" onClick={() => openMenu("espresso")}>Coffee</button>
      <button type="button" className="hud-button" id="pastry-menu-button" onClick={() => openMenu("pastry")}>Pastries</button>
      {canToggle && <button type="button" className="hud-button" onClick={toggleStatic}>{prefersStatic ? "Enable 3D" : "Static view"}</button>}
    </nav>
    {mode === "interactive" && <p className="hud-hint">Drag to explore, or use the menu buttons.</p>}
    <div className="hud-cart">
      <span role="status" aria-live="polite">Demo selections: {cartCount}{cartCount === 99 ? " (limit)" : ""}</span>
      <button type="button" className="hud-button" disabled={!cartCount} onClick={resetCount}>Clear</button>
    </div>
  </header>
);
