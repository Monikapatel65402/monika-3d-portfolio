import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { PERSONAL } from '@/config/personal'

function TypedRoles() {
  const [idx, setIdx]       = useState(0)
  const [chars, setChars]   = useState(0)
  const [deleting, setDel]  = useState(false)

  useEffect(() => {
    const curr = PERSONAL.roles[idx]
    if (!deleting) {
      if (chars < curr.length) {
        const t = setTimeout(() => setChars(c => c + 1), 72)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setDel(true), 2000)
      return () => clearTimeout(t)
    }
    if (chars > 0) {
      const t = setTimeout(() => setChars(c => c - 1), 42)
      return () => clearTimeout(t)
    }
    setDel(false)
    setIdx(i => (i + 1) % PERSONAL.roles.length)
  }, [chars, deleting, idx])

  return (
    <span className="font-mono text-sm" style={{ color: 'var(--accent)' }}>
      {PERSONAL.roles[idx].slice(0, chars)}
      <span className="tcursor" />
    </span>
  )
}

export default function HeroSection() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">

      {/* HUD corner decorations */}
      <div className="absolute top-24 left-6 opacity-30 pointer-events-none">
        <div className="w-8 h-8 border-t-2 border-l-2" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute top-24 right-6 opacity-30 pointer-events-none">
        <div className="w-8 h-8 border-t-2 border-r-2" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute bottom-8 left-6 opacity-30 pointer-events-none">
        <div className="w-8 h-8 border-b-2 border-l-2" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute bottom-8 right-6 opacity-30 pointer-events-none">
        <div className="w-8 h-8 border-b-2 border-r-2" style={{ borderColor: 'var(--accent)' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT — Text */}
        <div>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border mb-6"
            style={{ borderColor: 'var(--glass-border)' }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent2)' }} />
            <span className="font-mono text-[0.68rem] tracking-[.18em] uppercase" style={{ color: 'var(--accent)' }}>
              Available · New York, USA
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.75 }}
            className="font-display font-light leading-tight mb-4"
            style={{ fontSize: 'clamp(2.8rem, 5vw, 5.5rem)', color: 'var(--text-dark)' }}
          >
            Hi, I'm<br /><strong className="font-semibold">{PERSONAL.name}</strong>
          </motion.h1>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex items-center gap-2 mb-5 glass px-4 py-2 rounded-full w-fit"
            style={{ border: '1px solid var(--glass-border)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent2)' }} />
            <TypedRoles />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="font-body text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: 'var(--text-mid)' }}
          >
            {PERSONAL.tagline.split('intelligent AI systems').map((part, i) =>
              i === 0
                ? <span key={i}>{part}<em className="not-italic font-semibold" style={{ color: 'var(--accent)' }}>intelligent AI systems</em></span>
                : <span key={i}>{part}</span>
            )}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <button
              onClick={() => scrollTo('projects')}
              className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', cursor: 'none', boxShadow: '0 4px 20px rgba(155,127,212,.4)' }}
            >
              ✦ View Projects
            </button>
            <a
              href={PERSONAL.resumeFile}
              download
              className="px-6 py-3 rounded-full text-sm font-medium glass border transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              style={{ color: 'var(--text-mid)', cursor: 'none', borderColor: 'var(--glass-border)' }}
            >
              ↓ Resume
            </a>
            <a
              href={PERSONAL.github}
              target="_blank" rel="noreferrer"
              className="px-6 py-3 rounded-full text-sm font-medium glass border transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              style={{ color: 'var(--text-mid)', cursor: 'none', borderColor: 'var(--glass-border)' }}
            >
              GitHub
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank" rel="noreferrer"
              className="px-6 py-3 rounded-full text-sm font-medium glass border transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              style={{ color: 'var(--text-mid)', cursor: 'none', borderColor: 'var(--glass-border)' }}
            >
              LinkedIn
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="flex gap-8 pt-8 border-t"
            style={{ borderColor: 'rgba(196,181,232,.3)' }}
          >
            {PERSONAL.stats.map(s => (
              <div key={s.label}>
                <p className="font-display text-3xl font-semibold" style={{ color: 'var(--accent)' }}>{s.value}</p>
                <p className="font-body text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Photo */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative w-[400px] h-[500px]">
            {/* Glow blob */}
            <div className="absolute inset-[-20px] -z-10 opacity-40" style={{
              background: 'linear-gradient(135deg, var(--lavender), var(--pink), var(--blue))',
              borderRadius: '50% 40% 50% 40%',
              animation: 'blob 8s ease-in-out infinite',
            }} />
            <div className="absolute inset-[-6px] -z-10 opacity-60" style={{
              border: '1px solid rgba(196,181,232,.4)',
              borderRadius: '50% 40% 50% 40%',
              animation: 'blob 8s ease-in-out 1s infinite',
            }} />
            {/* Photo */}
            <div className="relative w-full h-full overflow-hidden glow-ring" style={{
              borderRadius: '50% 40% 50% 40%',
              animation: 'blob 8s ease-in-out infinite',
            }}>
              <Image src="/monika-photo.jpg" alt={PERSONAL.name} fill
                className="object-cover object-top" priority sizes="400px" />
            </div>
            {/* Floating badges */}
            <div className="float-badge absolute top-[8%] right-[-28px] glass rounded-2xl px-3 py-2 text-xs font-medium shadow-lg"
              style={{ border: '1px solid var(--glass-border)', color: 'var(--text-mid)' }}>
              🤖 LLM & RAG Expert
            </div>
            <div className="float-badge absolute bottom-[22%] left-[-36px] glass rounded-2xl px-3 py-2 text-xs font-medium shadow-lg"
              style={{ border: '1px solid var(--glass-border)', color: 'var(--text-mid)', animationDelay: '1.2s' }}>
              ⚡ Real-Time ML
            </div>
            <div className="float-badge absolute bottom-[5%] right-[-18px] glass rounded-2xl px-3 py-2 text-xs font-medium shadow-lg"
              style={{ border: '1px solid var(--glass-border)', color: 'var(--text-mid)', animationDelay: '2.4s' }}>
              ☁️ AWS · Azure · GCP
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[0.65rem] tracking-[.2em] uppercase" style={{ color: 'var(--text-light)' }}>Scroll</span>
        <div className="w-px h-10 overflow-hidden" style={{ background: 'rgba(196,181,232,.3)' }}>
          <motion.div
            className="w-full h-1/2"
            style={{ background: 'var(--accent)' }}
            animate={{ y: ['0%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
