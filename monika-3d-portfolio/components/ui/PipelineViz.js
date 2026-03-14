import { useEffect, useRef, useState } from 'react'

const PIPELINE_NODES = [
  { id: 'kafka',    label: 'Kafka',     icon: '⚡', sublabel: 'Stream Ingest',  color: '#9b7fd4', x: 0.08 },
  { id: 'spark',   label: 'Spark',     icon: '🔥', sublabel: 'Processing',     color: '#c4b5e8', x: 0.24 },
  { id: 'feature', label: 'Features',  icon: '🧬', sublabel: 'Engineering',    color: '#e8739a', x: 0.40 },
  { id: 'model',   label: 'ML Model',  icon: '🤖', sublabel: 'XGBoost',        color: '#9b7fd4', x: 0.56 },
  { id: 'mlflow',  label: 'MLflow',    icon: '📊', sublabel: 'Tracking',       color: '#7fb0e8', x: 0.72 },
  { id: 'api',     label: 'FastAPI',   icon: '🚀', sublabel: 'REST API',       color: '#f0c2d4', x: 0.88 },
]

function DataParticle({ x, y, targetX, targetY, color, progress }) {
  const px = x + (targetX - x) * progress
  const py = y + (targetY - y) * progress
  return (
    <circle cx={px} cy={py} r={4} fill={color} opacity={0.85 * Math.sin(progress * Math.PI)} />
  )
}

