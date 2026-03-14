import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PERSONAL } from '@/config/personal'

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Experience', 'Publications', 'Education', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = id => {
    setOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-white/70 backdrop-blur-xl border-b border-lavender-200/40 shadow-sm' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-xl font-semibold text-[var(--text-dark)]"
          style={{ cursor: 'none' }}
        >
          M<span style={{ color: 'var(--accent)' }}>.</span>Patel
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-7">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <button
                onClick={() => go(l)}
                className="relative font-body text-xs font-medium tracking-[.12em] uppercase text-[var(--text-mid)] hover:text-[var(--accent)] transition-colors duration-200 group"
                style={{ cursor: 'none' }}
              >
                {l}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>

        {/* Hire Me */}
        <a
          href={`mailto:${PERSONAL.email}`}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', cursor: 'none' }}
        >
          Hire Me ✦
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ cursor: 'none' }}>
          <div className="flex flex-col gap-1.5 w-6">
            <span className={`block h-px bg-[var(--text-mid)] transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-[var(--text-mid)] transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-[var(--text-mid)] transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/90 backdrop-blur-xl border-t border-lavender-200/30 px-6 pb-4"
          >
            {NAV_LINKS.map((l, i) => (
              <motion.button
                key={l}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => go(l)}
                className="block w-full text-left py-3 text-xs font-medium tracking-[.12em] uppercase text-[var(--text-mid)] border-b border-lavender-100/50 last:border-0"
                style={{ cursor: 'none' }}
              >
                {l}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
