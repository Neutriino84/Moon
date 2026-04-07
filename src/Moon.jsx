// Moon.jsx
import { useRef } from "react";
import { Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MoonShader } from "./MoonShader";

export default function Moon() {
  const moonRef = useRef();

  useFrame(() => {
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Sphere ref={moonRef} args={[1, 128, 128]} position={[0, 0, 0]}>
      <shaderMaterial
        attach="material"
        uniforms={MoonShader.uniforms}
        vertexShader={MoonShader.vertexShader}
        fragmentShader={MoonShader.fragmentShader}
      />
    </Sphere>
  );
}
