import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, AdaptiveDpr } from '@react-three/drei'
import DistortSphere from './DistortSphere'

/** Group that eases toward the pointer for parallax depth. */
function PointerRig({ children, intensity = 0.35 }) {
  const group = useRef(null)

  useFrame((state, delta) => {
    if (!group.current) return
    const { x, y } = state.pointer
    const k = 1 - Math.pow(0.0015, delta) // frame-rate independent lerp
    group.current.rotation.y += (x * intensity - group.current.rotation.y) * k
    group.current.rotation.x += (-y * intensity - group.current.rotation.x) * k
    group.current.position.x += (x * 0.35 - group.current.position.x) * k
    group.current.position.y += (y * 0.25 - group.current.position.y) * k
  })

  return <group ref={group}>{children}</group>
}

/**
 * Hero WebGL scene: liquid icosahedron + particle field + floating geometry.
 * Pointer parallax on desktop; simplified on small screens.
 */
export default function HeroScene({ compact = false }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.85} />
        <hemisphereLight args={['#c4b5fd', '#0e3a46', 0.7]} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} color="#e9d5ff" />
        <pointLight position={[6, 2, 4]} intensity={90} distance={18} decay={2} color="#8b5cf6" />
        <pointLight position={[-6, -3, 2]} intensity={70} distance={16} decay={2} color="#22d3ee" />
        <pointLight position={[0, -5, -4]} intensity={40} distance={14} decay={2} color="#6366f1" />

        <PointerRig intensity={compact ? 0.18 : 0.32}>
          <group position={compact ? [0, 0.4, 0] : [1.35, 0, 0]} scale={compact ? 0.72 : 1}>
            <DistortSphere />
          </group>
        </PointerRig>

        <Sparkles
          count={compact ? 70 : 160}
          scale={compact ? 7 : 10}
          size={2.2}
          speed={0.32}
          opacity={0.55}
          color="#67e8f9"
        />
        <Sparkles
          count={compact ? 40 : 90}
          scale={compact ? 8 : 12}
          size={3.2}
          speed={0.22}
          opacity={0.4}
          color="#a78bfa"
        />
        <AdaptiveDpr pixelated />
      </Suspense>
    </Canvas>
  )
}
