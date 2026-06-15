import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, Send } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const offices = [
  { city: 'Chennai', address: '14th Floor, Prestige Tower,\nAnna Salai, Chennai 600 002', tag: 'HQ' },
  { city: 'Bengaluru', address: '8th Floor, UB City,\nVittal Mallya Road, Bengaluru 560 001', tag: 'Tech Hub' },
  { city: 'Mumbai', address: 'Level 22, One BKC,\nBandra Kurla Complex, Mumbai 400 051', tag: 'Finance Hub' },
  { city: 'Dubai', address: 'Office 905, DIFC Gate,\nDubai International Financial Centre', tag: 'MENA' },
]

const services = ['Strategy', 'Design', 'Technology', 'Growth', 'Multiple Services', 'Not Sure Yet']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Contact Us</p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let's start a<br /><em className="not-italic text-gold">conversation.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              Whether you have a brief, a challenge, or just a question — our team is here to help. Reach out and we'll respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FORM + INFO ──────────────────────────── */}
      <section className="py-10 sm:py-14 lg:py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="left">
                {submitted ? (
                  <div className="bg-ink-900 rounded-2xl sm:rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
                    <FloatingParticles count={8} color="#C8A96E" opacity={0.2} />
                    <div className="relative z-10">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mx-auto mb-5 sm:mb-6">
                        <Send className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                        Message received.
                      </h2>
                      <p className="text-ink-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
                        Thank you for reaching out. A member of our team will be in touch within one business day.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Full Name *</label>
                        <input
                          required name="name" value={form.name} onChange={handleChange}
                          placeholder="Your name"
                          className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-gold transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Email Address *</label>
                        <input
                          required type="email" name="email" value={form.email} onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-gold transition-colors text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Company</label>
                        <input
                          name="company" value={form.company} onChange={handleChange}
                          placeholder="Your organisation"
                          className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-gold transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Phone</label>
                        <input
                          name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-gold transition-colors text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Service of Interest</label>
                      <select
                        name="service" value={form.service} onChange={handleChange}
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 focus:outline-none focus:border-gold transition-colors text-sm appearance-none"
                      >
                        <option value="">Select a service...</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-medium tracking-[0.15em] uppercase text-ink-500 mb-2">Message *</label>
                      <textarea
                        required name="message" value={form.message} onChange={handleChange}
                        rows={5} placeholder="Tell us about your project, challenge, or goal..."
                        className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl border border-cream-300 bg-white text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-gold transition-colors text-sm resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-ink-900 text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 text-sm sm:text-base"
                    >
                      Send Message <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8 sm:space-y-10">
              <AnimatedSection direction="right">
                <div className="space-y-4 sm:space-y-5">
                  <a href="mailto:hello@aayi.in" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-cream-300 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all shrink-0">
                      <Mail className="w-4 h-4 text-ink-500 group-hover:text-gold transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-gold tracking-widest uppercase mb-0.5">Email</p>
                      <p className="text-ink-900 text-sm font-medium">hello@aayi.in</p>
                    </div>
                  </a>
                  <a href="tel:+914422112233" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-cream-300 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all shrink-0">
                      <Phone className="w-4 h-4 text-ink-500 group-hover:text-gold transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-gold tracking-widest uppercase mb-0.5">Phone</p>
                      <p className="text-ink-900 text-sm font-medium">+91 44 2211 2233</p>
                    </div>
                  </a>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.1}>
                <div className="h-px bg-cream-200" />
                <div className="pt-6 sm:pt-8">
                  <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">Our Offices</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
                    {offices.map(o => (
                      <div key={o.city} className="flex gap-3 sm:gap-4 group">
                        <div className="mt-1 w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-cream-300 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
                          <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-ink-400 group-hover:text-gold transition-colors" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-ink-900 text-sm font-semibold">{o.city}</h3>
                            <span className="text-[10px] font-mono text-gold bg-gold/10 px-2 py-0.5 rounded-full">{o.tag}</span>
                          </div>
                          <p className="text-ink-400 text-xs leading-relaxed whitespace-pre-line">{o.address}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ── RESPONSE PROMISE ─────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={8} color="#C8A96E" opacity={0.12} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-ink-700 rounded-2xl overflow-hidden">
            {[
              { num: '< 24h', label: 'Response Time', sub: 'We reply to every enquiry within one business day.' },
              { num: '100%', label: 'Confidential', sub: 'All conversations are covered under NDA on request.' },
              { num: 'Free', label: 'First Consult', sub: '30-minute discovery call, no obligation, no sales pitch.' },
            ].map(item => (
              <StaggerItem key={item.num}>
                <div className="bg-ink-900 p-7 sm:p-10 text-center hover:bg-ink-800 transition-colors">
                  <p className="font-display text-4xl sm:text-5xl text-gold mb-3" style={{ fontFamily: 'var(--font-display)' }}>{item.num}</p>
                  <p className="font-semibold text-white text-sm mb-2">{item.label}</p>
                  <p className="text-ink-400 text-xs leading-relaxed">{item.sub}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  )
}
