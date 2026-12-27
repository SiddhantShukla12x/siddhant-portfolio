
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'

function GyroscopeCore() {
  const outerRing = useRef()
  const middleRing = useRef()
  const innerRing = useRef()
  const core = useRef()
  const orbit = useRef()
  const energyRing = useRef()

  useFrame((state, delta) => {
    if (outerRing.current) {
      outerRing.current.rotation.y += delta * 0.22
      outerRing.current.rotation.x += delta * 0.12
    }

    if (middleRing.current) {
      middleRing.current.rotation.x -= delta * 0.3
      middleRing.current.rotation.z += delta * 0.18
    }

    if (innerRing.current) {
      innerRing.current.rotation.y -= delta * 0.4
      innerRing.current.rotation.z += delta * 0.2
    }

    if (orbit.current) {
      orbit.current.rotation.y += delta * 0.55
      orbit.current.rotation.x += delta * 0.15
    }

    if (energyRing.current) {
      energyRing.current.rotation.z -= delta * 0.3
    }

    if (core.current) {
      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 2) * 0.09

      core.current.scale.setScalar(pulse)
    }
  })

  return (
    <Float
  speed={1.2}
  rotationIntensity={0.12}
  floatIntensity={0.12}
>
  <group position={[0, 0.55, 0]} scale={0.78}>
        {/* Outer cyan orbital ring */}
        <mesh ref={outerRing}>
          <torusGeometry args={[1.85, 0.026, 16, 120]} />
          <meshBasicMaterial
            color="#67e8f9"
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* Purple orbital ring */}
        <mesh
          ref={middleRing}
          rotation={[Math.PI / 2.5, 0, 0]}
        >
          <torusGeometry args={[1.85, 0.026, 16, 120]} />
          <meshBasicMaterial
            color="#c084fc"
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* Inner cyan ring */}
        <mesh
          ref={innerRing}
          rotation={[0, 0, Math.PI / 3]}
        >
          <torusGeometry args={[0.92, 0.016, 12, 120]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Additional energy ring */}
        <mesh
          ref={energyRing}
          rotation={[Math.PI / 3, Math.PI / 4, 0]}
        >
          <torusGeometry args={[1.75, 0.009, 8, 120]} />
          <meshBasicMaterial
            color="#a78bfa"
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Detailed holographic core */}
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[0.42, 2]} />
            <meshBasicMaterial
              color="#c4b5fd"
              wireframe
              transparent
              opacity={0.9}
            />
          </mesh>

          <mesh>
            <octahedronGeometry args={[0.25, 1]} />
            <meshBasicMaterial
              color="#67e8f9"
              wireframe
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Central energy source */}
          <mesh>
            <sphereGeometry args={[0.105, 24, 24]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Orbiting energy nodes */}
        <group ref={orbit}>
          {[0, 1, 2, 3].map((item) => {
            const angle = (item / 4) * Math.PI * 2

            return (
              <mesh
                key={item}
                position={[
                  Math.cos(angle) * 1.45,
                  Math.sin(angle) * 0.65,
                  0
                ]}
              >
                <sphereGeometry args={[0.045, 16, 16]} />
                <meshBasicMaterial
                  color={item % 2 === 0 ? '#67e8f9' : '#c084fc'}
                />
              </mesh>
            )
          })}
        </group>
      </group>
    </Float>
  )
}

export default function HolographicGyroscope() {
  return (
    <div className="gyroscope-container">
      <div className="holo-panel">

        {/* Panel Header */}
        <div className="holo-header">
          <span>HOLOGRAPHIC CORE</span>
          <span className="holo-status">
            <i></i> SYSTEM ONLINE
          </span>
        </div>

        {/* Background Grid */}
        <div className="holo-grid"></div>

        {/* 3D Hologram */}
        <div className="holo-canvas">
          <Canvas
            camera={{ position: [0, 0, 6.5], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
          >
            <GyroscopeCore />

            <Sparkles
              count={65}
              scale={4.5}
              size={2}
              speed={0.2}
              color="#a78bfa"
              opacity={0.8}
            />

            <Sparkles
              count={35}
              scale={3.5}
              size={1.5}
              speed={0.12}
              color="#67e8f9"
              opacity={0.7}
            />
          </Canvas>
        </div>

        {/* Moving Scanner */}
        <div className="holo-scanner">
          <div className="holo-scanline"></div>
        </div>

        {/* Corner Details */}
        <div className="holo-corner top-left"></div>
        <div className="holo-corner top-right"></div>
        <div className="holo-corner bottom-left"></div>
        <div className="holo-corner bottom-right"></div>

        {/* Panel Footer */}
        <div className="holo-footer">
          <span>PROJECT: SIDDHANT</span>
          <span>CORE.ACTIVE</span>
        </div>

      </div>
    </div>
  )
}
