import { useControls } from "leva";
import * as THREE from "three";

export default function Water({ dimensions, glassThickness, fillRatio }) {
  console.log(dimensions);
  const controls = useControls("water", {
    transmission: { value: 1, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.05, min: 0, max: 1, step: 0.01 },
    thickness: { value: 0.2, min: 0, max: 1, step: 0.01 },
    ior: { value: 1.33, min: 0, max: 10, step: 0.01 },
    // color: { value: "#ffffff" },
    attenuationDistance: { value: 0.2, min: 0, max: 2, step: 0.01 },
    attenuationColor: { value: "#88ccee" },
    reflectivity: { value: 0.1, min: 0, max: 1, step: 0.01 },
    clearCoat: { value: 1, min: 0, max: 2, step: 0.01 },
    clearCoatRoughness: { value: 0, min: 0, max: 1, step: 0.01 },
  });

  const waterHeight = dimensions.y * fillRatio;
  console.log(waterHeight);

  return (
    <mesh
      renderOrder={0}
      position={[0, waterHeight / 2 + glassThickness, 0]}
      // position={[0, -dimensions[1] * 0.2 + glassThickness * 3, 0]}
    >
      <boxGeometry args={[dimensions.x, waterHeight, dimensions.z]} />
      <meshPhysicalMaterial
        transmission={controls.transmission}
        roughness={controls.roughness}
        thickness={controls.thickness}
        ior={controls.ior} // eau
        // color={controls.color}
        attenuationDistance={controls.attenuationDistance}
        attenuationColor={controls.attenuationColor}
        reflectivity={controls.reflectivity}
        clearCoat={controls.clearCoat}
        clearCoatRoughness={controls.clearCoatRoughness}
        depthWrite={false}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
