import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function FadeIn({ children, delay = 0, direction = 'up', className = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const hidden = {
    opacity: 0,
    y: direction === 'up' ? 28 : direction === 'down' ? -28 : 0,
    x: direction === 'left' ? 28 : direction === 'right' ? -28 : 0,
  }
  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : hidden}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ label, title, accent }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14"
    >
      {/* HUD decoration */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-px" style={{ background: 'var(--accent)' }} />
        <p className="font-mono text-[0.7rem] tracking-[.2em] uppercase" style={{ color: 'var(--accent)' }}>{label}</p>
      </div>
      <h2 className="font-display text-4xl md:text-5xl font-light leading-tight" style={{ color: 'var(--text-dark)' }}>
        {title}{' '}
        {accent && <em className="italic" style={{ color: 'var(--accent)' }}>{accent}</em>}
      </h2>
    </motion.div>
  )
}
