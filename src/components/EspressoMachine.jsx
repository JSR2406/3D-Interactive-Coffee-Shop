import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, MeshWobbleMaterial } from "@react-three/drei";
import { SCENE_CONFIG } from "../data/sceneConfig";

export const EspressoMachine = ({ onFocus }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Fallback if no model
  // const { scene } = useGLTF('/models/espresso_machine.glb', true) || {};

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(time * 0.8 + 0.5) * 0.04;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onFocus(SCENE_CONFIG.espressoFocus, 'espresso');
  };

  return (
    <group 
      ref={meshRef} 
      position={[-1.5, 0, 0]} 
      onClick={handleClick}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'default';
      }}
    >
      {/* Procedural fallback */}
      <mesh castShadow>
        <boxGeometry args={[1.2, 1.4, 0.7]} />
        <meshStandardMaterial 
          color={hovered ? "#3d3d3d" : "#1a1a1a"} 
          metalness={0.9} 
          roughness={0.1}
          emissive={hovered ? "#c9a84c" : "#000000"}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      
      {/* Group Head */}
      <mesh position={[0, 0.2, 0.4]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Portafilter */}
      <mesh position={[0, -0.1, 0.5]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.6]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Pressure Gauge */}
      <mesh position={[0.4, 0.4, 0.355]} castShadow>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#f5e6d3" />
      </mesh>
    </group>
  );
};
