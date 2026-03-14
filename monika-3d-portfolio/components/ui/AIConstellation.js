import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationFrame } from 'framer-motion'

// Skill rings data - each ring orbits at a different speed/radius
const RINGS = [
  {
    radius: 115, speed: 18, color: '#9b7fd4', thickness: 1.5, opacity: 0.35,
    nodes: [
      { angle: 0,    label: 'Python',    size: 9,  color: '#9b7fd4' },
      { angle: 120,  label: 'SQL',       size: 7,  color: '#c4b5e8' },
      { angle: 240,  label: 'R',         size: 7,  color: '#9b7fd4' },
    ],
  },
  {
    radius: 168, speed: -26, color: '#e8739a', thickness: 1.2, opacity: 0.28,
    nodes: [
      { angle: 30,   label: 'LangChain', size: 10, color: '#e8739a' },
      { angle: 120,  label: 'RAG',       size: 9,  color: '#f0c2d4' },
      { angle: 210,  label: 'LoRA',      size: 7,  color: '#e8739a' },
      { angle: 300,  label: 'HuggingFace', size: 8, color: '#f0c2d4' },
    ],
  },
  {
    radius: 218, speed: 34, color: '#7fb0e8', thickness: 1, opacity: 0.22,
    nodes: [
      { angle: 15,   label: 'Kafka',     size: 9,  color: '#7fb0e8' },
      { angle: 90,   label: 'Spark',     size: 8,  color: '#b8d4f0' },
      { angle: 165,  label: 'Airflow',   size: 7,  color: '#7fb0e8' },
      { angle: 240,  label: 'Docker',    size: 9,  color: '#b8d4f0' },
      { angle: 315,  label: 'AWS',       size: 10, color: '#7fb0e8' },
    ],
  },
  {
    radius: 265, speed: -42, color: '#c4b5e8', thickness: 0.8, opacity: 0.18,
    nodes: [
      { angle: 45,   label: 'MLflow',    size: 7,  color: '#c4b5e8' },
      { angle: 135,  label: 'XGBoost',   size: 8,  color: '#9b7fd4' },
      { angle: 225,  label: 'TensorFlow',size: 8,  color: '#c4b5e8' },
      { angle: 315,  label: 'Kubernetes',size: 7,  color: '#9b7fd4' },
    ],
  },
]

const DEG = Math.PI / 180

function OrbitalRing({ ring, time }) {
  const cx = 300, cy = 300
  const rotated = time * (DEG * ring.speed / 60)

  return (
    <g>
      {/* Ring track */}
      <circle
        cx={cx} cy={cy} r={ring.radius}
        fill="none"
        stroke={ring.color}
        strokeWidth={ring.thickness}
        strokeOpacity={ring.opacity}
        strokeDasharray="4 6"
      />
      {/* Orbit nodes */}
      {ring.nodes.map((node, i) => {
        const angle = node.angle * DEG + rotated
        const x = cx + ring.radius * Math.cos(angle)
        const y = cy + ring.radius * Math.sin(angle)
        return (
          <g key={i}>
            {/* Glow aura */}
            <circle cx={x} cy={y} r={node.size * 2.2}
              fill={node.color} opacity={0.12} />
            {/* Node dot */}
            <circle cx={x} cy={y} r={node.size * 0.55}
              fill={node.color} opacity={0.9} />
            {/* Label */}
            <text
              x={x} y={y - node.size * 1.4}
              textAnchor="middle"
              fontSize="9"
              fontFamily="DM Mono, monospace"
              fill={node.color}
              opacity={0.8}
              fontWeight="500"
            >
              {node.label}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export default function AIConstellation() {
  const [time, setTime] = useState(0)
  const [hovered, setHovered] = useState(false)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    const animate = (ts) => {
      if (!startRef.current) startRef.current = ts
      setTime((ts - startRef.current) / 1000)
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const cx = 300, cy = 300

  // Central core pulse
  const corePulse = 0.5 + 0.5 * Math.sin(time * 2.5)

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: '100%', height: '100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        viewBox="0 0 600 600"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          {/* Radial glow gradient for center */}
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#9b7fd4" stopOpacity="0.6" />
            <stop offset="40%"  stopColor="#c4b5e8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#9b7fd4" stopOpacity="0" />
          </radialGradient>
          {/* Soft bg glow */}
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#f5f0ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f5f0ff" stopOpacity="0" />
          </radialGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* Background soft glow */}
        <circle cx={cx} cy={cy} r={280} fill="url(#bgGlow)" />

        {/* Orbital rings + nodes */}
        {RINGS.map((ring, i) => (
          <OrbitalRing key={i} ring={ring} time={time} />
        ))}

        {/* Connecting lines from center to nearest nodes (data flow effect) */}
        {RINGS.map((ring, ri) =>
          ring.nodes.slice(0, 1).map((node, i) => {
            const angle = node.angle * DEG + time * (DEG * ring.speed / 60)
            const x = cx + ring.radius * Math.cos(angle)
            const y = cy + ring.radius * Math.sin(angle)
            return (
              <line key={`${ri}-${i}`}
                x1={cx} y1={cy} x2={x} y2={y}
                stroke={ring.color} strokeWidth={0.6}
                strokeOpacity={0.15 + 0.1 * Math.sin(time * 2 + ri)}
                strokeDasharray="3 8"
              />
            )
          })
        )}

        {/* Central glow */}
        <circle cx={cx} cy={cy} r={55 + corePulse * 10}
          fill="url(#coreGlow)" />

        {/* Core inner rings */}
        {[38, 28, 18].map((r, i) => (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none"
            stroke="#9b7fd4"
            strokeWidth={i === 0 ? 1.5 : 0.8}
            strokeOpacity={0.3 + i * 0.1}
            strokeDasharray={i === 1 ? '3 5' : 'none'}
          />
        ))}

        {/* Central AI label */}
        <text x={cx} y={cy - 6} textAnchor="middle"
          fontSize="11" fontFamily="DM Mono, monospace"
          fill="#9b7fd4" fontWeight="500" opacity={0.9}>
          AI
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle"
          fontSize="7.5" fontFamily="DM Mono, monospace"
          fill="#8b7fa8" fontWeight="400" opacity={0.7}>
          CORE
        </text>

        {/* Floating data points (random ambient) */}
        {[...Array(18)].map((_, i) => {
          const a = (i / 18) * Math.PI * 2 + time * 0.08 * (i % 2 === 0 ? 1 : -1)
          const r = 88 + (i % 5) * 22
          const x = cx + r * Math.cos(a)
          const y = cy + r * Math.sin(a)
          const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(time * 1.4 + i * 0.8))
          return (
            <circle key={i} cx={x} cy={y} r={1.5}
              fill={['#9b7fd4','#e8739a','#7fb0e8','#c4b5e8'][i % 4]}
              opacity={twinkle * 0.6}
            />
          )
        })}
      </svg>

      {/* Corner HUD decorations */}
      <div className="absolute top-2 left-2 opacity-30">
        <div className="w-5 h-5 border-t border-l" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute top-2 right-2 opacity-30">
        <div className="w-5 h-5 border-t border-r" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute bottom-2 left-2 opacity-30">
        <div className="w-5 h-5 border-b border-l" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute bottom-2 right-2 opacity-30">
        <div className="w-5 h-5 border-b border-r" style={{ borderColor: 'var(--accent)' }} />
      </div>

      {/* Live label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#9b7fd4' }} />
        <span className="font-mono text-[0.58rem] tracking-[.18em] uppercase" style={{ color: 'var(--text-light)' }}>
          Tech Stack · Live
        </span>
      </div>
    </div>
  )
}
