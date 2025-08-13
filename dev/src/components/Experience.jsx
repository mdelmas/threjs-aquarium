import { OrbitControls, Environment } from "@react-three/drei";
import { useControls } from "leva";

import Aquarium from "./Aquarium";

export default function Experience() {
  const { environment } = useControls({
    environment: false,
  });
  const light = useControls("light", {
    active: true,
    ambientLightIntensity: { value: 2, min: 0, max: 10, step: 0.1 },
    directionalLightIntensity: { value: 2, min: 0, max: 10, step: 0.1 },
    directionalLightPosition: { value: [2, 5, 2], min: 0, max: 10, step: 0.1 },
  });

  return (
    <>
      {/* setup */}
      <axesHelper />
      <OrbitControls target={[0, 0.5, 0]} />

      {/* light */}
      {light.active && (
        <>
          <ambientLight intensity={light.ambientLightIntensity} />
          <directionalLight
            position={light.directionalLightPosition}
            intensity={light.directionalLightIntensity}
            castShadow
          />
        </>
      )}
      {environment && <Environment preset="apartment" background={false} />}

      <Aquarium />

      {/* background */}
      {/* <mesh position={[0, 0, -10]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="offwhite" />
      </mesh> */}
    </>
  );
}
