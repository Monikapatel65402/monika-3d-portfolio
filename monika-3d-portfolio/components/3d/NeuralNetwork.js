import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Floating neural network nodes with animated connections
export default function NeuralNetwork({ count = 80 }) {
  const meshRef    = useRef()
  const linesRef   = useRef()
  const groupRef   = useRef()

  // Generate random node positions
  const { positions, colors } = useMemo(() => {
    const pos    = new Float32Array(count * 3)
    const cols   = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#c4b5e8'),
      new THREE.Color('#f0c2d4'),
      new THREE.Color('#b8d4f0'),
      new THREE.Color('#9b7fd4'),
    ]
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - .5) * 18
      pos[i * 3 + 1] = (Math.random() - .5) * 10
      pos[i * 3 + 2] = (Math.random() - .5) * 8
      const c = palette[Math.floor(Math.random() * palette.length)]
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: cols }
  }, [count])

  // Generate connection lines between nearby nodes
  const linePositions = useMemo(() => {
    const pts = []
    const threshold = 4.5
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i*3]   - positions[j*3]
        const dy = positions[i*3+1] - positions[j*3+1]
        const dz = positions[i*3+2] - positions[j*3+2]
        const d  = Math.sqrt(dx*dx + dy*dy + dz*dz)
        if (d < threshold) {
          pts.push(positions[i*3], positions[i*3+1], positions[i*3+2])
          pts.push(positions[j*3], positions[j*3+1], positions[j*3+2])
        }
      }
    }
    return new Float32Array(pts)
  }, [positions, count])

  // Velocities for animation
  const velocities = useMemo(() =>
    Array.from({ length: count }, () => ({
      vx: (Math.random() - .5) * .006,
      vy: (Math.random() - .5) * .006,
      vz: (Math.random() - .5) * .004,
    })), [count])

  const posArr = useMemo(() => Array.from(positions), [positions])

  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Rotate entire group slowly
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.04
      groupRef.current.rotation.x = Math.sin(t * 0.02) * 0.1
    }

    // Update node positions
    if (meshRef.current) {
      const geo = meshRef.current.geometry
      const pos = geo.attributes.position.array
      for (let i = 0; i < count; i++) {
        posArr[i*3]   += velocities[i].vx
        posArr[i*3+1] += velocities[i].vy
        posArr[i*3+2] += velocities[i].vz
        if (Math.abs(posArr[i*3])   > 9)  velocities[i].vx *= -1
        if (Math.abs(posArr[i*3+1]) > 5)  velocities[i].vy *= -1
        if (Math.abs(posArr[i*3+2]) > 4)  velocities[i].vz *= -1
        pos[i*3] = posArr[i*3]; pos[i*3+1] = posArr[i*3+1]; pos[i*3+2] = posArr[i*3+2]
      }
      geo.attributes.position.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef}>
      {/* Node spheres */}
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color"    count={count} array={colors}    itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#c4b5e8" transparent opacity={0.18} />
      </lineSegments>

      {/* Ambient glow spheres */}
      {[0, 1, 2].map(i => (
        <mesh key={i} position={[
          Math.sin(i * 2.1) * 5,
          Math.cos(i * 2.1) * 3,
          -3
        ]}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshBasicMaterial
            color={['#c4b5e8', '#f0c2d4', '#b8d4f0'][i]}
            transparent
            opacity={0.06}
          />
        </mesh>
      ))}
    </group>
  )
}
