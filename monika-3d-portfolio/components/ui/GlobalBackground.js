import { useEffect, useRef } from 'react'

export default function GlobalBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let t = 0

    const setSize = () => {
      canvas.width  = document.documentElement.scrollWidth  || window.innerWidth
      canvas.height = document.documentElement.scrollHeight || document.body.scrollHeight
    }
    setSize()

    const ro = new ResizeObserver(setSize)
    ro.observe(document.body)

    // ── Configuration ─────────────────────────────────────────────

    // Big slow orbital rings spread across full page height
    const rings = [
      // [cx%, cy%, radius, strokeColor, lineWidth, dashArray, rotSpeed]
      [12,  6,   420, 'rgba(155,127,212,0.13)', 1.8, [],        0.003],
      [88,  4,   350, 'rgba(232,115,154,0.11)', 1.5, [8,12],   -0.004],
      [95,  22,  500, 'rgba(127,176,232,0.10)', 2,   [],        0.002],
      [5,   38,  380, 'rgba(196,181,232,0.12)', 1.5, [6,10],   -0.003],
      [50,  30,  620, 'rgba(155,127,212,0.08)', 2.5, [],        0.0015],
      [18,  55,  440, 'rgba(232,115,154,0.10)', 1.5, [10,15],   0.0025],
      [82,  52,  390, 'rgba(127,176,232,0.11)', 1.8, [],       -0.0035],
      [42,  72,  480, 'rgba(196,181,232,0.09)', 1.5, [8,14],    0.002],
      [90,  78,  360, 'rgba(155,127,212,0.12)', 1.5, [],       -0.004],
      [8,   85,  400, 'rgba(232,115,154,0.09)', 1.2, [6,10],    0.003],
      [55,  92,  550, 'rgba(127,176,232,0.08)', 2,   [],       -0.0018],
      [30,  18,  200, 'rgba(155,127,212,0.16)', 1.2, [4,6],     0.008],
      [70,  15,  160, 'rgba(232,115,154,0.15)', 1.2, [],       -0.007],
      [15,  65,  220, 'rgba(127,176,232,0.14)', 1,   [5,8],     0.006],
      [78,  62,  190, 'rgba(196,181,232,0.16)', 1,   [],       -0.009],
      [92,  40,  250, 'rgba(155,127,212,0.13)', 1.2, [6,9],     0.005],
      [35,  88,  170, 'rgba(232,115,154,0.14)', 1,   [],       -0.006],
    ]

    // Ellipses for 3D depth illusion
    const ellipses = [
      // [cx%, cy%, rx, ry, tilt°, strokeColor, lineWidth, dash, rotSpeed]
      [22,  12,  280, 110, -20, 'rgba(155,127,212,0.10)', 1.2, [6,10],  0.004],
      [78,  28,  240, 95,   15, 'rgba(232,115,154,0.09)', 1,   [5,9],  -0.005],
      [55,  50,  350, 130, -10, 'rgba(127,176,232,0.08)', 1.5, [],      0.003],
      [20,  70,  300, 115,  25, 'rgba(196,181,232,0.09)', 1,   [7,11],  0.004],
      [75,  75,  260, 100, -15, 'rgba(155,127,212,0.10)', 1.2, [5,8],  -0.0035],
      [45,  90,  380, 140,  10, 'rgba(232,115,154,0.08)', 1,   [8,12],  0.0025],
    ]

    // Floating triangles / polygons
    const polygons = [
      { cx:8,  cy:10, size:55, sides:3, color:'rgba(155,127,212,0.13)', rot:0,   speed:0.004  },
      { cx:92, cy:8,  size:45, sides:6, color:'rgba(232,115,154,0.12)', rot:30,  speed:-0.005 },
      { cx:5,  cy:45, size:40, sides:4, color:'rgba(127,176,232,0.13)', rot:45,  speed:0.006  },
      { cx:95, cy:35, size:50, sides:3, color:'rgba(196,181,232,0.14)', rot:0,   speed:-0.004 },
      { cx:12, cy:75, size:45, sides:6, color:'rgba(155,127,212,0.12)', rot:60,  speed:0.005  },
      { cx:88, cy:70, size:38, sides:4, color:'rgba(232,115,154,0.13)', rot:15,  speed:-0.006 },
      { cx:50, cy:15, size:42, sides:3, color:'rgba(127,176,232,0.12)', rot:90,  speed:0.0035 },
      { cx:48, cy:85, size:48, sides:6, color:'rgba(196,181,232,0.11)', rot:30,  speed:-0.005 },
      { cx:25, cy:50, size:35, sides:3, color:'rgba(155,127,212,0.14)', rot:0,   speed:0.007  },
      { cx:75, cy:55, size:40, sides:4, color:'rgba(232,115,154,0.12)', rot:45,  speed:-0.005 },
    ]

    // Ambient drifting dots
    const W0 = canvas.width, H0 = canvas.height
    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * W0,
      y: Math.random() * H0,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 2.2 + 0.8,
      color: ['rgba(155,127,212,', 'rgba(232,115,154,', 'rgba(127,176,232,', 'rgba(196,181,232,'][~~(Math.random() * 4)],
      phase: Math.random() * Math.PI * 2,
    }))

    // Draw regular polygon
    function drawPolygon(cx, cy, size, sides, rotation) {
      ctx.beginPath()
      for (let i = 0; i <= sides; i++) {
        const a = (i / sides) * Math.PI * 2 + rotation
        const x = cx + size * Math.cos(a)
        const y = cy + size * Math.sin(a)
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.closePath()
    }

    const draw = () => {
      t += 0.006
      const W = canvas.width, H = canvas.height
      ctx.clearRect(0, 0, W, H)

      // ── 1. Diagonal data-stream lines ─────────────────
      for (let i = 0; i < 5; i++) {
        const phase = ((t * 0.22 + i * 0.85) % 1)
        const x1 = (i / 5) * W * 1.2 - W * 0.1 + Math.sin(t * 0.4 + i * 1.1) * 60
        const y1 = phase * H - 300
        const x2 = x1 + 80
        const y2 = y1 + 500
        const a = 0.06 * Math.sin(phase * Math.PI)
        if (a > 0.005) {
          const g = ctx.createLinearGradient(x1, y1, x2, y2)
          g.addColorStop(0,   'rgba(155,127,212,0)')
          g.addColorStop(0.4, `rgba(155,127,212,${a})`)
          g.addColorStop(0.7, `rgba(232,115,154,${a * 0.7})`)
          g.addColorStop(1,   'rgba(127,176,232,0)')
          ctx.beginPath()
          ctx.strokeStyle = g
          ctx.lineWidth = 1.2
          ctx.setLineDash([])
          ctx.moveTo(x1, y1); ctx.lineTo(x2, y2)
          ctx.stroke()
        }
      }

      // ── 2. Orbital rings ──────────────────────────────
      rings.forEach(([cpx, cpy, r, color, lw, dash, speed]) => {
        const cx = cpx / 100 * W
        const cy = cpy / 100 * H
        const angle = t * speed * 200
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(angle)
        ctx.beginPath()
        ctx.arc(0, 0, r, 0, Math.PI * 2)
        ctx.strokeStyle = color
        ctx.lineWidth = lw
        ctx.setLineDash(dash)
        ctx.stroke()
        ctx.restore()
      })

      // ── 3. Depth ellipses ─────────────────────────────
      ellipses.forEach(([cpx, cpy, rx, ry, tiltDeg, color, lw, dash, speed]) => {
        const cx = cpx / 100 * W
        const cy = cpy / 100 * H
        const tilt = tiltDeg * Math.PI / 180 + t * speed * 100
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tilt)
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = color
        ctx.lineWidth = lw
        ctx.setLineDash(dash)
        ctx.stroke()
        ctx.restore()
      })

      // ── 4. Floating polygons ──────────────────────────
      polygons.forEach(p => {
        const cx = p.cx / 100 * W
        const cy = p.cy / 100 * H
        const rot = p.rot * Math.PI / 180 + t * p.speed * 150
        const pulse = 1 + 0.08 * Math.sin(t * 1.2 + p.cx)
        ctx.save()
        ctx.globalAlpha = 0.9
        drawPolygon(cx, cy, p.size * pulse, p.sides, rot)
        ctx.strokeStyle = p.color
        ctx.lineWidth = 1
        ctx.setLineDash([4, 6])
        ctx.stroke()
        ctx.restore()
      })

      // ── 5. Subtle dot grid (HUD crosshairs) ──────────
      ctx.setLineDash([])
      const gs = 160
      for (let gx = gs; gx < W; gx += gs) {
        for (let gy = gs; gy < H; gy += gs) {
          const a = 0.04 + 0.025 * Math.sin(t * 0.7 + gx * 0.008 + gy * 0.006)
          ctx.strokeStyle = `rgba(196,181,232,${a})`
          ctx.lineWidth = 0.5
          ctx.beginPath(); ctx.moveTo(gx - 5, gy); ctx.lineTo(gx + 5, gy); ctx.stroke()
          ctx.beginPath(); ctx.moveTo(gx, gy - 5); ctx.lineTo(gx, gy + 5); ctx.stroke()
        }
      }

      // ── 6. Ambient drifting dots ──────────────────────
      const CW = canvas.width, CH = canvas.height
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy
        if (d.x < 0) d.x = CW
        if (d.x > CW) d.x = 0
        if (d.y < 0) d.y = CH
        if (d.y > CH) d.y = 0
        const tw = 0.1 + 0.12 * Math.abs(Math.sin(t * 1.3 + d.phase))
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = d.color + tw + ')'
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <>
      {/* Full-page canvas - absolute so it covers all scroll height */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Fixed large radial glow orbs - stay in place as you scroll */}
      {[
        { left: '0%',   top: '3%',  w: 500, h: 500, bg: 'radial-gradient(ellipse, rgba(196,181,232,0.18) 0%, transparent 70%)' },
        { left: '70%',  top: '0%',  w: 450, h: 450, bg: 'radial-gradient(ellipse, rgba(240,194,212,0.16) 0%, transparent 70%)' },
        { left: '80%',  top: '25%', w: 550, h: 400, bg: 'radial-gradient(ellipse, rgba(184,212,240,0.15) 0%, transparent 70%)' },
        { left: '-5%',  top: '40%', w: 480, h: 480, bg: 'radial-gradient(ellipse, rgba(155,127,212,0.14) 0%, transparent 70%)' },
        { left: '35%',  top: '35%', w: 600, h: 500, bg: 'radial-gradient(ellipse, rgba(255,255,255,0.12)  0%, transparent 60%)' },
        { left: '55%',  top: '60%', w: 500, h: 450, bg: 'radial-gradient(ellipse, rgba(240,194,212,0.15) 0%, transparent 70%)' },
        { left: '5%',   top: '70%', w: 460, h: 460, bg: 'radial-gradient(ellipse, rgba(184,212,240,0.14) 0%, transparent 70%)' },
        { left: '75%',  top: '82%', w: 520, h: 440, bg: 'radial-gradient(ellipse, rgba(196,181,232,0.16) 0%, transparent 70%)' },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'fixed',
          left: o.left, top: o.top,
          width: o.w, height: o.h,
          background: o.bg,
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
          animation: `bgOrb ${18 + i * 4}s ease-in-out infinite`,
          animationDelay: `${i * -4}s`,
        }} />
      ))}

      <style jsx global>{`
        @keyframes bgOrb {
          0%,100% { transform: translate(0px, 0px) scale(1); }
          33%      { transform: translate(18px,-22px) scale(1.05); }
          66%      { transform: translate(-14px,16px) scale(0.96); }
        }
      `}</style>
    </>
  )
}
