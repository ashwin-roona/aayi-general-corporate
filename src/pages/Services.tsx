import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Plus, Minus } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const services = [
  {
    id: 'strategy', num: '01', title: 'Strategy',
    headline: 'Win your category, not just your quarter.',
    desc: 'We build the strategic foundations that let ambitious organisations move faster, smarter, and with conviction.',
    capabilities: ['Market Research & Sizing', 'Competitive Intelligence', 'Go-to-Market Strategy', 'OKR & KPI Design', 'M&A Advisory', 'Crisis Strategy'],
    color: '#F5F0E8', accentColor: '#C8A96E',
    deliverables: ['Market Map', 'Strategy Brief', 'Growth Roadmap', 'Board Presentation'],
  },
  {
    id: 'design', num: '02', title: 'Design',
    headline: 'Brand identities that command attention.',
    desc: 'From logos to entire design systems, we craft visual languages that communicate authority and build recognition.',
    capabilities: ['Brand Identity & Logo', 'Design Systems', 'UI/UX Design', 'Motion & Animation', 'Packaging Design', 'Art Direction'],
    color: '#EDE8FF', accentColor: '#7C3AED',
    deliverables: ['Brand Guidelines', 'Design System', 'UI Kit', 'Style Guide'],
  },
  {
    id: 'technology', num: '03', title: 'Technology',
    headline: 'Digital products that users love and scale.',
    desc: 'Full-stack product development, cloud architecture, and digital transformation for organisations that demand excellence.',
    capabilities: ['Web Development', 'Mobile Applications', 'Cloud Architecture', 'API Development', 'Data Engineering', 'DevOps & CI/CD'],
    color: '#E8F5E9', accentColor: '#2E7D32',
    deliverables: ['Technical Spec', 'MVP / Product', 'API Docs', 'Infrastructure Plan'],
  },
  {
    id: 'growth', num: '04', title: 'Growth',
    headline: 'Revenue acceleration at every stage.',
    desc: 'Performance marketing, conversion optimisation, and full-funnel strategies that compound over time.',
    capabilities: ['Performance Marketing', 'SEO & Content', 'Conversion Optimisation', 'Email & Automation', 'Analytics & Attribution', 'Partner Marketing'],
    color: '#FFF3E0', accentColor: '#E65100',
    deliverables: ['Growth Plan', 'Funnel Audit', 'Channel Strategy', 'Monthly Report'],
  },
]

const industries = [
  'Financial Services', 'Healthcare & Life Sciences', 'Consumer & Retail',
  'Technology & SaaS', 'Real Estate', 'Education', 'Logistics', 'Energy',
]

export default function Services() {
  const [activeService, setActiveService] = useState<string | null>(null)

  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={12} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Our Services</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              Four disciplines.<br /><em className="not-italic text-gold">Endless possibilities.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              We offer a fully integrated set of capabilities that work best together — but are also available independently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ACCORDION ───────────────────── */}
      <section className="py-8 sm:py-10 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="space-y-3">
            {services.map((svc) => {
              const isOpen = activeService === svc.id
              return (
                <div key={svc.id} className="rounded-2xl overflow-hidden border border-cream-200 bg-white transition-all duration-300 hover:border-ink-200">
                  <button
                    className="w-full flex items-center justify-between p-5 sm:p-7 text-left gap-4"
                    onClick={() => setActiveService(isOpen ? null : svc.id)}
                  >
                    <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-xs text-gold w-6 sm:w-8 shrink-0">{svc.num}</span>
                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-ink-900 truncate" style={{ fontFamily: 'var(--font-display)' }}>{svc.title}</h3>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <span className="hidden lg:block text-sm text-ink-400 max-w-xs text-right">{svc.headline}</span>
                      {isOpen ? <Minus className="w-5 h-5 text-gold shrink-0" /> : <Plus className="w-5 h-5 text-ink-400 shrink-0" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 sm:pb-8">
                          <div
                            className="rounded-xl p-5 sm:p-8 mb-5 sm:mb-6 relative overflow-hidden"
                            style={{ background: svc.color }}
                          >
                            <FloatingParticles count={5} color={svc.accentColor} opacity={0.3} />
                            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                              <div className="sm:col-span-2">
                                <h4 className="font-display text-xl sm:text-2xl mb-3" style={{ fontFamily: 'var(--font-display)', color: svc.accentColor }}>{svc.headline}</h4>
                                <p className="text-ink-600 text-sm leading-relaxed">{svc.desc}</p>
                              </div>
                              <div>
                                <p className="text-xs font-mono font-medium tracking-widest uppercase text-ink-400 mb-3">Deliverables</p>
                                <ul className="space-y-1.5">
                                  {svc.deliverables.map(d => (
                                    <li key={d} className="text-sm text-ink-600 flex items-center gap-2">
                                      <span className="w-1 h-1 rounded-full shrink-0" style={{ background: svc.accentColor }} />
                                      {d}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-mono font-medium tracking-widest uppercase text-ink-400 mb-4">Capabilities</p>
                            <div className="flex flex-wrap gap-2">
                              {svc.capabilities.map(cap => (
                                <span key={cap} className="text-xs sm:text-sm font-mono text-ink-600 bg-cream-50 border border-cream-200 px-3 py-1.5 rounded-full">
                                  {cap}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ───────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-14">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Industries</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              We've worked across<br /><em className="not-italic text-ink-300">every major sector.</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {industries.map((ind, i) => (
              <StaggerItem key={ind}>
                <div className="group p-4 sm:p-5 rounded-xl border border-cream-200 hover:border-gold/50 hover:bg-cream-50 transition-all duration-300 flex items-center gap-2 sm:gap-3">
                  <span className="font-mono text-xs text-gold opacity-60 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-xs sm:text-sm font-medium text-ink-700 group-hover:text-ink-900 transition-colors">{ind}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={12} color="#C8A96E" opacity={0.2} />
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-5 sm:mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Not sure which service<br /><em className="not-italic text-gold">you need?</em>
            </h2>
            <p className="text-ink-300 mb-8 sm:mb-10 text-sm sm:text-base">Tell us about your challenge. We'll recommend the right starting point — no obligation.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-ink-900 font-semibold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold-light transition-colors text-sm sm:text-base">
              Book a Free Consult <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
