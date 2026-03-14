import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FadeIn, SectionHeader } from '@/components/ui/FadeIn'
import {
  PERSONAL, SKILLS, PROJECTS, EXPERIENCE,
  PUBLICATION, EDUCATION, CERTIFICATIONS,
} from '@/config/personal'

const PipelineViz = dynamic(() => import('@/components/ui/PipelineViz'), { ssr: false })
const SkillRadar  = dynamic(() => import('@/components/ui/SkillRadar'),  { ssr: false })

// ── Animated skill bar ──────────────────────────────────────────
function SkillBar({ name, pct, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="font-body text-sm font-medium" style={{ color: 'var(--text-mid)' }}>{name}</span>
        <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(196,181,232,.2)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.4, delay: delay + 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }}
        />
      </div>
    </div>
  )
}

// ── ABOUT ───────────────────────────────────────────────────────
export function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(180deg,transparent,rgba(237,232,247,.25),transparent)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader label="01 — About" title="Turning data into" accent="intelligent decisions" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">
          <FadeIn className="lg:col-span-3" delay={0.1}>
            <div className="space-y-5 font-body text-[1.05rem] leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              <p>{PERSONAL.about}</p>
              <p>
                I specialize in <span className="font-semibold" style={{ color: 'var(--text-dark)' }}>LLMs, RAG architectures, and real-time ML pipelines</span>. I bridge cutting-edge research with production reality — fine-tuning LLMs with LoRA, orchestrating Kafka pipelines, and deploying models on Kubernetes with full drift monitoring.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {PERSONAL.stats.map(s => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center hover:-translate-y-1 transition-transform duration-300" style={{ border: '1px solid var(--glass-border)' }}>
                  <p className="font-display text-3xl font-semibold" style={{ color: 'var(--accent)' }}>{s.value}</p>
                  <p className="font-body text-xs mt-1" style={{ color: 'var(--text-light)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <div className="lg:col-span-2 flex flex-col gap-3">
            {[
              { icon:'🧬', title:'ML & Deep Learning', desc:'End-to-end pipelines with TensorFlow, XGBoost, LSTM, and SHAP explainability.' },
              { icon:'✨', title:'Generative AI & LLMs', desc:'LangChain, LlamaIndex, RAG, LoRA/QLoRA fine-tuning, HuggingFace Transformers.' },
              { icon:'⚡', title:'Real-Time Systems', desc:'Kafka streaming, Spark processing, Airflow orchestration — sub-second inference.' },
              { icon:'☁️', title:'Cloud & MLOps', desc:'AWS SageMaker, Docker, Kubernetes, MLflow, drift monitoring, CI/CD.' },
            ].map((h, i) => (
              <FadeIn key={h.title} delay={0.1 + i * 0.1} direction="left">
                <div className="glass rounded-2xl p-4 flex gap-4 items-start hover:translate-x-1.5 hover:shadow-lg transition-all duration-300" style={{ border: '1px solid var(--glass-border)' }}>
                  <span className="text-2xl flex-shrink-0 mt-0.5">{h.icon}</span>
                  <div>
                    <p className="font-body font-semibold text-sm mb-1" style={{ color: 'var(--text-dark)' }}>{h.title}</p>
                    <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--text-light)' }}>{h.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── SKILLS ──────────────────────────────────────────────────────
export function SkillsSection() {
  const proficiency = [
    { name: 'Python & ML Libraries', pct: 95 },
    { name: 'LLMs & RAG Pipelines',  pct: 90 },
    { name: 'Cloud & MLOps',         pct: 88 },
    { name: 'Deep Learning',         pct: 87 },
    { name: 'Data Engineering',      pct: 85 },
    { name: 'Data Visualization',    pct: 92 },
  ]
  return (
    <section id="skills" className="py-28 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader label="02 — Skills" title="Technical" accent="expertise" />

        {/* Interactive Skill Radar */}
        <FadeIn className="mb-2">
          <SkillRadar />
        </FadeIn>

        {/* Category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {SKILLS.map((cat, i) => (
            <FadeIn key={cat.category} delay={i * 0.08}>
              <div
                className="glass rounded-3xl p-6 h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                style={{ border: '1px solid var(--glass-border)', borderTopWidth: 3, borderTopColor: cat.color }}
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <h3 className="font-body font-semibold text-sm mb-4" style={{ color: 'var(--text-dark)' }}>{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map(tag => (
                    <span key={tag} className="skill-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Proficiency bars */}
        <FadeIn>
          <div className="glass rounded-3xl p-8 md:p-10" style={{ border: '1px solid var(--glass-border)' }}>
            <h3 className="font-display text-2xl font-light mb-8" style={{ color: 'var(--text-dark)' }}>
              Proficiency <em className="italic" style={{ color: 'var(--accent)' }}>levels</em>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {proficiency.map((p, i) => <SkillBar key={p.name} {...p} delay={i * 0.1} />)}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── PROJECTS ────────────────────────────────────────────────────
export function ProjectsSection() {
  return (
    <section id="projects" className="py-28 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(180deg,transparent,rgba(237,232,247,.2),transparent)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader label="03 — Projects" title="Project" accent="lab" />

        {/* Interactive Pipeline Visualizer */}
        <FadeIn className="mb-4">
          <PipelineViz />
        </FadeIn>

        {/* 2D project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.12}>
              <div className="glass rounded-3xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 h-full flex flex-col" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="p-6 pb-4" style={{ background: `linear-gradient(135deg, ${p.color}18, ${p.color}08)` }}>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[0.68rem] tracking-widest" style={{ color: 'var(--text-light)' }}>PROJECT 0{p.id}</span>
                    <span className="text-3xl opacity-70">{p.emoji}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold mt-3 leading-snug" style={{ color: 'var(--text-dark)' }}>{p.title}</h3>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-body text-sm leading-relaxed mb-3 flex-1" style={{ color: 'var(--text-light)' }}>{p.description}</p>
                  <div className="rounded-xl px-4 py-3 text-xs font-medium mb-4" style={{ background: `${p.color}12`, border: `1px solid ${p.color}22`, color: p.color }}>
                    📈 {p.impact}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map(t => (
                      <span key={t} className="font-mono text-[0.68rem] px-2 py-0.5 rounded-full" style={{ background: 'rgba(184,212,240,.3)', border: '1px solid rgba(184,212,240,.5)', color: 'var(--text-mid)' }}>{t}</span>
                    ))}
                  </div>
                  <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 hover:gap-3" style={{ color: p.color, cursor: 'none' }}>
                    View on GitHub →
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── EXPERIENCE ──────────────────────────────────────────────────
function TimelineItem({ exp, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10 mb-10 last:mb-0"
    >
      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500"
        style={{ background: inView ? exp.color : 'white', borderColor: exp.color, boxShadow: inView ? `0 0 0 5px ${exp.color}22` : 'none' }}
      />
      <div className="glass rounded-3xl p-6 hover:shadow-xl hover:translate-x-1 transition-all duration-300" style={{ border: '1px solid var(--glass-border)' }}>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
          <div>
            <h3 className="font-body font-semibold text-lg" style={{ color: 'var(--text-dark)' }}>{exp.role}</h3>
            <p className="font-body text-sm font-medium mt-0.5" style={{ color: exp.color }}>{exp.company} · {exp.location}</p>
          </div>
          <span className="font-mono text-[0.68rem] px-3 py-1 rounded-full" style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}>{exp.period}</span>
        </div>
        <ul className="mt-4 space-y-2">
          {exp.points.map((pt, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              <span className="text-xs mt-1 flex-shrink-0" style={{ color: exp.color }}>▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {exp.tech.map(t => (
            <span key={t} className="font-mono text-[0.68rem] px-2.5 py-0.5 rounded-full" style={{ background: `${exp.color}10`, border: `1px solid ${exp.color}30`, color: exp.color }}>{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-28 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(180deg,transparent,rgba(237,232,247,.2),transparent)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="04 — Experience" title="Career" accent="journey" />
        <div className="relative">
          <div className="absolute left-[5px] top-2 bottom-0 w-[1.5px] opacity-40" style={{ background: 'linear-gradient(180deg, var(--lavender), var(--pink), var(--blue))' }} />
          {EXPERIENCE.map((exp, i) => <TimelineItem key={exp.company} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  )
}

// ── PUBLICATIONS ────────────────────────────────────────────────
export function PublicationsSection() {
  return (
    <section id="publications" className="py-28 px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="05 — Research" title="Publications &" accent="research" />
        <FadeIn>
          <div className="glass rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="w-24 h-24 flex-shrink-0 rounded-2xl flex items-center justify-center text-4xl" style={{ background: 'linear-gradient(135deg, #ede8f7, #fde8f0)', border: '1px solid rgba(196,181,232,.4)' }}>
              🔬
            </div>
            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest px-3 py-1 rounded-full mb-3" style={{ color: 'var(--accent)', background: 'rgba(155,127,212,.08)', border: '1px solid rgba(155,127,212,.2)' }}>
                📄 IEEE Xplore · Published Research
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-semibold leading-snug mb-3" style={{ color: 'var(--text-dark)' }}>
                {PUBLICATION.title}
              </h3>
              <p className="font-body text-sm leading-relaxed mb-5" style={{ color: 'var(--text-mid)' }}>
                {PUBLICATION.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {PUBLICATION.tags.map(t => (
                  <span key={t} className="font-mono text-[0.68rem] px-2.5 py-0.5 rounded-full" style={{ background: 'rgba(184,212,240,.3)', border: '1px solid rgba(184,212,240,.5)', color: 'var(--text-mid)' }}>{t}</span>
                ))}
              </div>
              <a
                href={PUBLICATION.link}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', cursor: 'none' }}
              >
                📄 View Publication on IEEE Xplore →
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── EDUCATION ───────────────────────────────────────────────────
export function EducationSection() {
  return (
    <section id="education" className="py-28 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(180deg,transparent,rgba(237,232,247,.2),transparent)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="06 — Education" title="Academic" accent="background" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((e, i) => (
            <FadeIn key={e.school} delay={i * 0.12}>
              <div className="glass rounded-3xl p-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 h-full" style={{ border: '1px solid var(--glass-border)', borderTopWidth: 3, borderTopColor: e.color }}>
                <div className="text-3xl mb-4">{e.emoji}</div>
                <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: e.color }}>{e.degree}</p>
                <h3 className="font-display text-xl font-semibold mb-1" style={{ color: 'var(--text-dark)' }}>{e.field}</h3>
                <p className="font-body font-medium text-sm mb-1" style={{ color: 'var(--text-mid)' }}>{e.school}</p>
                <p className="font-mono text-xs" style={{ color: 'var(--text-light)' }}>{e.period} · {e.location}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CERTIFICATIONS ──────────────────────────────────────────────
export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="07 — Credentials" title="Certifications" />
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((c, i) => (
              <div key={c} className="glass rounded-2xl px-4 py-3.5 flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300" style={{ border: '1px solid var(--glass-border)' }}>
                <span className="text-base flex-shrink-0">🏅</span>
                <p className="font-body text-xs font-medium leading-snug" style={{ color: 'var(--text-mid)' }}>{c}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── CONTACT ─────────────────────────────────────────────────────
export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const links = [
    { icon: '✉️', label: 'Email',    value: PERSONAL.email,     href: `mailto:${PERSONAL.email}` },
    { icon: '💼', label: 'LinkedIn', value: 'monika-patel-844b34228', href: PERSONAL.linkedin },
    { icon: '🐙', label: 'GitHub',   value: 'Monikapatel65402', href: PERSONAL.github },
    { icon: '📱', label: 'Phone',    value: PERSONAL.phone,     href: PERSONAL.phoneTel },
    { icon: '📍', label: 'Location', value: PERSONAL.location,  href: null },
  ]

  return (
    <>
      <section id="contact" className="py-28 px-6 md:px-12 lg:px-20" style={{ background: 'linear-gradient(180deg,transparent,rgba(237,232,247,.3))' }}>
        <div className="max-w-5xl mx-auto">
          <SectionHeader label="08 — Contact" title="Let's" accent="connect" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Left */}
            <FadeIn delay={0.1}>
              <p className="font-body text-lg leading-relaxed mb-8" style={{ color: 'var(--text-mid)' }}>
                Open to senior Data Scientist and AI Engineer roles. Let's build something{' '}
                <span className="font-medium" style={{ color: 'var(--accent)' }}>intelligent</span> together.
              </p>
              <div className="space-y-3 mb-8">
                {links.map(l => l.href ? (
                  <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className="flex items-center gap-4 glass rounded-2xl px-5 py-3.5 hover:translate-x-2 hover:shadow-lg transition-all duration-300 group"
                    style={{ border: '1px solid var(--glass-border)', cursor: 'none' }}
                  >
                    <span className="text-xl w-7 text-center flex-shrink-0">{l.icon}</span>
                    <div>
                      <p className="font-mono text-[0.63rem] tracking-widest uppercase" style={{ color: 'var(--text-light)' }}>{l.label}</p>
                      <p className="font-body text-sm font-medium transition-colors" style={{ color: 'var(--text-mid)' }}>{l.value}</p>
                    </div>
                  </a>
                ) : (
                  <div key={l.label} className="flex items-center gap-4 glass rounded-2xl px-5 py-3.5" style={{ border: '1px solid var(--glass-border)' }}>
                    <span className="text-xl w-7 text-center flex-shrink-0">{l.icon}</span>
                    <div>
                      <p className="font-mono text-[0.63rem] tracking-widest uppercase" style={{ color: 'var(--text-light)' }}>{l.label}</p>
                      <p className="font-body text-sm font-medium" style={{ color: 'var(--text-mid)' }}>{l.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href={PERSONAL.resumeFile} download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', cursor: 'none', boxShadow: '0 4px 20px rgba(155,127,212,.35)' }}
              >
                ↓ Download Resume
              </a>
            </FadeIn>

            {/* Right — form */}
            <FadeIn delay={0.2}>
              <form onSubmit={submit} className="glass rounded-3xl p-7 space-y-4" style={{ border: '1px solid var(--glass-border)' }}>
                {['name', 'email'].map(field => (
                  <input
                    key={field}
                    type={field === 'email' ? 'email' : 'text'}
                    placeholder={field === 'name' ? 'Your Name' : 'Your Email'}
                    value={form[field]}
                    onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    required
                    className="w-full rounded-2xl px-4 py-3 text-sm font-body outline-none transition-colors"
                    style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(196,181,232,.4)', color: 'var(--text-dark)', cursor: 'none' }}
                  />
                ))}
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  required
                  className="w-full rounded-2xl px-4 py-3 text-sm font-body outline-none transition-colors resize-none"
                  style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(196,181,232,.4)', color: 'var(--text-dark)', cursor: 'none' }}
                />
                <button type="submit"
                  className="w-full py-3 rounded-full text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', cursor: 'none' }}
                >
                  {sent ? '✓ Message Sent!' : 'Send Message ✦'}
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center" style={{ borderTop: '1px solid rgba(196,181,232,.25)' }}>
        <p className="font-body text-sm" style={{ color: 'var(--text-light)' }}>
          Designed & built with ♡ ·{' '}
          <span className="font-medium" style={{ color: 'var(--accent)' }}>{PERSONAL.name}</span>
          {' '}· Data Scientist & AI Engineer ·{' '}
          <span style={{ color: 'var(--text-light)' }}>{PERSONAL.location}</span>
        </p>
      </footer>
    </>
  )
}
