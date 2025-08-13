import { Canvas } from "@react-three/fiber";
import Experience from "./components/Experience";

function App() {
  return (
    <>
      <div id="container">
        <Canvas
          camera={{ position: [0, 0.5, 3], fov: 50 }}
          // style={{ background: "#bad57b" }}
          shadows
        >
          <Experience />
        </Canvas>
      </div>
    </>
  );
}

export default App;
