import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Sphere } from '@react-three/drei'
import * as THREE from 'three'

const SKILL_ITEMS = [
  { label: 'Python',     color: '#9b7fd4', r: 3.8 },
  { label: 'TensorFlow', color: '#e8739a', r: 4.2 },
  { label: 'LangChain',  color: '#7fb0e8', r: 3.5 },
  { label: 'Kafka',      color: '#c4b5e8', r: 4.8 },
  { label: 'Docker',     color: '#f0c2d4', r: 3.2 },
  { label: 'AWS',        color: '#9b7fd4', r: 4.5 },
  { label: 'RAG',        color: '#e8739a', r: 3.9 },
  { label: 'PySpark',    color: '#7fb0e8', r: 4.1 },
  { label: 'MLflow',     color: '#c4b5e8', r: 3.6 },
  { label: 'XGBoost',    color: '#9b7fd4', r: 4.3 },
  { label: 'Tableau',    color: '#f0c2d4', r: 3.7 },
  { label: 'BERT',       color: '#e8739a', r: 4.6 },
]

function SkillOrb({ label, color, r, angle, speed, vertOffset }) {
  const ref = useRef()
  const textRef = useRef()

  useFrame(({ clock }) => {
    const t  = clock.elapsedTime * speed + angle
    const y  = Math.sin(t * 0.5) * 0.4 + vertOffset
    const x  = Math.cos(t) * r
    const z  = Math.sin(t) * r * 0.5
    if (ref.current) {
      ref.current.position.set(x, y, z)
    }
  })

  return (
    <group ref={ref}>
      <Sphere args={[0.22, 16, 16]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          transparent
          opacity={0.85}
          roughness={0.2}
          metalness={0.1}
        />
      </Sphere>
      <Text
        position={[0, -0.38, 0]}
        fontSize={0.18}
        color="#4a3f5c"
        anchorX="center"
        anchorY="middle"
        font="/fonts/DMMono-Regular.ttf"
      >
        {label}
      </Text>
    </group>
  )
}

export default function SkillOrbs() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.06
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#c4b5e8" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#f0c2d4" />

      {SKILL_ITEMS.map((skill, i) => (
        <SkillOrb
          key={skill.label}
          {...skill}
          angle={(i / SKILL_ITEMS.length) * Math.PI * 2}
          speed={0.25 + (i % 3) * 0.05}
          vertOffset={((i % 4) - 1.5) * 0.6}
        />
      ))}
    </group>
  )
}
