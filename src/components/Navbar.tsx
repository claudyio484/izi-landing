import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Fonctionnalités', href: '#features' },
  { label: 'Comment ça marche', href: '#how-it-works' },
  { label: 'Tarifs', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[#0d1f16]/90 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#166A3A] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 80 80" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M64.8655 61.1073C64.8973 52.1842 64.971 31.617 65 23.6229C65.0099 20.8245 62.9743 18.4517 60.2419 18.0778C53.46 17.1496 37.6549 14.9864 30.873 14.0582C28.1412 13.6843 25.5594 15.4251 24.839 18.1264C22.7812 25.8427 17.4877 45.6956 15.1908 54.3087C14.7776 55.8579 15.0425 57.513 15.9171 58.8496C16.7916 60.1868 18.1913 61.0762 19.758 61.2907L58.6407 66.6123C60.2075 66.8267 61.7892 66.3453 62.9813 65.291C64.1733 64.2372 64.8598 62.7123 64.8655 61.1073ZM33.444 23.7882C32.6342 29.8866 36.8534 35.5057 42.861 36.3279C48.8679 37.15 54.4028 32.866 55.2126 26.7675C55.3476 25.7509 54.6439 24.8145 53.6431 24.6776C52.6417 24.5405 51.7195 25.2544 51.5845 26.271C51.0446 30.3368 47.3549 33.1927 43.3501 32.6445C39.3452 32.0964 36.5322 28.3506 37.0721 24.2848C37.2071 23.2682 36.5034 22.3318 35.5026 22.1948C34.5013 22.0578 33.579 22.7716 33.444 23.7882Z" fill="white"/>
                <circle cx="45.63" cy="13.34" r="5.56" fill="#F97316"/>
              </svg>
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              izi<span className="text-[#F97316]">Orders</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 group"
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#F97316] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://app.iziorders.com"
              className="text-sm font-semibold text-white/80 hover:text-white px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200"
            >
              Se connecter
            </a>
            <a
              href="https://app.iziorders.com/auth"
              className="text-sm font-semibold bg-[#166A3A] hover:bg-[#1D412B] text-white px-5 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
            >
              S'inscrire gratuitement
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-white transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-white transition-all"
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0d1f16]/98 backdrop-blur-xl flex flex-col pt-24 px-6"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-2xl font-bold text-white border-b border-white/10 hover:text-[#F97316] transition-colors"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href="https://app.iziorders.com" className="w-full text-center py-3.5 rounded-full border border-white/30 text-white font-semibold">
                Se connecter
              </a>
              <a href="https://app.iziorders.com/auth" className="w-full text-center py-3.5 rounded-full bg-[#166A3A] text-white font-semibold">
                S'inscrire gratuitement
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
