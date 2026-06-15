import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'
import { useParallax } from '../hooks/useScrollAnimation'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4'

const SENSITIVITY = 0.8

function useVideoScrub(videoRef: React.RefObject<HTMLVideoElement>) {
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let prevX = 0
    let targetTime = 0
    let seeking = false

    const seekNext = () => {
      if (!video.duration) return
      const clamped = Math.max(0, Math.min(targetTime, video.duration))
      if (Math.abs(video.currentTime - clamped) > 0.01) {
        video.currentTime = clamped
        seeking = true
      } else {
        seeking = false
      }
    }

    const onSeeked = () => { seeking = false; seekNext() }

    const onMouseMove = (e: MouseEvent) => {
      const delta = e.clientX - prevX
      prevX = e.clientX
      if (!video.duration) return
      targetTime += (delta / window.innerWidth) * SENSITIVITY * video.duration
      targetTime = Math.max(0, Math.min(targetTime, video.duration))
      if (!seeking) seekNext()
    }

    video.addEventListener('seeked', onSeeked)
    window.addEventListener('mousemove', onMouseMove)
    return () => {
      video.removeEventListener('seeked', onSeeked)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [videoRef])
}

const services = [
  { num: '01', title: 'Strategy', desc: 'Market intelligence, competitive positioning, and growth blueprints for ambitious organisations.', tags: ['Market Research', 'Go-to-Market', 'OKR Design'] },
  { num: '02', title: 'Design', desc: 'Brand identity, product interfaces, and design systems built to create lasting impressions.', tags: ['Brand Identity', 'UI/UX Design', 'Design Systems'] },
  { num: '03', title: 'Technology', desc: 'Full-stack product development, cloud architecture, and digital transformation programmes.', tags: ['Web Development', 'Cloud', 'APIs'] },
  { num: '04', title: 'Growth', desc: 'Performance marketing, SEO, conversion optimisation, and revenue acceleration frameworks.', tags: ['Performance', 'SEO', 'Analytics'] },
]

const projects = [
  { num: '001', title: 'Apex Financial', category: 'Strategy + Brand', year: '2024', color: '#F5F0E8', accent: '#C8A96E', desc: 'Full rebrand and market repositioning for a leading investment firm.' },
  { num: '002', title: 'Meridian Health', category: 'Technology + Design', year: '2024', color: '#EDE8FF', accent: '#7C3AED', desc: 'Patient engagement platform redesigned for 3× conversion uplift.' },
  { num: '003', title: 'Orbit Logistics', category: 'Growth + Strategy', year: '2023', color: '#E8F5E9', accent: '#2E7D32', desc: 'Revenue acceleration programme that delivered 240% YoY growth.' },
]

const stats = [
  { num: '120+', label: 'Projects Delivered' },
  { num: '98%', label: 'Client Retention' },
  { num: '$2.4B', label: 'Value Created' },
  { num: '12', label: 'Industry Awards' },
]

const testimonials = [
  { quote: 'AAYI transformed our market position in under 6 months. The strategy team is world-class.', name: 'Arjun Mehta', role: 'CEO, Apex Financial' },
  { quote: 'The design work elevated our brand to a league we never thought possible. Incredible attention to detail.', name: 'Priya Sharma', role: 'CPO, Meridian Health' },
  { quote: "Our digital revenue tripled after the AAYI growth programme. They don't just promise — they deliver.", name: 'Vikram Reddy', role: 'Founder, Orbit Logistics' },
]

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 12
    const y = -((e.clientY - r.top) / r.height - 0.5) * 12
    el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.02,1.02,1.02)`
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)'
  }
  return (
    <div ref={ref} className={`card-3d ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.4s ease, box-shadow 0.4s ease' }}>
      {children}
    </div>
  )
}

