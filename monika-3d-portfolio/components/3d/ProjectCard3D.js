import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'

export default function ProjectCard3D({ title, emoji, color, position, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    ref.current.position.y = position[1] + Math.sin(t * 0.6 + index * 1.2) * 0.15
    ref.current.rotation.y = Math.sin(t * 0.3 + index) * 0.08
    const targetScale = hovered ? 1.06 : 1
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
  })

  return (
    <group ref={ref} position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Card body */}
      <RoundedBox args={[2.6, 1.4, 0.08]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={hovered ? 0.92 : 0.78}
          roughness={0.1}
          metalness={0.0}
        />
      </RoundedBox>

      {/* Color accent bar */}
      <RoundedBox args={[2.6, 0.06, 0.1]} radius={0.03} position={[0, 0.67, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </RoundedBox>

      {/* Title text */}
      <Text
        position={[0, 0.15, 0.06]}
        fontSize={0.145}
        maxWidth={2.3}
        textAlign="center"
        color="#1a1523"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      {/* Emoji */}
      <Text position={[0, 0.52, 0.06]} fontSize={0.28} anchorX="center" anchorY="middle">
        {emoji}
      </Text>

      {/* Glow effect when hovered */}
      {hovered && (
        <RoundedBox args={[2.65, 1.45, 0.04]} radius={0.13} smoothness={4} position={[0, 0, -0.06]}>
          <meshBasicMaterial color={color} transparent opacity={0.12} />
        </RoundedBox>
      )}
    </group>
  )
}
