import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../components/AnimatedSection'
import FloatingParticles from '../components/FloatingParticles'

const articles = [
  {
    id: 1, title: 'Why Most Corporate Strategies Fail Before They Even Begin',
    category: 'Strategy', author: 'Aryan Iyer', date: 'May 28, 2025', readTime: '8 min read',
    excerpt: "The problem isn't the strategy. It's the gap between the room where it was made and the rest of the organisation. Here's how to close it.",
    featured: true, color: '#F5F0E8', accent: '#C8A96E',
  },
  {
    id: 2, title: 'The Death of the Logo-First Brief',
    category: 'Design', author: 'Priya Nair', date: 'May 14, 2025', readTime: '6 min read',
    excerpt: "Brands that start with a logo end up with one. Brands that start with a purpose end up with a movement. The brief matters more than the output.",
    featured: false, color: '#EDE8FF', accent: '#7C3AED',
  },
  {
    id: 3, title: 'Five Metrics That Actually Predict Growth',
    category: 'Growth', author: 'Sindhu Rao', date: 'Apr 30, 2025', readTime: '5 min read',
    excerpt: "Vanity metrics feel good and prove nothing. The companies we've helped grow 3× all tracked these five numbers obsessively.",
    featured: false, color: '#FFF3E0', accent: '#E65100',
  },
  {
    id: 4, title: 'Building for Scale Without Breaking What Works',
    category: 'Technology', author: 'Kiran Mehta', date: 'Apr 16, 2025', readTime: '10 min read',
    excerpt: "Every engineering team faces the moment when the architecture that got you here won't get you there. How to navigate it without a rewrite.",
    featured: false, color: '#E8F5E9', accent: '#2E7D32',
  },
  {
    id: 5, title: 'The $2.4B Question: How We Think About Enterprise Valuation',
    category: 'Strategy', author: 'Aditi Sharma', date: 'Apr 2, 2025', readTime: '12 min read',
    excerpt: "Valuation is as much story as it is spreadsheet. The companies commanding premium multiples share a common trait — and it's not their revenue.",
    featured: false, color: '#F5F0E8', accent: '#C8A96E',
  },
  {
    id: 6, title: 'Why We Measure Design Success in Business Terms',
    category: 'Design', author: 'Rohan Das', date: 'Mar 19, 2025', readTime: '7 min read',
    excerpt: "The design-to-revenue link is real and measurable. Here's our framework for proving design value to boards and leadership teams.",
    featured: false, color: '#EDE8FF', accent: '#7C3AED',
  },
]

const categories = ['All', 'Strategy', 'Design', 'Technology', 'Growth']

const categoryColors: Record<string, { bg: string; text: string }> = {
  Strategy: { bg: '#F5F0E8', text: '#C8A96E' },
  Design: { bg: '#EDE8FF', text: '#7C3AED' },
  Technology: { bg: '#E8F5E9', text: '#2E7D32' },
  Growth: { bg: '#FFF3E0', text: '#E65100' },
}

