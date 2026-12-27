
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix *
    modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)),
        hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.22;

  // Dark frozen lake
  vec3 water = mix(
    vec3(0.003, 0.012, 0.028),
    vec3(0.025, 0.075, 0.105),
    uv.y
  );

  // Slight ice texture
  float iceTexture = noise(vec2(
    uv.x * 45.0,
    uv.y * 90.0
  ));

  water += vec3(0.035, 0.065, 0.08) *
    iceTexture * 0.12;

  // Distortion for the reflection
  float distortion =
    0.012 * sin(uv.y * 18.0 + t) +
    0.006 * sin(uv.x * 25.0 - t);

  float reflectedY = 1.0 - uv.y + distortion;

  // Recreate the same aurora pattern as the sky
  float warp = noise(vec2(
    uv.x * 4.0 + t,
    reflectedY * 3.0 - t * 0.3
  ));

  float x = uv.x
    + 0.045 * sin(reflectedY * 9.0 + t)
    + 0.025 * sin(reflectedY * 17.0 - t * 0.7)
    + (warp - 0.5) * 0.045;

  float ridge1 = 0.69
    + 0.11 * sin(x * 5.5 + t * 0.65)
    + 0.045 * sin(x * 13.0 - t * 0.8);

  float ridge2 = 0.83
    + 0.065 * sin(x * 7.0 - t * 0.55)
    + 0.035 * sin(x * 15.0 + t);

  float ridge3 = 0.57
    + 0.08 * sin(x * 6.0 + t * 0.4);

  float c1 = exp(-abs(reflectedY - ridge1) * 18.0);
  float c2 = exp(-abs(reflectedY - ridge2) * 22.0);
  float c3 = exp(-abs(reflectedY - ridge3) * 20.0);

  // Aurora light rays
  float rays = 0.55 + 0.45 *
    sin(x * 95.0 +
        sin(reflectedY * 12.0 + t) * 3.0);

  float detail = 0.7 + 0.3 *
    noise(vec2(x * 28.0, reflectedY * 9.0 - t));

  float curtains =
    (c1 + c2 * 0.75 + c3 * 0.55) *
    rays * detail;

  // Aurora colours
  vec3 green = vec3(0.06, 1.0, 0.38);
  vec3 cyan = vec3(0.02, 0.8, 0.95);
  vec3 violet = vec3(0.38, 0.12, 0.85);

  float colourShift = 0.5 + 0.5 *
    sin(x * 4.0 + t * 0.25);

  vec3 aurora = mix(green, cyan, colourShift);

  aurora = mix(
    aurora,
    violet,
    0.18 + 0.12 * sin(x * 8.0 - t * 0.2)
  );

  // Reflection shimmer
  float shimmer = 0.72 + 0.28 *
    sin(uv.x * 55.0 + uv.y * 35.0 + t * 2.0);

  float reflectionStrength =
    curtains * shimmer * 0.48;

  water += aurora * reflectionStrength;

  gl_FragColor = vec4(water, 1.0);
}
`

function FrozenLake({ timeRef }) {
  const material = useRef()

  useFrame(() => {
    if (material.current && timeRef.current) {
      material.current.uniforms.uTime.value =
        timeRef.current.value
    }
  })

  return (
    <mesh
      position={[0, -3.8, -1]}
      rotation={[-0.18, 0, 0]}
    >
      <planeGeometry args={[30, 13, 1, 1]} />

      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 }
        }}
        side={2}
      />
    </mesh>
  )
}

export default function Landscape({ timeRef }) {
  return <FrozenLake timeRef={timeRef} />
}
