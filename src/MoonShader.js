import * as THREE from "three";

export const MoonShader = {
  uniforms: {
    uColor: { value: new THREE.Color("#dcdcdc") },
    uBumpStrength: { value: 1.0 }
  },

  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPos;

    void main() {
      // OIKEAT NORMAALIT (world-space)
      vNormal = normalize(normalMatrix * normal);

      // OIKEA POSITIO (object-space, jotta kraatterit eivät vääristy)
      vPos = position;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vPos;

    float crater(vec3 p, float r, float depth) {
      float d = length(p) - r;
      return smoothstep(0.05, -0.05, d) * depth;
    }

    void main() {
      // VALON SUUNTA (ylhäältä alas)
      vec3 lightDir = normalize(vec3(0.0, -1.3, 1.0));

      // NORMAALI LAMBERT
      float light = max(dot(vNormal, lightDir), 0.0);

      float c = 0.0;
      c += crater(vPos - vec3(0.3, 0.1, 0.2), 0.95, 0.4);
      c += crater(vPos - vec3(-0.2, -0.3, 0.1), 0.97, 0.35);
      c += crater(vPos - vec3(0.1, -0.1, -0.2), 0.96, 0.3);
      c += crater(vPos - vec3(0.5, 0.4, -0.3), 0.92, 0.25);
      c += crater(vPos - vec3(-0.4, 0.2, 0.5), 0.94, 0.2);
      c += crater(vPos - vec3(0.0, -0.5, 0.3), 0.88, 0.3);
      c += crater(vPos - vec3(-0.6, -0.2, -0.2), 0.90, 0.2);

      vec3 base = vec3(0.90 - c * 0.12);

      // OIKEA ALFA = 1.0
      gl_FragColor = vec4(base * light, 1.0);
    }
  `
};