export default function Journal() {
  const [filter, setFilter] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const featured = articles.find(a => a.featured)!
  const rest = articles.filter(a => !a.featured)
  const displayed = filter === 'All' ? rest : rest.filter(a => a.category === filter)

  return (
    <main className="page-enter pt-20 sm:pt-24">
      {/* ── HERO ─────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.15} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">AAYI Journal</p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ink-900 leading-[1.02] max-w-4xl mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Ideas that<br /><em className="not-italic text-gold">move things forward.</em>
            </h1>
            <p className="text-ink-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              Thinking from our team on strategy, design, technology, and growth. Written for leaders who want to think differently about what's possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED ─────────────────────────────── */}
      <section className="py-6 sm:py-8 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection>
            <div
              className="rounded-2xl sm:rounded-3xl p-7 sm:p-10 lg:p-14 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-500"
              style={{ backgroundColor: featured.color }}
            >
              <FloatingParticles count={6} color={featured.accent} opacity={0.2} />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
                    <span className="text-[10px] font-mono font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: `${featured.accent}20`, color: featured.accent }}>Featured</span>
                    <span className="text-[10px] font-mono font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: `${featured.accent}20`, color: featured.accent }}>{featured.category}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-ink-900 leading-[1.1] mb-4 sm:mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                    {featured.title}
                  </h2>
                  <p className="text-ink-500 text-sm sm:text-base leading-relaxed">{featured.excerpt}</p>
                </div>
                <div className="flex flex-col justify-between gap-6 sm:gap-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${featured.accent}20`, color: featured.accent }}>
                        {featured.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-ink-900 text-sm font-medium">{featured.author}</p>
                        <p className="text-ink-400 text-xs font-mono">{featured.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-ink-400 text-xs font-mono">
                      <Clock className="w-3 h-3" />{featured.readTime}
                    </div>
                  </div>
                  <button
                    className="self-start inline-flex items-center gap-2 text-sm font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300"
                    style={{ backgroundColor: featured.accent, color: '#fff' }}
                  >
                    Read Article <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ARTICLES GRID ────────────────────────── */}
      <section className="py-10 sm:py-14 lg:py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AnimatedSection className="mb-8 sm:mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs font-mono font-medium tracking-[0.2em] uppercase text-ink-400">All Articles</p>
              <div className="flex gap-2 flex-wrap">
                {categories.map(c => (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-mono font-medium transition-all border ${
                      filter === c
                        ? 'bg-ink-900 text-white border-ink-900'
                        : 'bg-white text-ink-500 border-cream-300 hover:border-ink-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {displayed.map(article => {
              const colors = categoryColors[article.category]
              return (
                <StaggerItem key={article.id}>
                  <div
                    className="group rounded-2xl overflow-hidden border border-cream-200 hover:border-transparent hover:shadow-md transition-all duration-300 cursor-pointer h-full flex flex-col"
                  >
                    <div className="p-6 sm:p-8 flex-1 flex flex-col" style={{ backgroundColor: article.color }}>
                      <div className="flex items-center gap-2 mb-4 sm:mb-5">
                        <span className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: `${article.accent}20`, color: article.accent }}>
                          {article.category}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl text-ink-900 leading-[1.2] mb-3 sm:mb-4 flex-1" style={{ fontFamily: 'var(--font-display)' }}>
                        {article.title}
                      </h3>
                      <p className="text-ink-500 text-sm leading-relaxed mb-5 sm:mb-6">{article.excerpt}</p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/10">
                        <div>
                          <p className="text-ink-700 text-xs font-medium">{article.author}</p>
                          <p className="text-ink-400 text-[10px] font-mono mt-0.5">{article.date} · {article.readTime}</p>
                        </div>
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: article.accent }} />
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-ink-900 relative overflow-hidden noise-overlay">
        <FloatingParticles count={10} color="#C8A96E" opacity={0.12} />
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <AnimatedSection>
            <p className="text-xs font-mono font-medium tracking-[0.25em] uppercase text-gold mb-5 sm:mb-6">The AAYI Brief</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Ideas in your inbox,<br /><em className="not-italic text-gold">every fortnight.</em>
            </h2>
            <p className="text-ink-400 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
              Our best thinking, curated into a 5-minute read. No noise, no sales. Just sharp ideas for ambitious leaders.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-gold font-mono text-sm border border-gold/30 px-6 py-4 rounded-full bg-gold/10">
                You're in. See you in the next issue.
              </div>
            ) : (
              <form
                onSubmit={e => { e.preventDefault(); setSubscribed(true) }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  required type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3.5 sm:py-4 rounded-full bg-ink-800 border border-ink-700 text-white placeholder:text-ink-500 focus:outline-none focus:border-gold transition-colors text-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 sm:py-4 rounded-full bg-gold text-ink-900 font-medium text-sm hover:bg-white transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
                >
                  Subscribe <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream-50 border-t border-cream-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink-900 mb-5 sm:mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to apply<br /><em className="not-italic text-gold">these ideas?</em>
            </h2>
            <p className="text-ink-400 mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
              Reading is just the start. Let's talk about what's possible for your organisation.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-ink-900 text-white font-medium px-7 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold hover:text-ink-900 transition-all duration-300 text-sm sm:text-base">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
