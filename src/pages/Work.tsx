import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const categories = ['All', 'Strategy', 'Design', 'Technology', 'Growth']

const projects = [
  { id: 1, title: 'Apex Financial', cat: 'Strategy', year: '2024', color: '#F5F0E8', accent: '#C8A96E', size: 'large', tags: ['Rebrand', 'Market Strategy'], result: '+180% AUM Growth' },
  { id: 2, title: 'Meridian Health', cat: 'Technology', year: '2024', color: '#EDE8FF', accent: '#7C3AED', size: 'small', tags: ['Web App', 'UX Redesign'], result: '3× Conversion' },
  { id: 3, title: 'Orbit Logistics', cat: 'Growth', year: '2023', color: '#E8F5E9', accent: '#2E7D32', size: 'small', tags: ['Performance', 'SEO'], result: '+240% Revenue' },
  { id: 4, title: 'Zenith NBFC', cat: 'Design', year: '2023', color: '#FFF3E0', accent: '#E65100', size: 'large', tags: ['Brand Identity', 'Design System'], result: 'Category Leader' },
  { id: 5, title: 'Kairos EdTech', cat: 'Technology', year: '2023', color: '#E0F7FA', accent: '#006064', size: 'small', tags: ['Platform', 'Mobile'], result: '500K+ Users' },
  { id: 6, title: 'Primus Capital', cat: 'Strategy', year: '2022', color: '#FCE4EC', accent: '#B71C1C', size: 'small', tags: ['Go-to-Market', 'Pitch'], result: '₹300Cr Raised' },
  { id: 7, title: 'Solstice Retail', cat: 'Design', year: '2022', color: '#F3E5F5', accent: '#6A1B9A', size: 'large', tags: ['Brand', 'Packaging'], result: 'FMCG Award 2022' },
  { id: 8, title: 'Beacon Pharma', cat: 'Growth', year: '2022', color: '#E8EAF6', accent: '#283593', size: 'small', tags: ['Content', 'Lead Gen'], result: '4× Pipeline' },
]

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.cat === activeFilter)

  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Our Work</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              Projects that<br /><em className="not-italic text-gold">moved markets.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-xl leading-relaxed">
              A selection of our most impactful engagements — across industries, disciplines, and stages of growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FILTER ───────────────────────────────── */}
      <section className="sticky top-[72px] z-30 bg-white/90 backdrop-blur-lg border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 sm:py-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-ink-900 text-white'
                    : 'bg-cream-50 text-ink-500 border border-cream-200 hover:border-ink-300 hover:text-ink-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── GRID ─────────────────────────────────── */}
      <section className="py-10 sm:py-14 lg:py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {filtered.map((proj, i) => (
                <ProjectCard key={proj.id} proj={proj} i={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}

function ProjectCard({ proj, i }: { proj: typeof projects[0]; i: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: i * 0.07 }}
      className="group rounded-2xl overflow-hidden bg-white border border-cream-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Visual */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{ background: proj.color, height: proj.size === 'large' ? '220px' : '180px' }}
      >
        <FloatingParticles count={proj.size === 'large' ? 8 : 5} color={proj.accent} opacity={0.35} />
        <motion.span
          className="font-display text-7xl sm:text-8xl font-bold opacity-10 select-none relative z-10"
          style={{ color: proj.accent }}
          animate={{ scale: hovered ? 1.1 : 1, opacity: hovered ? 0.18 : 0.1 }}
          transition={{ duration: 0.4 }}
        >
          {String(proj.id).padStart(2, '0')}
        </motion.span>
        <motion.div
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpRight className="w-4 h-4 text-ink-900" />
        </motion.div>
        <div className="absolute bottom-4 left-4 flex gap-2 z-10 flex-wrap">
          {proj.tags.map(tag => (
            <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/70 backdrop-blur-sm text-ink-600">{tag}</span>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-5 sm:p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-mono text-gold tracking-wide uppercase">{proj.cat}</span>
          <span className="text-xs font-mono text-ink-400">{proj.year}</span>
        </div>
        <h3 className="font-display text-lg sm:text-xl text-ink-900 mb-1" style={{ fontFamily: 'var(--font-display)' }}>{proj.title}</h3>
        <p className="text-sm font-mono font-medium" style={{ color: proj.accent }}>{proj.result}</p>
      </div>
    </motion.div>
  )
}
