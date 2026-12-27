
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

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

// ====================================
// NOISE
// ====================================

float hash(vec2 p) {
  return fract(
    sin(dot(p, vec2(127.1, 311.7))) *
    43758.5453
  );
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

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 4; i++) {
    value += noise(p) * amplitude;
    p *= 2.0;
    amplitude *= 0.5;
  }

  return value;
}

// ====================================
// ORGANIC ICE TEXTURE
// ====================================

float iceTexture(vec2 uv) {
  vec2 p = vec2(uv.x * 1.8, uv.y);

  vec2 warp = vec2(
    fbm(p * 3.5 + vec2(2.0, 7.0)),
    fbm(p * 3.5 + vec2(9.0, 3.0))
  );

  p += (warp - 0.5) * 0.65;

  float large = fbm(p * 7.0);
  float medium = fbm(p * 15.0 + 4.0);
  float small = fbm(p * 32.0 + 9.0);

  return large * 0.55 +
         medium * 0.30 +
         small * 0.15;
}

// ====================================
// AURORA GENERATOR
// ====================================

vec3 getAurora(vec2 uv, float t) {
  float atmosphere = fbm(
    vec2(
      uv.x * 3.0 + t * 0.08,
      uv.y * 3.0 - t * 0.04
    )
  );

  float warpedX =
    uv.x +
    0.045 * sin(uv.y * 5.0 + t * 0.25) +
    (atmosphere - 0.5) * 0.075;

  float arc1 =
    0.70 +
    0.075 * sin(warpedX * 5.0 + t * 0.35) +
    0.035 * sin(warpedX * 11.0 - t * 0.22);

  float arc2 =
    0.84 +
    0.045 * sin(warpedX * 7.0 - t * 0.25);

  float distance1 = uv.y - arc1;
  float distance2 = uv.y - arc2;

  float envelope1 = exp(
    -(distance1 * distance1) / 0.035
  );

  float envelope2 = exp(
    -(distance2 * distance2) / 0.022
  );

  float strandNoise = fbm(
    vec2(
      warpedX * 13.0,
      uv.y * 4.0 + t * 0.12
    )
  );

  float strands = 0.5 + 0.5 * sin(
    warpedX * 100.0 +
    strandNoise * 12.0 +
    sin(uv.y * 8.0 + t * 0.2) * 3.0
  );

  strands = pow(max(strands, 0.0), 2.2);

  float fineStrands = 0.5 + 0.5 * sin(
    warpedX * 185.0 +
    strandNoise * 18.0 -
    t * 0.18
  );

  fineStrands = pow(max(fineStrands, 0.0), 3.0);

  float curtain1 =
    envelope1 *
    (0.18 + strands * 0.72 + fineStrands * 0.18);

  float curtain2 =
    envelope2 *
    (0.15 + strands * 0.65);

  float curtain = curtain1 + curtain2 * 0.65;

  float glow = exp(
    -(distance1 * distance1) / 0.11
  ) * 0.32;

  float colourShift =
    0.5 + 0.5 * sin(warpedX * 3.5 + t * 0.12);

  vec3 green = vec3(0.08, 0.95, 0.43);
  vec3 cyan = vec3(0.025, 0.68, 0.92);
  vec3 violet = vec3(0.36, 0.16, 0.78);

  vec3 auroraColour = mix(
    green,
    cyan,
    colourShift
  );

  auroraColour = mix(
    auroraColour,
    violet,
    0.12 + 0.12 * sin(warpedX * 5.0 - t * 0.1)
  );

  float upperFade = smoothstep(0.47, 0.59, uv.y);
  float lowerFade = 1.0 - smoothstep(0.91, 0.99, uv.y);

  return auroraColour *
    (curtain + glow) *
    upperFade *
    lowerFade;
}

// ====================================
// BRIGHT TWINKLING STARS
// ====================================

