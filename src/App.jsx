import { useState, useEffect } from "react";
import { Scene } from "./components/Scene";
import { MenuOverlay } from "./overlays/MenuOverlay";
import { HUD } from "./overlays/HUD";
import "./styles/global.css";

function App() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (item) => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="app-container">
      {isLoading && (
        <div className="loading-screen">
          <div className="loading-logo">
            <span className="loading-icon">☕</span>
            <h1>NOIR & BREW</h1>
            <div className="loading-bar">
              <div className="loading-progress"></div>
            </div>
          </div>
        </div>
      )}

      <HUD cartCount={cartCount} />

      <main className="main-content">
        <Scene activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      </main>

      <MenuOverlay 
        activeMenu={activeMenu} 
        setActiveMenu={setActiveMenu} 
        addToCart={addToCart} 
      />
    </div>
  );
}

export default App;
