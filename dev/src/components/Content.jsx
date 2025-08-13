import { Float } from "@react-three/drei";
import { useControls } from "leva";

export default function Content({ dimensions, glassThickness, fillRatio }) {
  const groundControls = useControls("ground", {
    color: { value: "#965d5d" },
  });

  return (
    <>
      <Float>
        <mesh position={[0, (dimensions.y * fillRatio) / 2, 0]}>
          <sphereGeometry args={[0.1, 32, 32]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      </Float>

      <mesh position={[0, (dimensions.y * 0.1) / 2 + glassThickness, 0]}>
        <boxGeometry args={[dimensions.x, dimensions.y * 0.1, dimensions.z]} />
        <meshStandardMaterial color={groundControls.color} />
      </mesh>
    </>
  );
}