vec3 getStars(vec2 uv, float t) {
  vec2 starGrid = uv * vec2(190.0, 115.0);

  vec2 cell = floor(starGrid);
  vec2 local = fract(starGrid) - 0.5;

  float randomValue = hash(cell);

  float star = step(0.990, randomValue);

  float distanceToStar = length(local);

  float starCore = 1.0 - smoothstep(
    0.008,
    0.035,
    distanceToStar
  );

  float starGlow = 1.0 - smoothstep(
    0.015,
    0.095,
    distanceToStar
  );

  float speed = 1.0 + hash(cell + 3.7) * 2.5;
  float phase = hash(cell + 8.2) * 6.2831;

  float twinkle =
    0.40 +
    0.60 * (
      0.5 + 0.5 * sin(t * speed + phase)
    );

  float visibility = smoothstep(
    0.45,
    0.55,
    uv.y
  );

  float brightness =
    star *
    twinkle *
    visibility;

  vec3 starColor =
    vec3(0.78, 0.88, 1.0) *
    starGlow *
    0.75;

  starColor +=
    vec3(0.92, 0.97, 1.0) *
    starCore *
    1.8;

  return starColor * brightness;
}

// ====================================
// MAIN SHADER
// ====================================

void main() {
  vec2 uv = vUv;

  float t = uTime * 0.20;
  float horizon = 0.39;

  // =================================
  // SKY LAYER
  // =================================

  float skyHeight = clamp(
    (uv.y - horizon) / (1.0 - horizon),
    0.0,
    1.0
  );

  vec3 skyColor = mix(
    vec3(0.025, 0.085, 0.17),
    vec3(0.004, 0.012, 0.045),
    skyHeight
  );

  float skyHorizonGlow = exp(
    -abs(uv.y - horizon) * 9.0
  );

  skyColor +=
    vec3(0.025, 0.11, 0.17) *
    skyHorizonGlow;

  // Bright twinkling stars
  skyColor += getStars(uv, uTime);

  // Aurora
  float skyVisibility = smoothstep(
    horizon + 0.015,
    horizon + 0.12,
    uv.y
  );

  skyColor +=
    getAurora(uv, t) *
    1.15 *
    skyVisibility;

  // =================================
  // LAKE LAYER
  // =================================

  float lakeDepth = clamp(
    (horizon - uv.y) / horizon,
    0.0,
    1.0
  );

  vec3 horizonIce = vec3(0.035, 0.105, 0.155);
  vec3 middleIce = vec3(0.018, 0.052, 0.085);
  vec3 foregroundIce = vec3(0.004, 0.012, 0.027);

  vec3 lakeColor = mix(
    horizonIce,
    middleIce,
    smoothstep(0.0, 0.55, lakeDepth)
  );

  lakeColor = mix(
    lakeColor,
    foregroundIce,
    smoothstep(0.48, 1.0, lakeDepth)
  );

  // Organic ice formations
  float ice = iceTexture(uv);

  float cloudyIce = smoothstep(
    0.29,
    0.73,
    ice
  );

  lakeColor +=
    vec3(0.045, 0.085, 0.105) *
    cloudyIce *
    0.65;

  // Dark translucent ice patches
  float darkIce = smoothstep(
    0.32,
    0.68,
    iceTexture(uv + vec2(0.17, 0.09))
  );

  lakeColor = mix(
    lakeColor,
    lakeColor * vec3(0.65, 0.78, 0.88),
    darkIce * 0.25
  );

  // Stationary frost
  float frostTexture = fbm(
    vec2(uv.x * 1.8, uv.y) * 65.0 + 12.0
  );

  float frost = smoothstep(
    0.66,
    0.91,
    frostTexture
  );

  lakeColor +=
    vec3(0.065, 0.105, 0.13) *
    frost *
    0.20;

  // Fine ice grain
  float grain = noise(
    vec2(uv.x * 1.8, uv.y) * 210.0
  );

  lakeColor +=
    vec3(0.025, 0.04, 0.05) *
    grain *
    0.12;

  // =================================
  // SMOOTH AURORA REFLECTION
  // =================================

  float reflectedY = mix(
    0.70,
    0.84,
    lakeDepth
  );

  float iceDistortion =
    (ice - 0.5) * 0.045;

  float secondaryDistortion =
    (
      iceTexture(uv + vec2(0.08, 0.13)) - 0.5
    ) * 0.018;

  float shimmer =
    0.0025 * sin(
      uv.x * 28.0 +
      uv.y * 45.0 +
      uTime * 0.35
    );

  vec2 reflectionUV = vec2(
    uv.x +
    iceDistortion +
    secondaryDistortion +
    shimmer,
    reflectedY
  );

  // Blend several nearby samples to soften thin strands
  vec3 reflection = vec3(0.0);

  reflection += getAurora(
    reflectionUV + vec2(0.0, -0.045), t
  ) * 1.0;

  reflection += getAurora(
    reflectionUV + vec2(0.0, -0.022), t
  ) * 2.0;

  reflection += getAurora(
    reflectionUV, t
  ) * 3.0;

  reflection += getAurora(
    reflectionUV + vec2(0.0, 0.022), t
  ) * 2.0;

  reflection += getAurora(
    reflectionUV + vec2(0.0, 0.045), t
  ) * 1.0;

  reflection /= 9.0;

  float reflectionBreakup = smoothstep(
    0.20,
    0.72,
    ice
  );

  float reflectionFade =
    1.0 - smoothstep(
      0.05,
      0.95,
      lakeDepth
    );

  float reflectionStrength = mix(
    0.95,
    0.38,
    smoothstep(0.0, 1.0, lakeDepth)
  );

  lakeColor +=
    reflection *
    reflectionBreakup *
    reflectionFade *
    reflectionStrength *
    1.35;

  // =================================
  // STAR REFLECTIONS IN THE WATER
  // =================================

  vec2 starReflectionUV = vec2(
    reflectionUV.x,
    reflectedY
  );

  vec3 reflectedStars = getStars(
    starReflectionUV,
    uTime
  );

  float starReflectionBreakup = smoothstep(
    0.30,
    0.72,
    noise(
      vec2(
        uv.x * 38.0,
        uv.y * 52.0
      ) + vec2(0.0, uTime * 0.025)
    )
  );

  float starReflectionFade =
    1.0 - smoothstep(
      0.0,
      0.90,
      lakeDepth
    );

  lakeColor +=
    reflectedStars *
    starReflectionBreakup *
    starReflectionFade *
    0.55;

  // Horizon light on ice
  float iceGlow = exp(
    -lakeDepth * 7.0
  );

  lakeColor +=
    vec3(0.025, 0.09, 0.13) *
    iceGlow;

  // Subtle ice sheen
  float iceShine = smoothstep(
    0.70,
    0.92,
    iceTexture(uv + vec2(0.11, 0.21))
  );

  lakeColor +=
    vec3(0.10, 0.17, 0.21) *
    iceShine *
    0.16;

  // =================================
  // SEAMLESS HORIZON BLENDING
  // =================================

  float horizonBlend = smoothstep(
    horizon - 0.045,
    horizon + 0.075,
    uv.y
  );

  vec3 color = mix(
    lakeColor,
    skyColor,
    horizonBlend
  );

  gl_FragColor = vec4(color, 1.0);
}
`

function AuroraScene() {
  const material = useRef()

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value =
        state.clock.elapsedTime
    }
  })

  return (
    <mesh position={[0, 0, -8]}>
      <planeGeometry args={[50, 30]} />

      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 }
        }}
      />
    </mesh>
  )
}

export default function AuroraBackground() {
  return (
    <div className="aurora-background">
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 50,
          near: 0.1,
          far: 100
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: 'low-power'
        }}
      >
        <AuroraScene />
      </Canvas>
    </div>
  )
}
