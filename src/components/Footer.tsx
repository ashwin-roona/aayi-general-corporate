import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import aayilogo from "../../assets/images/aayi-logo.png"

const footerLinks = {
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Process', href: '/process' },
    { label: 'Careers', href: '/careers' },
  ],
  Resources: [
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
  ],
  Reach: [
    { label: 'LinkedIn', href: '#', external: true },
    { label: 'Twitter / X', href: '#', external: true },
    { label: 'Instagram', href: '#', external: true },
    { label: 'hello@aayi.in', href: 'mailto:hello@aayi.in', external: true },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white pt-14 sm:pt-20 pb-8 sm:pb-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-[0.04] bg-grid pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row justify-between gap-10 sm:gap-16 mb-12 sm:mb-20">
            {/* Brand */}
            <div className="max-w-xs">
              <Link to="/" className="inline-flex items-center gap-3 mb-5 sm:mb-6 group">
                <span className="text-xl sm:text-2xl font-display text-white">
                  <img className='footer-logo w-48' src={aayilogo} alt="aayi-logo" />
                </span>
              </Link>
              <p className="text-ink-300 text-sm leading-relaxed">
                Premier corporate strategy, design, and technology firm. We build what's next — for ambitious teams and bold visions.
              </p>
              <p className="mt-5 sm:mt-6 text-ink-400 text-xs font-mono tracking-wider uppercase">
                Chennai, India · Est. 2018
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              {Object.entries(footerLinks).map(([group, links]) => (
                <div key={group}>
                  <p className="text-xs font-mono font-medium tracking-widest uppercase text-gold mb-4 sm:mb-5">{group}</p>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {links.map(({ label, href, ...rest }) => {
                      const external = 'external' in rest && rest.external
                      return (
                        <li key={label}>
                          {external ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs sm:text-sm text-ink-300 hover:text-white transition-colors flex items-center gap-1 group"
                            >
                              {label}
                              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                          ) : (
                            <Link to={href} className="text-xs sm:text-sm text-ink-300 hover:text-white transition-colors">
                              {label}
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <div className="border-t border-ink-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
          <p className="text-xs text-ink-500 font-mono">
            © {new Date().getFullYear()} AAYI Group Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs text-ink-500 font-mono">
            Crafted with precision in Chennai
          </p>
        </div>
      </div>
    </footer>
  )
}
