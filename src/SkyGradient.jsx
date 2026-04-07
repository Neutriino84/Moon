// SkyGradient.jsx
import { useMemo } from "react";
import * as THREE from "three";


export default function SkyGradient() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        topColor: { value: new THREE.Color("#02030a") },
        midColor: { value: new THREE.Color("#0b2a5a") },
        bottomColor: { value: new THREE.Color("#4f8fd8") }
      },
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPos;
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;

        void main() {
          float h = (vPos.y + 5.0) / 10.0;
          vec3 col = mix(bottomColor, midColor, smoothstep(0.0, 0.5, h));
          col = mix(col, topColor, smoothstep(0.5, 1.0, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
  }, []);

  return (
    <mesh>
      <sphereGeometry args={[20, 32, 32]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
