import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { PresentationControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Lighting } from "./Lighting";
import { FloatingParticles } from "./FloatingParticles";
import { EspressoMachine } from "./EspressoMachine";
import { PastryDisplay } from "./PastryDisplay";
import { CameraRig } from "./CameraRig";
import { SCENE_CONFIG } from "../data/sceneConfig";
import { renderBudget } from "../scenePolicy";

function ContextGuard({ onFailure }) {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const lost = event => { event.preventDefault(); onFailure(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [canvas, onFailure]);
  return null;
}

export const Scene = ({ activeMenu, setActiveMenu, visible, onFailure }) => {
  const handleFocus = (config, type) => {
    setActiveMenu(type);
  };

  return (
    <Canvas
      shadows
      dpr={renderBudget.dpr}
      frameloop={visible ? 'always' : 'never'}
      camera={SCENE_CONFIG.defaultCamera}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      className="scene-canvas" aria-hidden="true"
    >
      <ContextGuard onFailure={onFailure} />
      <color attach="background" args={["#0d0a07"]} />
      <fog attach="fog" args={["#1a0e05", 8, 20]} />

      <Suspense fallback={null}>
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-0.2, 0.2]}
          azimuth={[-0.4, 0.4]}
          config={{ mass: 2, tension: 400 }}
          snap
          enabled={activeMenu === null}
        >
          <group position={[0, 0, 0]}>
            <Lighting />
            <FloatingParticles />
            <EspressoMachine onFocus={handleFocus} />
            <PastryDisplay onFocus={handleFocus} />

            {/* Floor Plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
              <planeGeometry args={[20, 20]} />
              <meshStandardMaterial color="#1a0e05" roughness={0.8} />
            </mesh>
            
            <ContactShadows 
              opacity={0.4} 
              scale={10} 
              blur={2} 
              far={10} 
              resolution={renderBudget.contactShadow}
              frames={1} 
              color="#000000" 
            />
          </group>
        </PresentationControls>

        <CameraRig activeMenu={activeMenu} />
      </Suspense>
    </Canvas>
  );
};
