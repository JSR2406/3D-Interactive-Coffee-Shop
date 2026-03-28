import { Environment } from "@react-three/drei";

export const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.3} color="#ffecd2" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.8} color="#ff9f43" />
      <pointLight position={[3, 1, 3]} intensity={0.4} color="#74b9ff" />
      <Environment preset="city" background={false} />
    </>
  );
};
