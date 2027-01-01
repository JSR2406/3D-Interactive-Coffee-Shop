import { renderBudget } from "../scenePolicy";

export const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.55} color="#ffecd2" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[renderBudget.shadowMap, renderBudget.shadowMap]}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.8} color="#ff9f43" />
      <pointLight position={[3, 1, 3]} intensity={0.4} color="#74b9ff" />
      <hemisphereLight args={["#ffecd2", "#26160b", 0.65]} />
    </>
  );
};
