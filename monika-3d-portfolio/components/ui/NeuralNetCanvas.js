import { useEffect, useRef, useState } from 'react'

const LAYER_SIZES = [4, 6, 6, 5, 3]
const LAYER_LABELS = ['Input', 'Hidden 1', 'Hidden 2', 'Hidden 3', 'Output']
const COLORS = {
  input:  '#e8739a',
  hidden: '#9b7fd4',
  output: '#7fb0e8',
  pulse:  '#f0c2d4',
  line:   'rgba(196,181,232,',
  bg:     'rgba(255,255,255,0.0)',
}

export default function NeuralNetCanvas() {
  const canvasRef = useRef(null)
  const [hoveredNode, setHoveredNode] = useState(null)
  const animRef = useRef(null)
  const nodesRef = useRef([])
  const pulseRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      buildNodes()
    }

    const buildNodes = () => {
      const W = canvas.width, H = canvas.height
      const nodes = []
      const cols = LAYER_SIZES.length
      const colW = W / (cols + 1)
      LAYER_SIZES.forEach((count, li) => {
        const x = colW * (li + 1)
        const rowH = H / (count + 1)
        for (let ni = 0; ni < count; ni++) {
          nodes.push({
            x, y: rowH * (ni + 1),
            layer: li, idx: ni,
            r: li === 0 ? 9 : li === cols - 1 ? 10 : 8,
            color: li === 0 ? COLORS.input : li === cols - 1 ? COLORS.output : COLORS.hidden,
            activation: Math.random(),
            phase: Math.random() * Math.PI * 2,
          })
        }
      })
      nodesRef.current = nodes
    }

    resize()
    window.addEventListener('resize', resize)

    // Spawn pulses along connections
    const spawnPulse = () => {
      const nodes = nodesRef.current
      if (!nodes.length) return
      // pick random connection from layer l to l+1
      const l = Math.floor(Math.random() * (LAYER_SIZES.length - 1))
      const srcNodes = nodes.filter(n => n.layer === l)
      const dstNodes = nodes.filter(n => n.layer === l + 1)
      if (!srcNodes.length || !dstNodes.length) return
      const src = srcNodes[Math.floor(Math.random() * srcNodes.length)]
      const dst = dstNodes[Math.floor(Math.random() * dstNodes.length)]
      pulseRef.current.push({ src, dst, t: 0, speed: 0.012 + Math.random() * 0.01, color: src.color })
    }

    const pulseInterval = setInterval(spawnPulse, 180)

    let t = 0
    const draw = () => {
      const W = canvas.width, H = canvas.height
      ctx.clearRect(0, 0, W, H)
      const nodes = nodesRef.current
      t += 0.018

      // Update activations with sine waves
      nodes.forEach(n => { n.activation = 0.4 + 0.6 * (Math.sin(t * 1.2 + n.phase) * 0.5 + 0.5) })

      // Draw connections
      nodes.forEach(src => {
        if (src.layer >= LAYER_SIZES.length - 1) return
        const dsts = nodes.filter(n => n.layer === src.layer + 1)
        dsts.forEach(dst => {
          const weight = (src.activation + dst.activation) / 2
          ctx.beginPath()
          ctx.moveTo(src.x, src.y)
          ctx.lineTo(dst.x, dst.y)
          ctx.strokeStyle = COLORS.line + (0.06 + weight * 0.18) + ')'
          ctx.lineWidth = 0.8 + weight * 1.2
          ctx.stroke()
        })
      })

      // Draw pulses
      pulseRef.current = pulseRef.current.filter(p => p.t <= 1)
      pulseRef.current.forEach(p => {
        p.t += p.speed
        const px = p.src.x + (p.dst.x - p.src.x) * p.t
        const py = p.src.y + (p.dst.y - p.src.y) * p.t
        const alpha = Math.sin(p.t * Math.PI)
        // Glow
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 10)
        grd.addColorStop(0, p.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba'))
        grd.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(px, py, 10, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()
        // Dot
        ctx.beginPath()
        ctx.arc(px, py, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = alpha
        ctx.fill()
        ctx.globalAlpha = 1
      })

      // Draw nodes
      nodes.forEach(n => {
        const isHovered = hoveredNode && hoveredNode.layer === n.layer && hoveredNode.idx === n.idx
        const act = n.activation
        const radius = n.r + (isHovered ? 4 : act * 2)

        // Outer glow
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius * 2.8)
        grd.addColorStop(0, n.color + 'aa')
        grd.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius * 2.8, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        // Node fill
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.globalAlpha = 0.35 + act * 0.65
        ctx.fill()
        ctx.globalAlpha = 1

        // Node border
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2)
        ctx.strokeStyle = isHovered ? '#fff' : n.color
        ctx.lineWidth = isHovered ? 2.5 : 1.5
        ctx.stroke()

        // Activation value on hover
        if (isHovered) {
          ctx.font = 'bold 11px DM Mono, monospace'
          ctx.fillStyle = '#1a1523'
          ctx.textAlign = 'center'
          ctx.fillText((act * 100).toFixed(0) + '%', n.x, n.y - radius - 8)
        }
      })

      // Layer labels
      const cols = LAYER_SIZES.length
      const colW = W / (cols + 1)
      LAYER_LABELS.forEach((label, li) => {
        ctx.font = '10px DM Mono, monospace'
        ctx.fillStyle = 'rgba(139,127,168,0.6)'
        ctx.textAlign = 'center'
        ctx.fillText(label, colW * (li + 1), H - 10)
      })

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    // Mouse interaction
    const onMove = e => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const nodes = nodesRef.current
      const hit = nodes.find(n => Math.hypot(n.x - mx, n.y - my) < n.r + 8)
      setHoveredNode(hit || null)
      canvas.style.cursor = hit ? 'pointer' : 'default'
    }
    const onClick = e => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const nodes = nodesRef.current
      const hit = nodes.find(n => Math.hypot(n.x - mx, n.y - my) < n.r + 8)
      if (hit) {
        // Burst pulses from this node
        const dsts = nodes.filter(n => n.layer === hit.layer + 1)
        dsts.forEach(dst => pulseRef.current.push({ src: hit, dst, t: 0, speed: 0.025, color: hit.color }))
      }
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(animRef.current)
      clearInterval(pulseInterval)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div className="relative w-full rounded-3xl overflow-hidden glass"
      style={{ height: 300, border: '1px solid var(--glass-border)' }}>
      <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
      {/* Legend */}
      <div className="absolute top-4 right-4 flex flex-col gap-1.5">
        {[['Input', '#e8739a'], ['Hidden', '#9b7fd4'], ['Output', '#7fb0e8']].map(([l, c]) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            <span className="font-mono text-[0.6rem] tracking-widest" style={{ color: 'var(--text-light)' }}>{l}</span>
          </div>
        ))}
      </div>
      {/* Hint */}
      <div className="absolute bottom-4 left-4">
        <span className="font-mono text-[0.6rem] tracking-widest" style={{ color: 'rgba(139,127,168,0.5)' }}>
          Click a node to activate
        </span>
      </div>
    </div>
  )
}
