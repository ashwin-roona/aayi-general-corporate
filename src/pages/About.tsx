import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const values = [
  { num: '01', title: 'Precision', desc: 'Every decision is evidence-based. We run on data, not assumptions, and measure what matters.' },
  { num: '02', title: 'Integrity', desc: "We say what we mean and mean what we say. Our clients trust us with their most important challenges." },
  { num: '03', title: 'Ambition', desc: "We don't do incremental. We partner with leaders who want to redefine their category." },
  { num: '04', title: 'Craft', desc: "Excellence in execution is non-negotiable. Whether it's a strategy deck or a pixel — details matter." },
]

const team = [
  { name: 'Aryan Iyer', role: 'Founder & CEO', exp: '14 yrs', focus: 'Corporate Strategy', init: 'AI' },
  { name: 'Priya Nair', role: 'Chief Design Officer', exp: '11 yrs', focus: 'Brand & Experience', init: 'PN' },
  { name: 'Kiran Mehta', role: 'Chief Technology Officer', exp: '13 yrs', focus: 'Product & Engineering', init: 'KM' },
  { name: 'Sindhu Rao', role: 'Head of Growth', exp: '9 yrs', focus: 'Revenue & Marketing', init: 'SR' },
  { name: 'Aditi Sharma', role: 'Strategy Director', exp: '10 yrs', focus: 'Market Intelligence', init: 'AS' },
  { name: 'Rohan Das', role: 'Design Lead', exp: '8 yrs', focus: 'UI/UX Design', init: 'RD' },
]

const timeline = [
  { year: '2018', event: 'Founded', detail: 'AAYI started as a two-person strategy boutique in Chennai.' },
  { year: '2019', event: 'First Scale', detail: 'Grew to 12 people and launched design practice.' },
  { year: '2021', event: 'Tech Division', detail: 'Launched full-stack technology arm, tripling capability.' },
  { year: '2022', event: 'Expansion', detail: 'Opened Bengaluru office. Crossed ₹10Cr annual revenue.' },
  { year: '2023', event: 'Recognition', detail: 'Named Top 50 Strategy Firms in India by Economic Times.' },
  { year: '2024', event: 'Today', detail: "120+ clients, 4 offices, and building what's next." },
]

export default function About() {
  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25,0.46,0.45,0.94] }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">About AAYI</p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              We build what others <em className="not-italic text-gold">only imagine.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              AAYI is a premier multi-disciplinary firm combining corporate strategy, brand design, and technology to help ambitious companies define and dominate their categories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <AnimatedSection direction="left">
              <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Our Story</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.1] mb-6 sm:mb-8" style={{ fontFamily: 'var(--font-display)' }}>
                From a shared conviction that better is possible.
              </h2>
              <div className="space-y-4 sm:space-y-5 text-ink-500 leading-relaxed text-sm sm:text-base">
                <p>AAYI was founded in 2018 by Aryan Iyer and Priya Nair — two professionals who kept seeing the same problem: companies with great potential stuck in mediocre execution.</p>
                <p>We set out to be different. Not a traditional consultancy that hands you a report and walks away. Not an agency that just makes things look good. A genuine partner who rolls up their sleeves and builds with you.</p>
                <p>Today, with 60+ team members across Chennai, Bengaluru, Mumbai, and Dubai, AAYI operates at the intersection of strategy, design, and technology — providing the full capability set that modern companies need to compete.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.15}>
              <div className="bg-ink-900 rounded-2xl p-8 sm:p-10 relative overflow-hidden mt-2 lg:mt-0">
                <FloatingParticles count={8} color="#C8A96E" opacity={0.25} />
                <p className="text-gold font-display text-6xl sm:text-7xl leading-none mb-4 sm:mb-6 relative z-10" style={{ fontFamily: 'var(--font-display)' }}>&ldquo;</p>
                <p className="text-white text-lg sm:text-xl leading-relaxed font-light relative z-10 mb-6 sm:mb-8">
                  We didn't start AAYI to be the biggest firm in the room. We started it to be the most trusted one.
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gold flex items-center justify-center text-ink-900 font-bold font-mono text-sm">AI</div>
                  <div>
                    <p className="text-white font-semibold text-sm">Aryan Iyer</p>
                    <p className="text-ink-400 text-xs font-mono">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Our Values</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              The principles<br /><em className="not-italic text-ink-300">we live by.</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {values.map(v => (
              <StaggerItem key={v.num}>
                <div className="group p-5 sm:p-7 rounded-2xl border border-cream-200 hover:border-gold/40 hover:bg-cream-50 transition-all duration-300 h-full">
                  <span className="font-mono text-xs text-gold mb-4 block">{v.num}</span>
                  <h3 className="font-display text-xl sm:text-2xl text-ink-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>{v.title}</h3>
                  <p className="text-ink-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Our Journey</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Six years,<br /><em className="not-italic text-gold">one mission.</em>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-[50px] sm:left-[72px] top-0 bottom-0 w-px bg-ink-700 hidden sm:block" />
            <StaggerContainer className="space-y-0">
              {timeline.map((item, i) => (
                <StaggerItem key={i}>
                  <div className="flex gap-6 sm:gap-16 items-start py-6 sm:py-8 border-b border-ink-800 last:border-0 group">
                    <div className="flex-shrink-0 w-[50px] sm:w-[72px] relative">
                      <span className="font-mono text-gold text-xs sm:text-sm font-medium">{item.year}</span>
                      <div className="absolute right-[-9px] top-[2px] w-[5px] h-[5px] rounded-full bg-gold hidden sm:block group-hover:scale-150 transition-transform" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>{item.event}</h3>
                      <p className="text-ink-400 text-xs sm:text-sm">{item.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Leadership</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              The people<br /><em className="not-italic text-ink-300">behind the work.</em>
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {team.map(member => (
              <StaggerItem key={member.name}>
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-2xl bg-cream-100 border border-cream-200 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden group-hover:border-gold/40 transition-colors relative">
                    <FloatingParticles count={3} color="#C8A96E" opacity={0.3} />
                    <span className="font-display text-2xl sm:text-3xl text-ink-600 relative z-10" style={{ fontFamily: 'var(--font-display)' }}>
                      {member.init}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold text-ink-900 leading-tight">{member.name}</h3>
                  <p className="text-[10px] sm:text-xs text-gold font-mono mt-0.5">{member.role}</p>
                  <p className="text-[10px] sm:text-xs text-ink-400 mt-0.5 hidden sm:block">{member.focus}</p>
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
              Ready to partner<br /><em className="not-italic text-gold">with AAYI?</em>
            </h2>
            <p className="text-ink-400 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
              Let's start with a conversation about where you want to go.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-ink-900 text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 text-sm sm:text-base">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
