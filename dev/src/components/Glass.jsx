import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useControls } from "leva";

export default function Glass({ dimensions }) {
  const { scene } = useThree();
  const matRef = useRef();

  const controls = useControls("glass", {
    transmission: { value: 1, min: 0, max: 1, step: 0.01 },
    thickness: { value: 0.2, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0, min: 0, max: 1, step: 0.01 },
    metalness: { value: 0, min: 0, max: 1, step: 0.01 },
    ior: { value: 1.52, min: 0, max: 10, step: 0.01 },
    // reflectivity: { value: 1, min: 0, max: 2, step: 0.01 },
    // envMapIntensity: { value: 1, min: 0, max: 3, step: 0.1 },
    color: { value: "#ffffff" },
    attenuationColor: { value: "#88ccee" },
    attenuationDistance: { value: 1, min: 0, max: 2, step: 0.01 },
  });

  useEffect(() => {
    if (matRef.current && scene.environment) {
      matRef.current.envMap = scene.environment;
      matRef.current.envMapIntensity = controls.envMapIntensity || 1;
      matRef.current.needsUpdate = true;
    }
  }, [scene.environment, controls.envMapIntensity]);

  return (
    <mesh renderOrder={1} position={[0, dimensions.y / 2, 0]}>
      <boxGeometry args={[dimensions.x, dimensions.y, dimensions.z]} />
      <meshPhysicalMaterial
        ref={matRef}
        transmission={controls.transmission} // toujours pour la transparence
        thickness={controls.thickness} // donne de la profondeur
        roughness={controls.roughness} // un tout petit flou pour un effet réaliste
        metalness={controls.metalness}
        ior={controls.ior} // indice du verre
        transparent
        // reflectivity={controls.reflectivity} // augmente les reflets
        // envMapIntensity={1}
        color={controls.color}
        depthWrite={false}
        attenuationColor={controls.attenuationColor} // bleu très léger
        attenuationDistance={controls.attenuationDistance} // plus petit = teinte plus forte
      />
    </mesh>
  );
}
