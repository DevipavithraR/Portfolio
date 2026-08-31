import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'

/**
 * Central 3D object of the hero: a liquid-metal icosahedron with a
 * distort shader, lit by violet/cyan point lights for a duotone sheen.
 */
export default function DistortSphere({ mouse }) {
  const meshRef = useRef(null)
  const innerRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.18
      meshRef.current.rotation.x = Math.sin(t * 0.24) * 0.16
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.3
      innerRef.current.rotation.z = Math.cos(t * 0.3) * 0.2
    }
  })

  return (
    <group>
      {/* outer liquid shell */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.85, 48]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#3b0f7a"
          emissiveIntensity={0.5}
          metalness={0.55}
          roughness={0.28}
          distort={0.42}
          speed={1.7}
        />
      </mesh>

      {/* wireframe core for depth */}
      <mesh ref={innerRef} scale={1.12}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.14} />
      </mesh>

      {/* orbiting ring */}
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[2.9, 0.014, 12, 120]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
        </mesh>
      </Float>

      {/* satellite glass shards */}
      <Float speed={2.2} rotationIntensity={1.4} floatIntensity={2}>
        <mesh position={[2.7, 1.15, -0.4]}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.9}
            roughness={0.22}
            emissive="#4c1d95"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[-2.55, -1.25, 0.3]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            metalness={0.85}
            roughness={0.25}
            emissive="#0e7490"
            emissiveIntensity={0.45}
          />
        </mesh>
      </Float>
      <Float speed={2.6} rotationIntensity={1.8} floatIntensity={2.4}>
        <mesh position={[-2.1, 1.55, -0.8]}>
          <torusKnotGeometry args={[0.16, 0.05, 90, 12]} />
          <meshStandardMaterial color="#a78bfa" metalness={0.9} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  )
}
