import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const AXES = [
  { label: 'ML / AI',        value: 95, color: '#9b7fd4' },
  { label: 'LLMs & RAG',     value: 90, color: '#e8739a' },
  { label: 'Data Eng.',      value: 85, color: '#7fb0e8' },
  { label: 'Cloud / MLOps',  value: 88, color: '#c4b5e8' },
  { label: 'Deep Learning',  value: 87, color: '#f0c2d4' },
  { label: 'Visualization',  value: 92, color: '#9b7fd4' },
]

function polarToXY(angle, r, cx, cy) {
  return {
    x: cx + r * Math.cos(angle - Math.PI / 2),
    y: cy + r * Math.sin(angle - Math.PI / 2),
  }
}

export default function SkillRadar() {
  const [hovered, setHovered] = useState(null)
  const [animated, setAnimated] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3, onChange: v => v && setAnimated(true) })

  const cx = 180, cy = 170, maxR = 130
  const n = AXES.length
  const step = (Math.PI * 2) / n
  const rings = [20, 40, 60, 80, 100]

  // Build polygon points for the skill shape
  const skillPoints = AXES.map((ax, i) => {
    const r = (ax.value / 100) * maxR * (animated ? 1 : 0)
    return polarToXY(step * i, r, cx, cy)
  })
  const polyStr = skillPoints.map(p => `${p.x},${p.y}`).join(' ')

  return (
    <div ref={ref} className="glass rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8 mb-10"
      style={{ border: '1px solid var(--glass-border)' }}>

      {/* SVG Radar */}
      <div className="flex-shrink-0">
        <svg width="360" height="340" viewBox="0 0 360 340" style={{ overflow: 'visible' }}>
          {/* Rings */}
          {rings.map(pct => {
            const r = (pct / 100) * maxR
            const pts = Array.from({ length: n }, (_, i) => {
              const p = polarToXY(step * i, r, cx, cy)
              return `${p.x},${p.y}`
            }).join(' ')
            return (
              <polygon key={pct} points={pts}
                fill="none" stroke="rgba(196,181,232,0.2)" strokeWidth="1" />
            )
          })}

          {/* Axis lines */}
          {AXES.map((ax, i) => {
            const end = polarToXY(step * i, maxR, cx, cy)
            return (
              <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y}
                stroke="rgba(196,181,232,0.25)" strokeWidth="1" />
            )
          })}

          {/* Skill polygon */}
          <motion.polygon
            points={polyStr}
            fill="rgba(155,127,212,0.15)"
            stroke="#9b7fd4"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={animated ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Axis dots + labels */}
          {AXES.map((ax, i) => {
            const r = (ax.value / 100) * maxR
            const pt  = polarToXY(step * i, r, cx, cy)
            const lpt = polarToXY(step * i, maxR + 22, cx, cy)
            const isHov = hovered === i
            return (
              <g key={i}>
                {/* Animated dot */}
                <motion.circle
                  cx={pt.x} cy={pt.y} r={isHov ? 7 : 5}
                  fill={ax.color}
                  stroke="white" strokeWidth="1.5"
                  initial={{ r: 0 }}
                  animate={animated ? { r: isHov ? 7 : 5 } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor: 'pointer' }}
                />
                {/* Glow on hover */}
                {isHov && (
                  <circle cx={pt.x} cy={pt.y} r={14}
                    fill={ax.color} opacity={0.15} />
                )}
                {/* Label */}
                <text x={lpt.x} y={lpt.y}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize="10" fontFamily="DM Mono, monospace"
                  fill={isHov ? ax.color : 'rgba(74,63,92,0.7)'}
                  fontWeight={isHov ? '600' : '400'}
                >
                  {ax.label}
                </text>
                {/* Value bubble on hover */}
                {isHov && (
                  <g>
                    <rect x={pt.x - 18} y={pt.y - 28} width="36" height="18" rx="9"
                      fill={ax.color} opacity={0.9} />
                    <text x={pt.x} y={pt.y - 18} textAnchor="middle" dominantBaseline="middle"
                      fontSize="10" fontFamily="DM Mono, monospace" fill="white" fontWeight="600">
                      {ax.value}%
                    </text>
                  </g>
                )}
              </g>
            )
          })}

          {/* Center label */}
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle"
            fontSize="9" fontFamily="DM Mono, monospace" fill="rgba(139,127,168,0.5)">
            Skills
          </text>
        </svg>
      </div>

      {/* Legend + info */}
      <div className="flex-1">
        <h3 className="font-display text-2xl font-light mb-1" style={{ color: 'var(--text-dark)' }}>
          Skill <em className="italic" style={{ color: 'var(--accent)' }}>radar</em>
        </h3>
        <p className="font-body text-sm mb-6" style={{ color: 'var(--text-light)' }}>
          Hover any node to see proficiency level
        </p>
        <div className="space-y-3">
          {AXES.map((ax, i) => (
            <div key={ax.label}
              className="flex items-center gap-3 rounded-xl px-3 py-2 transition-all duration-200"
              style={{
                background: hovered === i ? `${ax.color}12` : 'transparent',
                border: `1px solid ${hovered === i ? ax.color + '30' : 'transparent'}`,
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: ax.color }} />
              <span className="font-body text-sm flex-1" style={{ color: 'var(--text-mid)' }}>{ax.label}</span>
              <div className="flex items-center gap-2">
                <div className="w-20 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(196,181,232,.2)' }}>
                  <motion.div className="h-full rounded-full"
                    style={{ background: ax.color }}
                    initial={{ width: 0 }}
                    animate={animated ? { width: `${ax.value}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
                <span className="font-mono text-xs w-8 text-right" style={{ color: ax.color }}>{ax.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
