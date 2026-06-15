import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, MapPin, Clock } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const openings = [
  { title: 'Senior Strategy Consultant', dept: 'Strategy', location: 'Chennai / Bengaluru', type: 'Full-time', level: 'Senior', desc: 'Lead client engagements across strategy, market research, and go-to-market planning for mid-market and enterprise clients.' },
  { title: 'Brand Designer', dept: 'Design', location: 'Bengaluru', type: 'Full-time', level: 'Mid', desc: "Create visual identity systems, brand guidelines, and campaign assets for some of India's most ambitious companies." },
  { title: 'Full-Stack Engineer', dept: 'Technology', location: 'Chennai / Remote', type: 'Full-time', level: 'Mid–Senior', desc: 'Build scalable web products and APIs in React, Node.js, and cloud-native infrastructure for client digital transformation projects.' },
  { title: 'Growth Marketing Manager', dept: 'Growth', location: 'Mumbai', type: 'Full-time', level: 'Senior', desc: 'Own performance marketing strategies across paid media, SEO, and email — driving measurable revenue impact for clients.' },
  { title: 'UX Researcher', dept: 'Design', location: 'Bengaluru / Remote', type: 'Full-time', level: 'Mid', desc: 'Lead qualitative and quantitative research, user testing, and journey mapping to inform product and brand decisions.' },
  { title: 'Business Development Associate', dept: 'Growth', location: 'Dubai', type: 'Full-time', level: 'Mid', desc: 'Drive pipeline growth and client relationships in the MENA region across financial services and technology verticals.' },
]

const benefits = [
  { title: 'Competitive Pay', desc: 'Top-quartile compensation benchmarked to global standards, plus performance bonus.' },
  { title: 'Health Cover', desc: 'Full medical, dental, and vision coverage for you and your immediate family.' },
  { title: 'Learning Budget', desc: '₹1L annual learning budget for courses, conferences, and books. No approvals required.' },
  { title: 'Flexible Work', desc: 'Hybrid and remote options for most roles. We care about output, not where you sit.' },
  { title: 'Fast Growth', desc: 'Clear career tracks with twice-yearly reviews. Promotion based on impact, not tenure.' },
  { title: 'Meaningful Work', desc: 'Every project is real, complex, and challenging. No busywork or checkbox deliverables.' },
]

const deptColors: Record<string, { bg: string; text: string }> = {
  Strategy: { bg: '#F5F0E8', text: '#C8A96E' },
  Design: { bg: '#EDE8FF', text: '#7C3AED' },
  Technology: { bg: '#E8F5E9', text: '#2E7D32' },
  Growth: { bg: '#FFF3E0', text: '#E65100' },
}

export default function Careers() {
  const [filter, setFilter] = useState('All')
  const depts = ['All', 'Strategy', 'Design', 'Technology', 'Growth']
  const filtered = filter === 'All' ? openings : openings.filter(o => o.dept === filter)

  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={12} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Careers at AAYI</p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Build the best<br /><em className="not-italic text-gold">work of your life.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              We hire people who are exceptional at their craft and obsessed with doing great work. If that sounds like you, we'd like to talk.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CULTURE ──────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.12} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="left">
              <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Our Culture</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] mb-5 sm:mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                High expectations.<br />Real respect.
              </h2>
              <div className="space-y-4 text-ink-400 text-sm sm:text-base leading-relaxed">
                <p>We don't hire to fill seats. Every person at AAYI was brought in because they raise the bar. That creates an environment where the standard is high and the work is genuinely excellent.</p>
                <p>At the same time, we're not a place that glorifies overwork. We move fast, but sustainably. We challenge each other, but with respect. We want you here long-term — burning bright, not burning out.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.15}>
              <StaggerContainer className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 lg:mt-0">
                {[
                  { num: '60+', label: 'Team members' },
                  { num: '4', label: 'Global offices' },
                  { num: '8', label: 'Nationalities' },
                  { num: '4.9★', label: 'Glassdoor rating' },
                ].map(s => (
                  <StaggerItem key={s.num}>
                    <div className="bg-ink-800 rounded-2xl p-5 sm:p-6 border border-ink-700 hover:border-gold/30 transition-colors">
                      <p className="font-display text-3xl sm:text-4xl text-gold mb-1" style={{ fontFamily: 'var(--font-display)' }}>{s.num}</p>
                      <p className="text-ink-400 text-xs sm:text-sm">{s.label}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">What We Offer</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              More than a<br /><em className="not-italic text-ink-300">pay cheque.</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {benefits.map(b => (
              <StaggerItem key={b.title}>
                <div className="group p-5 sm:p-7 rounded-2xl border border-cream-200 hover:border-gold/40 hover:bg-white transition-all duration-300 h-full">
                  <h3 className="font-display text-xl sm:text-2xl text-ink-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>{b.title}</h3>
                  <p className="text-ink-400 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── OPEN ROLES ───────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-8 sm:mb-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
              <div>
                <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Open Positions</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
                  {filtered.length} role{filtered.length !== 1 ? 's' : ''} available.
                </h2>
              </div>
              <div className="flex gap-2 flex-wrap">
                {depts.map(d => (
                  <button
                    key={d}
                    onClick={() => setFilter(d)}
                    className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-mono font-medium transition-all border ${
                      filter === d
                        ? 'bg-ink-900 text-white border-ink-900'
                        : 'bg-white text-ink-500 border-cream-300 hover:border-ink-400'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="space-y-3 sm:space-y-4">
            {filtered.map((job, i) => {
              const colors = deptColors[job.dept]
              return (
                <AnimatedSection key={job.title} delay={i * 0.06}>
                  <div className="group p-5 sm:p-7 rounded-2xl border border-cream-200 hover:border-gold/30 hover:shadow-sm transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                          <span
                            className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full"
                            style={{ backgroundColor: colors.bg, color: colors.text }}
                          >
                            {job.dept}
                          </span>
                          <span className="text-[10px] font-mono text-ink-400 bg-cream-100 px-2.5 py-1 rounded-full">{job.level}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl text-ink-900 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{job.title}</h3>
                        <p className="text-ink-400 text-sm leading-relaxed mb-3 sm:mb-4">{job.desc}</p>
                        <div className="flex flex-wrap gap-3 sm:gap-4 text-xs text-ink-400 font-mono">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                        </div>
                      </div>
                      <Link
                        to="/contact"
                        className="shrink-0 inline-flex items-center gap-2 bg-ink-900 text-white text-xs font-mono font-medium px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 self-start"
                      >
                        Apply <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream-50 border-t border-cream-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 mb-5 sm:mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Don't see your<br /><em className="not-italic text-gold">perfect role?</em>
            </h2>
            <p className="text-ink-400 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
              We're always interested in exceptional people. Send us your profile and we'll reach out when the right opportunity opens.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-ink-900 text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 text-sm sm:text-base">
              Send Your Profile <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
