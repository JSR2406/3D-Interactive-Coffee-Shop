import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PresentationControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Lighting } from "./Lighting";
import { FloatingParticles } from "./FloatingParticles";
import { EspressoMachine } from "./EspressoMachine";
import { PastryDisplay } from "./PastryDisplay";
import { CameraRig } from "./CameraRig";
import { SCENE_CONFIG } from "../data/sceneConfig";

export const Scene = ({ activeMenu, setActiveMenu }) => {
  const handleFocus = (config, type) => {
    setActiveMenu(type);
  };

  return (
    <Canvas
      shadows
      camera={SCENE_CONFIG.defaultCamera}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      className="scene-canvas"
    >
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
              resolution={256} 
              color="#000000" 
            />
          </group>
        </PresentationControls>

        <CameraRig activeMenu={activeMenu} />
      </Suspense>
    </Canvas>
  );
};
