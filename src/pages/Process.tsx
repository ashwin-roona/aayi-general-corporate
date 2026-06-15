import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const phases = [
  {
    num: '01', title: 'Discovery', duration: '1–2 weeks', color: '#F5F0E8', accent: '#C8A96E',
    desc: 'We immerse ourselves in your world. Deep stakeholder interviews, competitive landscape analysis, and market research to map the full picture.',
    activities: ['Stakeholder interviews', 'Competitive audit', 'Market mapping', 'Problem definition', 'Opportunity sizing'],
    output: 'Discovery Report + Strategic Brief',
  },
  {
    num: '02', title: 'Strategy', duration: '2–3 weeks', color: '#EDE8FF', accent: '#7C3AED',
    desc: 'Insight transforms into direction. We develop the strategic roadmap — positioning, priorities, and a clear path from where you are to where you want to be.',
    activities: ['Strategic positioning', 'OKR & goal design', 'Go-to-market planning', 'Risk assessment', 'Board-ready narrative'],
    output: 'Strategy Document + Growth Roadmap',
  },
  {
    num: '03', title: 'Design & Build', duration: '4–12 weeks', color: '#E8F5E9', accent: '#2E7D32',
    desc: "Strategy made tangible. Whether it's a brand identity, a digital product, or a marketing programme — our teams execute with rigour and craft.",
    activities: ['Brand development', 'Product design', 'Engineering sprints', 'Content creation', 'Iterative testing'],
    output: 'Delivered Assets + Documentation',
  },
  {
    num: '04', title: 'Launch', duration: '1–2 weeks', color: '#FFF3E0', accent: '#E65100',
    desc: 'Execution excellence at the moment that counts. We manage the rollout, coordinate stakeholders, and ensure nothing falls through the cracks.',
    activities: ['Launch coordination', 'Stakeholder communication', 'Channel activation', 'Performance baseline', 'Team enablement'],
    output: 'Launch Playbook + Baseline Report',
  },
  {
    num: '05', title: 'Optimise', duration: 'Ongoing', color: '#F5F0E8', accent: '#C8A96E',
    desc: "The work doesn't stop at launch. We measure, learn, and iterate — compounding results over time with continuous improvement cycles.",
    activities: ['Performance monitoring', 'A/B testing', 'Reporting & analytics', 'Quarterly reviews', 'Strategic updates'],
    output: 'Monthly Reports + Quarterly Strategy',
  },
]

const principles = [
  { title: 'No Handoffs', desc: 'The team you meet in the pitch is the team that does the work. No bait-and-switch.' },
  { title: 'Embedded Transparency', desc: 'Weekly syncs, shared workspaces, and real-time dashboards. You always know where things stand.' },
  { title: 'Evidence Over Opinion', desc: 'Every recommendation is backed by data. We challenge our own assumptions before we challenge yours.' },
  { title: 'Speed With Depth', desc: "We move fast — but never at the expense of rigour. Quality and pace are not in conflict here." },
]

export default function Process() {
  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">How We Work</p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              A process built<br /><em className="not-italic text-gold">for results.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              Every AAYI engagement follows a proven five-phase framework designed to move from ambiguity to impact — efficiently, and without surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── PHASES ───────────────────────────────── */}
      <section className="py-10 sm:py-14 lg:py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="space-y-4 sm:space-y-6">
            {phases.map((phase, i) => (
              <AnimatedSection key={phase.num} delay={i * 0.08}>
                <div
                  className="rounded-2xl p-6 sm:p-8 lg:p-10 border transition-all duration-300"
                  style={{ backgroundColor: phase.color, borderColor: `${phase.accent}30` }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
                    {/* Left */}
                    <div className="md:col-span-1">
                      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <span className="font-mono text-xs font-medium" style={{ color: phase.accent }}>{phase.num}</span>
                        <span
                          className="text-[10px] font-mono px-2.5 py-1 rounded-full border"
                          style={{ color: phase.accent, borderColor: `${phase.accent}40`, backgroundColor: `${phase.accent}10` }}
                        >
                          {phase.duration}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-ink-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>{phase.title}</h2>
                      <p className="text-ink-500 text-sm leading-relaxed">{phase.desc}</p>
                    </div>

                    {/* Activities */}
                    <div>
                      <p className="text-xs font-mono font-medium tracking-[0.2em] uppercase text-ink-400 mb-3 sm:mb-4">Key Activities</p>
                      <ul className="space-y-2">
                        {phase.activities.map(a => (
                          <li key={a} className="flex items-center gap-2 text-sm text-ink-600">
                            <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: phase.accent }} />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Output */}
                    <div>
                      <p className="text-xs font-mono font-medium tracking-[0.2em] uppercase text-ink-400 mb-3 sm:mb-4">Deliverable</p>
                      <div
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium"
                        style={{ backgroundColor: `${phase.accent}15`, color: phase.accent }}
                      >
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        {phase.output}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Our Principles</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Why clients<br /><em className="not-italic text-ink-300">trust the process.</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {principles.map((p, i) => (
              <StaggerItem key={i}>
                <div className="group p-5 sm:p-7 rounded-2xl border border-cream-200 hover:border-gold/40 hover:bg-cream-50 transition-all duration-300 h-full">
                  <h3 className="font-display text-xl sm:text-2xl text-ink-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>{p.title}</h3>
                  <p className="text-ink-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TIMELINE STATS ───────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.12} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            {[
              { num: '6–16', label: 'Weeks to launch', sub: 'Average end-to-end engagement' },
              { num: '120+', label: 'Engagements run', sub: 'Across 8 industries' },
              { num: '98%', label: 'On-time delivery', sub: 'Against agreed milestones' },
              { num: '4.9', label: 'Client rating', sub: 'Average across all projects' },
            ].map(s => (
              <StaggerItem key={s.num}>
                <div className="text-center">
                  <p className="font-display text-4xl sm:text-5xl lg:text-6xl text-gold mb-2" style={{ fontFamily: 'var(--font-display)' }}>{s.num}</p>
                  <p className="text-white font-semibold text-xs sm:text-sm mb-1">{s.label}</p>
                  <p className="text-ink-500 text-xs">{s.sub}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream-50 border-t border-cream-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 mb-5 sm:mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to start<br /><em className="not-italic text-gold">the process?</em>
            </h2>
            <p className="text-ink-400 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
              Book a free 30-minute discovery call. No pitch, no pressure — just an honest conversation about your goals.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-ink-900 text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 text-sm sm:text-base">
              Book a Discovery Call <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