const TICKER_ITEMS = ['Strategy', 'Design', 'Technology', 'Growth', 'Innovation', 'Execution']

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { ref: parallaxRef, offset } = useParallax(0.25)
  const [pillsVisible, setPillsVisible] = useState(false)

  useVideoScrub(videoRef)

  const { displayed, done } = useTypewriter({
    text: "We build foundations for tomorrow's market leaders. Bold strategy. Precise design. Relentless execution.",
    speed: 32,
    startDelay: 800,
  })

  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className="page-enter">
      {/* ── HERO ───────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden bg-ink-900">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-[70%_center] z-0"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/25 via-black/10 to-black/40" />

        <div className="absolute inset-0 z-10 flex flex-col justify-end md:justify-center px-5 sm:px-8 md:px-10 pb-16 md:pb-0 pt-24 md:pt-0">
          <div className="max-w-xl w-full relative z-10">
            <p
              className="pointer-events-none select-none mb-4 sm:mb-5 text-white/80 leading-[1.3]"
              style={{ fontSize: 'clamp(13px, 2.5vw, 20px)', fontWeight: 400, filter: 'blur(3.5px)' }}
            >
              Hey there, meet AAYI,<br />
              Your strategic partner for what's next
            </p>

            <p
              className="text-white mb-5 sm:mb-6 leading-[1.35]"
              style={{ fontSize: 'clamp(15px, 3.2vw, 24px)', fontWeight: 400, minHeight: '4em' }}
            >
              {displayed}
              {!done && <span className="typewriter-cursor" />}
            </p>

            <div
              className="flex flex-wrap"
              style={{
                opacity: pillsVisible ? 1 : 0,
                transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              {['Pitch us an idea', 'Come work here', 'Send a brief hello', 'See how we operate'].map(label => (
                <Link key={label} to="/contact" className="pill-white">{label}</Link>
              ))}
              <button
                className="pill-outline"
                onClick={() => { navigator.clipboard?.writeText('hello@aayi.in') }}
              >
                <span>Reach us: <span className="underline underline-offset-1">hello@aayi.in</span></span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="3" width="7" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <rect x="4" y="1" width="7" height="8" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <p className="text-white/50 text-[10px] tracking-[0.25em] uppercase font-mono">Scroll</p>
          <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────── */}
      <section className="bg-cream-50 border-y border-cream-200 py-3 sm:py-4 overflow-hidden">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 text-ink-400 font-mono text-xs sm:text-sm uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
        <FloatingParticles count={12} color="#C8A96E" opacity={0.18} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <AnimatedSection className="mb-10 sm:mb-16">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">What We Do</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-ink-900 leading-[1.05] max-w-xl" style={{ fontFamily: 'var(--font-display)' }}>
              Four disciplines,<br /><em className="not-italic text-ink-300">one vision.</em>
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map((svc) => (
              <StaggerItem key={svc.num}>
                <TiltCard className="group bg-cream-50 border border-cream-200 rounded-2xl p-5 sm:p-7 h-full flex flex-col hover:border-gold/40 hover:bg-cream-100 transition-colors duration-300">
                  <span className="font-mono text-xs text-gold mb-4 block">{svc.num}</span>
                  <h3 className="font-display text-xl sm:text-2xl text-ink-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>{svc.title}</h3>
                  <p className="text-ink-400 text-sm leading-relaxed flex-1 mb-6">{svc.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {svc.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-ink-400 bg-white border border-cream-200 px-3 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.2} className="mt-8 sm:mt-10 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 border-b border-ink-200 pb-1 hover:border-ink-900 transition-colors">
              Explore all services <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ABOUT TEASER ────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-28 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={10} color="#ffffff" opacity={0.06} />
        <div ref={parallaxRef} className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="left">
              <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-6">Who We Are</p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white leading-[1.05] mb-6 sm:mb-8"
                style={{ fontFamily: 'var(--font-display)', transform: `translateY(${offset * 0.3}px)` }}
              >
                We don't just advise.<br /><em className="not-italic text-gold">We build.</em>
              </h2>
              <p className="text-ink-300 text-base leading-relaxed mb-4 sm:mb-6 max-w-md">
                Founded in Chennai in 2018, AAYI is a multi-disciplinary firm of strategists, designers, and engineers who partner with ambitious companies to build what's next.
              </p>
              <p className="text-ink-400 text-sm leading-relaxed mb-8 sm:mb-10 max-w-md">
                We've helped 120+ companies across 15 industries navigate complex transitions, launch new products, and achieve sustainable competitive advantage.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-white border border-white/20 rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white hover:text-ink-900 transition-all duration-300">
                Our story <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 lg:mt-0">
              {stats.map((stat) => (
                <TiltCard key={stat.num} className="bg-ink-800 border border-ink-700 rounded-2xl p-5 sm:p-6 hover:border-gold/30 transition-colors">
                  <p className="font-display text-3xl sm:text-4xl text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>{stat.num}</p>
                  <p className="text-ink-400 text-xs font-mono tracking-wide uppercase">{stat.label}</p>
                </TiltCard>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK ────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16 flex items-end justify-between gap-4 sm:gap-6 flex-wrap">
            <div>
              <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Selected Work</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
                Projects that<br /><em className="not-italic text-ink-300">moved markets.</em>
              </h2>
            </div>
            <Link to="/work" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 border-b border-ink-200 pb-1 hover:border-ink-900 transition-colors shrink-0">
              View all work <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projects.map((proj) => (
              <StaggerItem key={proj.num}>
                <TiltCard className="group rounded-2xl overflow-hidden border border-cream-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer">
                  <div className="h-44 sm:h-52 relative overflow-hidden flex items-center justify-center" style={{ background: proj.color }}>
                    <FloatingParticles count={6} color={proj.accent} opacity={0.4} />
                    <span className="font-display text-6xl sm:text-7xl font-bold opacity-10 select-none" style={{ color: proj.accent }}>{proj.num}</span>
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center border border-black/10 bg-white/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 bg-white">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-mono text-gold tracking-wide uppercase">{proj.category}</span>
                      <span className="text-xs font-mono text-ink-400">{proj.year}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl text-ink-900 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{proj.title}</h3>
                    <p className="text-ink-400 text-sm leading-relaxed">{proj.desc}</p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-28 bg-cream-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-10 sm:mb-16 text-center">
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-4">Client Stories</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-ink-900 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Trusted by leaders<br /><em className="not-italic text-ink-300">who demand more.</em>
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <TiltCard className="bg-white border border-cream-200 rounded-2xl p-6 sm:p-8 hover:border-gold/30 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="text-gold text-4xl font-display mb-5 leading-none">&ldquo;</div>
                  <p className="text-ink-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 font-light italic flex-1">{t.quote}</p>
                  <div className="border-t border-cream-200 pt-4 sm:pt-5">
                    <p className="text-sm font-semibold text-ink-900">{t.name}</p>
                    <p className="text-xs text-ink-400 mt-0.5 font-mono">{t.role}</p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA STRIP ────────────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-ink-900 relative overflow-hidden">
        <FloatingParticles count={14} color="#C8A96E" opacity={0.2} />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <AnimatedSection>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-6">Ready to Start?</p>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.02] mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let's build something<br /><em className="not-italic text-gold">extraordinary together.</em>
            </h2>
            <p className="text-ink-300 text-sm sm:text-base leading-relaxed mb-8 sm:mb-12 max-w-lg mx-auto">
              Whether you're a startup finding your footing or an enterprise pushing new frontiers, we have the expertise to take you there.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold text-ink-900 font-semibold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold-light transition-colors text-sm sm:text-base"
              >
                Start a Conversation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-white/10 transition-colors text-sm sm:text-base"
              >
                See Our Work
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
