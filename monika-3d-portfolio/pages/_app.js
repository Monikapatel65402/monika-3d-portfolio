import '../styles/globals.css'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'

const GlobalBackground = dynamic(
  () => import('../components/ui/GlobalBackground'),
  { ssr: false }
)

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Custom cursor
    const cur  = Object.assign(document.createElement('div'), { id: 'cursor' })
    const ring = Object.assign(document.createElement('div'), { id: 'cursor-ring' })
    document.body.append(cur, ring)

    let mx = 0, my = 0, rx = 0, ry = 0
    const onMove = e => {
      mx = e.clientX; my = e.clientY
      cur.style.left = mx + 'px'
      cur.style.top  = my + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let rafId
    const tick = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      rafId = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      cur.remove()
      ring.remove()
    }
  }, [])

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <GlobalBackground />
      <Component {...pageProps} />
    </div>
  )
}
