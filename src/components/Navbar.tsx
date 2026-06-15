import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'
import aayilogo from "../../assets/images/aayi-logo.png"

const navLinks = [
  { label: 'Studio', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/journal' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const isHome = location.pathname === '/'

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-ink-100 shadow-[0_1px_20px_rgba(0,0,0,0.06)]'
            : isHome
            ? 'bg-transparent'
            : 'bg-white/95 backdrop-blur-xl border-b border-ink-100'
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span
              className={cn(
                'text-[21px] sm:text-[24px] tracking-tight font-display transition-colors',
                isHome && !scrolled ? 'text-white' : 'text-ink-900'
              )}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <img className='nav-logo w-18 sm:w-20' src={aayilogo} alt="aayi-logo" />
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className={cn(
                  'text-[15px] font-medium transition-all duration-200 link-underline',
                  isHome && !scrolled
                    ? location.pathname === href
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                    : location.pathname === href
                    ? 'text-ink-900'
                    : 'text-ink-400 hover:text-ink-900'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className={cn(
                'text-[15px] font-medium px-5 py-2 rounded-full border transition-all duration-200',
                isHome && !scrolled
                  ? 'border-white/30 text-white hover:bg-white hover:text-ink-900'
                  : 'border-ink-200 text-ink-900 hover:bg-ink-900 hover:text-white hover:border-ink-900'
              )}
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className={cn(
                  'block w-6 h-[2px] transition-all duration-300 origin-center',
                  isHome && !scrolled ? 'bg-white' : 'bg-ink-900',
                  menuOpen && i === 0 && 'rotate-45 translate-y-[7px]',
                  menuOpen && i === 1 && 'opacity-0',
                  menuOpen && i === 2 && '-rotate-45 -translate-y-[7px]'
                )}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white flex flex-col justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-6 mb-12">
              <Link to="/" className="text-[36px] font-display text-ink-900 hover:text-gold transition-colors">Home</Link>
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className="text-[36px] font-display text-ink-900 hover:text-gold transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              to="/contact"
              className="text-[22px] font-medium text-ink-900 underline underline-offset-4 hover:text-gold transition-colors w-fit"
            >
              Get in touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
