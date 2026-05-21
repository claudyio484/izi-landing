import { motion } from 'framer-motion'

const cols = [
  {
    title: 'Produit',
    links: [
      { label: 'Fonctionnalités', href: '#features' },
      { label: 'Tarifs', href: '#pricing' },
      { label: 'Marketplace', href: '#industries' },
      { label: 'Comment ça marche', href: '#how-it-works' },
    ],
  },
  {
    title: 'Secteurs',
    links: [
      { label: 'Restaurant', href: '#industries' },
      { label: 'Commerce', href: '#industries' },
      { label: 'Hôtel & Résidence', href: '#industries' },
      { label: 'Freelance', href: '#industries' },
    ],
  },
  {
    title: 'Aide',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: 'mailto:support@iziorders.com' },
      { label: 'Documentation', href: 'https://iziorders.readme.io' },
      { label: 'Se connecter', href: 'https://app.iziorders.com' },
    ],
  },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/iziorders', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
  { label: 'Twitter', href: 'https://twitter.com/iziorders', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/iziorders', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
]

export function Footer() {
  return (
    <footer style={{ background: '#0d1f16' }} className="pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 pb-16 border-b border-white/10">
          {/* Brand col */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#166A3A] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 80 80" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M64.8655 61.1073C64.8973 52.1842 64.971 31.617 65 23.6229C65.0099 20.8245 62.9743 18.4517 60.2419 18.0778C53.46 17.1496 37.6549 14.9864 30.873 14.0582C28.1412 13.6843 25.5594 15.4251 24.839 18.1264C22.7812 25.8427 17.4877 45.6956 15.1908 54.3087C14.7776 55.8579 15.0425 57.513 15.9171 58.8496C16.7916 60.1868 18.1913 61.0762 19.758 61.2907L58.6407 66.6123C60.2075 66.8267 61.7892 66.3453 62.9813 65.291C64.1733 64.2372 64.8598 62.7123 64.8655 61.1073ZM33.444 23.7882C32.6342 29.8866 36.8534 35.5057 42.861 36.3279C48.8679 37.15 54.4028 32.866 55.2126 26.7675C55.3476 25.7509 54.6439 24.8145 53.6431 24.6776C52.6417 24.5405 51.7195 25.2544 51.5845 26.271C51.0446 30.3368 47.3549 33.1927 43.3501 32.6445C39.3452 32.0964 36.5322 28.3506 37.0721 24.2848C37.2071 23.2682 36.5034 22.3318 35.5026 22.1948C34.5013 22.0578 33.579 22.7716 33.444 23.7882Z" fill="white"/>
                  <circle cx="45.63" cy="13.34" r="5.56" fill="#F97316"/>
                </svg>
              </div>
              <span className="font-bold text-lg text-white">izi<span className="text-[#F97316]">Orders</span></span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              La plateforme de gestion pour entrepreneurs africains. Gérez, vendez et encaissez en toute simplicité.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.15)' }}
                  className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                  aria-label={s.label}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path}/>
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/40 hover:text-white text-sm transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © 2026 IziOrders · Tous droits réservés
          </p>
          <div className="flex gap-6">
            {['Politique de confidentialité', 'CGU', 'Cookies'].map((l) => (
              <a key={l} href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
