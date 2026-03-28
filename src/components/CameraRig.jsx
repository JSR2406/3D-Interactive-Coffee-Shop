import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useGSAPCamera } from "../hooks/useGSAPCamera";
import { SCENE_CONFIG } from "../data/sceneConfig";

export const CameraRig = ({ activeMenu }) => {
  const { camera } = useThree();
  const { flyTo, resetCamera } = useGSAPCamera(camera);

  useEffect(() => {
    if (activeMenu === 'espresso') {
      flyTo(SCENE_CONFIG.espressoFocus);
    } else if (activeMenu === 'pastry') {
      flyTo(SCENE_CONFIG.pastryFocus);
    } else if (activeMenu === null) {
      resetCamera();
    }
  }, [activeMenu, flyTo, resetCamera]);

  return null;
};
