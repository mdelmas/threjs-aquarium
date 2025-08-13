import { useControls } from "leva";

import Glass from "./Glass";
import Water from "./Water";
import Content from "./Content";

export default function Aquarium() {
  const controls = useControls("aquarium", {
    fillRatio: { value: 0.8, min: 0, max: 1, step: 0.01 },
    thickness: { value: 0.05, min: 0, max: 0.1, step: 0.001 },
    dimensions: { value: { x: 2, y: 1, z: 1 }, min: 0, max: 5, step: 0.01 },
  });

  const innerDimensions = {
    x: controls.dimensions.x - controls.thickness * 2,
    y: controls.dimensions.y - controls.thickness * 2,
    z: controls.dimensions.z - controls.thickness * 2,
  };

  return (
    <>
      <Glass dimensions={controls.dimensions} />
      <Water
        dimensions={innerDimensions}
        glassThickness={controls.thickness}
        fillRatio={controls.fillRatio}
      />
      <Content
        dimensions={innerDimensions}
        glassThickness={controls.thickness}
        fillRatio={controls.fillRatio}
      />
    </>
  );
}
