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
          <a href="/" className="flex items-center shrink-0">
            <svg height="36" viewBox="0 0 389 93" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M364.283 73.2978C361.559 73.2978 358.862 72.6516 356.192 71.359C354.508 70.5272 353.012 69.3162 351.703 67.7259C350.409 66.1521 351.008 63.8693 352.706 62.7427C354.438 61.5934 356.722 62.0413 358.197 63.5063C358.827 64.1312 359.44 64.6484 360.037 65.0579C361.372 65.9196 363.108 66.3504 365.244 66.3504C366.953 66.3504 368.261 65.9196 369.169 65.0579C370.13 64.1424 370.611 63.0383 370.611 61.7458C370.611 60.8841 370.371 60.1301 369.89 59.4838C369.463 58.8376 368.688 58.2452 367.567 57.7066C366.445 57.1142 364.843 56.5487 362.761 56.0101C358.915 54.9869 355.951 53.6405 353.869 51.971C351.786 50.3014 350.745 47.6625 350.745 44.0542C350.745 41.8999 351.279 39.9342 352.347 38.157C353.415 36.3797 354.963 34.9526 356.993 33.8754C359.022 32.7983 361.425 32.2598 364.202 32.2598C367.514 32.2598 370.344 32.9599 372.694 34.3601C373.78 34.9828 374.759 35.6631 375.628 36.4009C377.253 37.7796 376.859 40.224 375.151 41.4988C373.432 42.7821 370.96 42.4451 369.178 41.2512C369.045 41.162 368.908 41.0731 368.769 40.9844C367.327 40.015 365.511 39.5303 363.321 39.5303C361.986 39.5303 360.758 39.9073 359.636 40.6613C358.515 41.4152 357.954 42.4654 357.954 43.8118C357.954 45.1582 358.461 46.2623 359.476 47.1239C360.544 47.9318 362.467 48.6588 365.244 49.3051C369.943 50.4361 373.281 51.9171 375.257 53.7482C377.233 55.5254 378.221 57.8951 378.221 60.8572C378.221 63.4422 377.554 65.6772 376.218 67.5622C374.937 69.3933 373.228 70.8205 371.092 71.8437C369.009 72.8131 366.739 73.2978 364.283 73.2978Z" fill="#F97316"/>
              <path d="M129.393 65.5221C131.529 65.5221 133.261 67.254 133.261 69.3904C133.261 71.5269 131.529 73.2588 129.393 73.2588H106.128C103.443 73.2588 101.266 71.0818 101.266 68.3963C101.266 67.2975 101.638 66.2312 102.321 65.371L122.519 39.9574H105.643C103.507 39.9574 101.775 38.2255 101.775 36.089C101.775 33.9526 103.507 32.2207 105.643 32.2207H128.055C130.743 32.2207 132.922 34.3997 132.922 37.0876C132.922 38.1837 132.552 39.2477 131.872 40.1073L111.765 65.5221H129.393Z" fill="white"/>
              <path d="M96.0459 69.1245C96.0459 71.4294 94.1775 73.2978 91.8726 73.2978C89.5677 73.2978 87.6992 71.4294 87.6992 69.1245V36.4331C87.6992 34.1282 89.5677 32.2598 91.8726 32.2598C94.1775 32.2598 96.0459 34.1282 96.0459 36.4331V69.1245Z" fill="white"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M78.497 74.6586C78.5401 62.7491 78.64 35.2984 78.6792 24.6289C78.6926 20.8938 75.9345 17.727 72.2321 17.2278C63.0426 15.989 41.6265 13.1019 32.437 11.8631C28.7354 11.364 25.2371 13.6875 24.2609 17.2927C21.4726 27.5916 14.2998 54.0888 11.1876 65.5846C10.6277 67.6522 10.9866 69.8614 12.1717 71.6453C13.3566 73.43 15.2532 74.6171 17.3762 74.9033L70.0625 82.0059C72.1854 82.2921 74.3287 81.6496 75.9439 80.2424C77.5591 78.836 78.4894 76.8007 78.497 74.6586ZM35.9208 24.8495C34.8235 32.9889 40.5405 40.4886 48.6808 41.5859C56.8203 42.6832 64.32 36.9654 65.4173 28.8259C65.6002 27.4691 64.6466 26.2193 63.2906 26.0365C61.9338 25.8536 60.6841 26.8063 60.5012 28.1632C59.7696 33.5897 54.7701 37.4014 49.3435 36.6699C43.917 35.9383 40.1053 30.9388 40.8368 25.5122C41.0198 24.1554 40.0662 22.9056 38.7102 22.7228C37.3533 22.5399 36.1037 23.4926 35.9208 24.8495Z" fill="white"/>
              <circle cx="52.4317" cy="15.5645" r="5.56448" fill="#F97316"/>
              <path d="M344.139 32.2559C346.444 32.2559 348.312 34.1248 348.312 36.4297C348.312 38.7346 346.444 40.6035 344.139 40.6035H333.706V68.8145C333.706 71.1193 331.837 72.9883 329.532 72.9883C327.227 72.9882 325.359 71.1193 325.359 68.8145V36.4297C325.359 34.1248 327.227 32.2559 329.532 32.2559H344.139Z" fill="#F97316"/>
              <circle cx="178.227" cy="41.8246" r="27.3246" stroke="#F97316" strokeWidth="9"/>
              <path d="M300.316 39.8616C294.62 39.8616 289.79 43.6922 288.195 48.9776H312.437C310.842 43.6922 306.012 39.8616 300.316 39.8616ZM320.487 52.7788C320.487 54.878 318.785 56.58 316.687 56.58H288.195C289.79 61.8654 294.62 65.696 300.316 65.696C302.396 65.696 304.062 67.4088 304.062 69.4966C304.062 71.5845 302.396 73.2978 300.316 73.2978C289.164 73.2978 280.145 64.0999 280.145 52.7788C280.145 41.4577 289.164 32.2598 300.316 32.2598C311.467 32.2598 320.487 41.4577 320.487 52.7788Z" fill="#F97316"/>
              <path d="M271.104 19.7383C273.409 19.7383 275.277 21.6073 275.277 23.9121V69.123C275.277 71.4279 273.409 73.2968 271.104 73.2969C268.856 73.2969 267.023 71.5181 266.935 69.291C263.528 71.8069 259.317 73.2958 254.758 73.2959C243.426 73.2959 234.238 64.1096 234.238 52.7773C234.238 41.445 243.425 32.2578 254.758 32.2578C259.315 32.2579 263.525 33.745 266.931 36.2588V23.9121C266.931 21.6072 268.8 19.7383 271.104 19.7383ZM254.758 40.6045C248.035 40.6045 242.585 46.0548 242.585 52.7773C242.585 59.4998 248.035 64.9492 254.758 64.9492C261.48 64.9491 266.93 59.4998 266.93 52.7773C266.93 46.0548 261.48 40.6046 254.758 40.6045Z" fill="#F97316"/>
              <path d="M146.183 69.1245C146.183 71.4294 144.314 73.2978 142.009 73.2978C139.704 73.2978 137.836 71.4294 137.836 69.1245V36.4331C137.836 34.1282 139.704 32.2598 142.009 32.2598C144.314 32.2598 146.183 34.1282 146.183 36.4331V69.1245Z" fill="white"/>
              <path d="M228.675 32.2559C230.98 32.256 232.848 34.1249 232.848 36.4297C232.848 38.7345 230.98 40.6034 228.675 40.6035H218.241V69.1201C218.241 71.425 216.372 73.2939 214.067 73.2939C211.763 73.2937 209.895 71.4248 209.895 69.1201V36.4297C209.895 34.125 211.763 32.2561 214.067 32.2559H228.675Z" fill="#F97316"/>
            </svg>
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
              className="text-sm font-semibold text-white/80 hover:text-white px-6 py-4 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200"
            >
              Se connecter
            </a>
            <a
              href="https://app.iziorders.com/auth"
              className="text-sm font-semibold bg-[#166A3A] hover:bg-[#1D412B] text-white px-6 py-4 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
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