export default function PipelineViz() {
  const [active, setActive] = useState(null)
  const [particles, setParticles] = useState([])
  const [metrics, setMetrics] = useState({ throughput: 1240, latency: 12, accuracy: 92 })
  const tickRef = useRef(null)
  const idRef = useRef(0)

  // Animate particles along pipeline
  useEffect(() => {
    const spawn = () => {
      const from = Math.floor(Math.random() * (PIPELINE_NODES.length - 1))
      setParticles(ps => [
        ...ps.filter(p => p.progress < 1),
        { id: idRef.current++, from, to: from + 1, progress: 0, color: PIPELINE_NODES[from].color }
      ])
    }
    const move = () => {
      setParticles(ps => ps
        .map(p => ({ ...p, progress: p.progress + 0.022 }))
        .filter(p => p.progress < 1)
      )
    }
    const spawnTimer = setInterval(spawn, 400)
    const moveTimer  = setInterval(move,  30)
    // Animate metrics
    const metTimer = setInterval(() => {
      setMetrics(m => ({
        throughput: Math.max(800, Math.min(2000, m.throughput + (Math.random() - 0.5) * 120)),
        latency: Math.max(8, Math.min(20, m.latency + (Math.random() - 0.5) * 2)),
        accuracy: Math.max(88, Math.min(95, m.accuracy + (Math.random() - 0.5) * 0.8)),
      }))
    }, 1200)
    return () => { clearInterval(spawnTimer); clearInterval(moveTimer); clearInterval(metTimer) }
  }, [])

  return (
    <div className="glass rounded-3xl overflow-hidden p-6 mb-10"
      style={{ border: '1px solid var(--glass-border)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="font-mono text-[0.65rem] tracking-[.18em] uppercase mb-0.5" style={{ color: 'var(--accent)' }}>Live Simulation</p>
          <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-dark)' }}>
            ML Data Pipeline
          </h3>
        </div>
        {/* Live metrics */}
        <div className="flex gap-5">
          {[
            { label: 'Throughput', value: Math.round(metrics.throughput).toLocaleString(), unit: 'rec/s', color: '#9b7fd4' },
            { label: 'Latency',   value: metrics.latency.toFixed(1), unit: 'ms', color: '#e8739a' },
            { label: 'Accuracy',  value: metrics.accuracy.toFixed(1), unit: '%', color: '#7fb0e8' },
          ].map(m => (
            <div key={m.label} className="text-right hidden sm:block">
              <p className="font-mono text-xs font-semibold" style={{ color: m.color }}>{m.value}<span className="text-[0.65rem] ml-0.5 opacity-70">{m.unit}</span></p>
              <p className="font-mono text-[0.6rem] tracking-widest" style={{ color: 'var(--text-light)' }}>{m.label}</p>
            </div>
          ))}
          <div className="flex items-center gap-1.5 self-start">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4ade80' }} />
            <span className="font-mono text-[0.65rem] tracking-widest" style={{ color: 'var(--text-light)' }}>LIVE</span>
          </div>
        </div>
      </div>

      {/* Pipeline SVG */}
      <div className="relative w-full" style={{ height: 130 }}>
        <svg width="100%" height="130" className="overflow-visible">
          {/* Connection lines */}
          {PIPELINE_NODES.slice(0, -1).map((node, i) => {
            const next = PIPELINE_NODES[i + 1]
            const x1 = `${node.x * 100}%`, x2 = `${next.x * 100}%`
            return (
              <line key={i}
                x1={x1} y1="55" x2={x2} y2="55"
                stroke="rgba(196,181,232,0.3)" strokeWidth="2"
                strokeDasharray="4 3"
              />
            )
          })}

          {/* Animated particles */}
          {particles.map(p => {
            const src = PIPELINE_NODES[p.from]
            const dst = PIPELINE_NODES[p.to]
            // We can't use percentages directly in SVG calc, so use viewBox trick
            return null // rendered via foreignObject approach below
          })}
        </svg>

        {/* Pipeline nodes */}
        <div className="absolute inset-0 flex items-center">
          {PIPELINE_NODES.map((node, i) => (
            <div
              key={node.id}
              className="absolute flex flex-col items-center"
              style={{ left: `${node.x * 100}%`, transform: 'translateX(-50%)', top: 0 }}
            >
              {/* Node circle */}
              <button
                onClick={() => setActive(active === node.id ? null : node.id)}
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 hover:scale-110"
                style={{
                  background: active === node.id
                    ? `linear-gradient(135deg, ${node.color}, ${node.color}cc)`
                    : `${node.color}22`,
                  border: `2px solid ${node.color}${active === node.id ? 'ff' : '55'}`,
                  boxShadow: active === node.id ? `0 0 20px ${node.color}55` : 'none',
                  cursor: 'pointer',
                }}
              >
                {node.icon}
                {/* Pulse ring */}
                <div className="absolute inset-[-4px] rounded-2xl animate-ping opacity-20"
                  style={{ border: `1px solid ${node.color}`, animationDelay: `${i * 0.3}s`, animationDuration: '2.5s' }}
                />
              </button>
              <p className="font-mono text-[0.65rem] font-semibold mt-2" style={{ color: active === node.id ? node.color : 'var(--text-dark)' }}>{node.label}</p>
              <p className="font-mono text-[0.58rem]" style={{ color: 'var(--text-light)' }}>{node.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Particle dots — CSS animated */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.slice(-12).map(p => {
            const src = PIPELINE_NODES[p.from]
            const dst = PIPELINE_NODES[p.to]
            const x1 = src.x * 100, x2 = dst.x * 100
            const px = x1 + (x2 - x1) * p.progress
            const opa = Math.sin(p.progress * Math.PI)
            return (
              <div key={p.id} className="absolute w-2.5 h-2.5 rounded-full"
                style={{
                  left: `${px}%`, top: '43px',
                  background: p.color,
                  opacity: opa * 0.9,
                  transform: 'translateX(-50%)',
                  boxShadow: `0 0 8px ${p.color}`,
                }}
              />
            )
          })}
        </div>
      </div>

      {/* Detail panel on click */}
      {active && (() => {
        const node = PIPELINE_NODES.find(n => n.id === active)
        const details = {
          kafka:   { desc: 'Real-time data ingestion from 50+ event streams. Handles 1M+ events/day with exactly-once semantics.', tech: ['Apache Kafka', 'Zookeeper', 'Schema Registry'] },
          spark:   { desc: 'Distributed data processing with PySpark. Handles feature computation across terabytes of historical data.', tech: ['PySpark', 'Apache Spark', 'Delta Lake'] },
          feature: { desc: 'Automated feature engineering pipeline — lag features, rolling stats, seasonality decomposition.', tech: ['Pandas', 'NumPy', 'Feature Store'] },
          model:   { desc: 'XGBoost demand forecasting model with hyperparameter tuning via Optuna. SHAP for explainability.', tech: ['XGBoost', 'Optuna', 'SHAP'] },
          mlflow:  { desc: 'Full experiment tracking, model versioning, and automated drift detection with alerting.', tech: ['MLflow', 'W&B', 'Evidently AI'] },
          api:     { desc: 'FastAPI REST endpoint serving predictions with <15ms latency. Auto-scaling via Kubernetes HPA.', tech: ['FastAPI', 'Docker', 'Kubernetes'] },
        }
        const d = details[active]
        return (
          <div className="mt-4 rounded-2xl p-4 transition-all duration-300"
            style={{ background: `${node.color}10`, border: `1px solid ${node.color}25` }}>
            <p className="font-body text-sm leading-relaxed mb-3" style={{ color: 'var(--text-mid)' }}>{d.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {d.tech.map(t => (
                <span key={t} className="font-mono text-[0.67rem] px-2 py-0.5 rounded-full"
                  style={{ background: `${node.color}18`, border: `1px solid ${node.color}30`, color: node.color }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        )
      })()}
    </div>
  )
}
