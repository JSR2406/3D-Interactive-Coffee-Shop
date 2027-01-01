import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { SCENE_CONFIG } from "../data/sceneConfig";

export const useGSAPCamera = (camera) => {
  const timeline = useRef(null);
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => () => timeline.current?.kill(), []);
  const flyTo = useCallback((target) => {
    if (!camera) return;
    if (timeline.current) timeline.current.kill();

    timeline.current = gsap.timeline({
      onUpdate: () => {
        camera.lookAt(lookAtTarget.current);
      },
    });

    timeline.current.to(camera.position, {
      x: target.position[0],
      y: target.position[1],
      z: target.position[2],
      duration: target.duration,
      ease: "power3.inOut",
    });

    if (target.lookAt) {
      timeline.current.to(lookAtTarget.current, {
        x: target.lookAt[0],
        y: target.lookAt[1],
        z: target.lookAt[2],
        duration: target.duration,
        ease: "power3.inOut",
      }, "<");
    }

    if (target.fov) {
      timeline.current.to(camera, {
        fov: target.fov,
        duration: target.duration,
        ease: "power3.inOut",
        onUpdate: () => camera.updateProjectionMatrix(),
      }, "<");
    }
  }, [camera]);

  const resetCamera = useCallback(() => {
    flyTo(SCENE_CONFIG.resetView);
  }, [flyTo]);

  return { flyTo, resetCamera };
};
