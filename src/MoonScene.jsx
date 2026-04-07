// MoonScene.jsx
import { Canvas } from "@react-three/fiber";
import SkyGradient from "./SkyGradient";
import Moon from "./Moon";
import Stars from "./Stars";

export default function MoonScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
      <SkyGradient />
      <Stars />
      <Moon />

      <directionalLight position={[0, -2, 2]} intensity={2.2} />
      <directionalLight position={[0, 2, 1]} intensity={0.25} />
    </Canvas>
  );
}
