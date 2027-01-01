import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { SCENE_CONFIG } from "../data/sceneConfig";

export const PastryDisplay = ({ onFocus }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  useEffect(() => () => { document.body.style.cursor = ''; }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(time * 0.6 + 1.2) * 0.03;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onFocus(SCENE_CONFIG.pastryFocus, 'pastry');
  };

  return (
    <group 
      ref={meshRef} 
      position={[1.8, 0, 0]} 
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
      {/* Procedural Glass Case */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.2, 0.8]} />
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={hovered ? 0.3 : 0.15} 
          roughness={0} 
          metalness={0.1}
        />
      </mesh>

      {/* Base */}
      <mesh position={[0, -0.6, 0]} receiveShadow>
        <boxGeometry args={[1.6, 0.1, 1]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Tiers */}
      {[0.1, -0.2].map((yOffset, i) => (
        <mesh key={i} position={[0, yOffset, 0]} receiveShadow>
          <boxGeometry args={[1.3, 0.02, 0.7]} />
          <meshStandardMaterial color="#f5e6d3" opacity={0.8} transparent />
        </mesh>
      ))}

      {/* Decorative Dome */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          roughness={0}
        />
      </mesh>
    </group>
  );
};
