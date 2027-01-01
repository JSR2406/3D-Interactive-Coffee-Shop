import { lazy, Suspense, useState, useEffect, useCallback, Component } from "react";
import { MenuOverlay } from "./overlays/MenuOverlay";
import { HUD } from "./overlays/HUD";
import { chooseMode, canUseWebGL, nextDemoCount } from "./scenePolicy";
import "./styles/global.css";

const Scene = lazy(() => import("./components/Scene").then(m => ({ default: m.Scene })));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function StaticScene({ message }) {
  return <section className="static-scene" aria-label="Café preview">
    <div className="static-art" aria-hidden="true">☕ <span>🥐</span></div>
    <h2>A quiet corner of Noir & Brew</h2>
    <p>{message}</p>
    <p>Choose Coffee or Pastries above to browse the sample menu.</p>
  </section>;
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [prefersStatic, setPrefersStatic] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [supportsWebGL, setSupportsWebGL] = useState(false);
  const [checked, setChecked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const failScene = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media?.matches ?? false);
    const onVisibility = () => setVisible(!document.hidden);
    sync();
    media?.addEventListener?.("change", sync);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      media?.removeEventListener?.("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!reducedMotion && !prefersStatic && !checked && !failed) {
      setSupportsWebGL(canUseWebGL(document));
      setChecked(true);
    }
  }, [reducedMotion, prefersStatic, checked, failed]);

  const mode = chooseMode({ supportsWebGL, reducedMotion, prefersStatic, failed });
  const loading = !checked && !reducedMotion && !prefersStatic && !failed;

  return <div className="app-container">
    <HUD cartCount={cartCount} resetCount={() => setCartCount(0)} mode={mode}
      menuOpen={activeMenu !== null} openMenu={setActiveMenu} prefersStatic={prefersStatic}
      toggleStatic={() => setPrefersStatic(value => !value)}
      canToggle={checked && supportsWebGL && !reducedMotion && !failed} />
    <main className="main-content" id="cafe-preview" inert={activeMenu ? "" : undefined}>
      {mode === "interactive" ? (
        <SceneBoundary onFailure={failScene}>
          <Suspense fallback={<StaticScene message="Loading optional 3D scene…" />}>
            <Scene activeMenu={activeMenu} setActiveMenu={setActiveMenu} visible={visible} onFailure={failScene} />
          </Suspense>
        </SceneBoundary>
      ) : <StaticScene message={loading ? "Checking 3D support…" : mode === "static"
        ? "Static preview — no motion or WebGL required."
        : "3D is unavailable. The full sample menu still works."} />}
    </main>
    <MenuOverlay activeMenu={activeMenu} setActiveMenu={setActiveMenu}
      addToCart={() => setCartCount(nextDemoCount)} cartCount={cartCount} cartFull={cartCount >= 99} />
  </div>;
}
