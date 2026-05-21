import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const floatingCards = [
  {
    id: 'balance',
    pos: 'bottom-[28%] left-[6%]',
    delay: 0.9,
    dir: 'left' as const,
    content: (
      <div>
        <p className="text-xs text-neutral-500 mb-1">Chiffre du mois</p>
        <p className="text-xl font-bold text-neutral-900">247 500 FCFA</p>
        <span className="inline-block mt-1 text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">+12.4%</span>
      </div>
    ),
  },
  {
    id: 'income',
    pos: 'bottom-[38%] right-[5%]',
    delay: 1.0,
    dir: 'right' as const,
    content: (
      <div>
        <p className="text-xs text-neutral-500 mb-1">Revenu net</p>
        <div className="flex items-center gap-2">
          <p className="text-xl font-bold text-neutral-900">89 200 FCFA</p>
          <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'payment',
    pos: 'bottom-[52%] left-[4%]',
    delay: 1.1,
    dir: 'left' as const,
    content: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#166A3A] flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
        </div>
        <div>
          <p className="text-xs text-neutral-500">Paiement reçu</p>
          <p className="font-bold text-neutral-900">6 790 FCFA</p>
        </div>
      </div>
    ),
  },
  {
    id: 'users',
    pos: 'bottom-[60%] right-[4%]',
    delay: 1.2,
    dir: 'right' as const,
    content: (
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {['#166A3A','#F97316','#3B82F6'].map((c, i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: c }} />
          ))}
        </div>
        <div>
          <p className="font-bold text-neutral-900">2 400+</p>
          <p className="text-xs text-neutral-500">Entrepreneurs actifs</p>
        </div>
      </div>
    ),
  },
]

const decorIcons = [
  { pos: 'bottom-[23%] left-[22%]', delay: 1.3, icon: '📦' },
  { pos: 'bottom-[23%] right-[22%]', delay: 1.4, icon: '💳' },
  { pos: 'bottom-[55%] left-[20%]', delay: 1.5, icon: '📊' },
  { pos: 'bottom-[55%] right-[20%]', delay: 1.6, icon: '🏪' },
]

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center pt-20"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #1a3d2a 0%, #0d1f16 100%)' }}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(22,106,58,0.25) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <motion.div style={{ y: contentY }} className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(168,240,160,0.15)', border: '1px solid rgba(168,240,160,0.3)', color: '#A8F0A0' }}>
            <span className="w-2 h-2 rounded-full bg-[#A8F0A0] animate-pulse" />
            Nouveau · Paiements Mobile Money activés
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="text-white font-extrabold leading-[1.05] tracking-tight mb-6"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}
        >
          Gérez votre business,<br />
          <span className="text-[#F97316]">partout en Afrique.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="text-white/60 text-lg leading-relaxed max-w-lg mb-10"
        >
          IziOrders simplifie vos commandes, produits, clients et paiements en une seule app. Pour les restaurants, commerces, hôtels et freelances.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 items-center mb-10"
        >
          <motion.a
            href="https://app.iziorders.com/auth"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 bg-[#166A3A] hover:bg-[#1D412B] text-white font-semibold px-8 py-4 rounded-full text-base transition-colors duration-200 shadow-lg shadow-green-900/40"
          >
            Créer mon compte
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.a>

          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 text-white font-semibold px-6 py-4 rounded-full border border-white/25 hover:border-white/50 hover:bg-white/5 transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-full bg-[#166A3A] flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M5 3l14 9-14 9V3z"/></svg>
            </div>
            Voir la démo
          </motion.a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm text-white/40"
        >
          {['Gratuit pour démarrer', 'Aucune carte requise', 'iOS & Android'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#166A3A" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
              {t}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Phone mockup + floating cards */}
      <div className="relative z-10 w-full max-w-5xl mx-auto mt-16 px-4" style={{ height: '420px' }}>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          style={{ y: phoneY }}
          className="animate-float absolute left-1/2 -translate-x-1/2 bottom-0 w-[280px]"
        >
          {/* iPhone frame */}
          <div className="relative rounded-[40px] border-[8px] border-[#2a2a2a] bg-[#1a1a1a] shadow-2xl shadow-black/60 overflow-hidden" style={{ height: '420px' }}>
            {/* Notch */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1a1a1a] rounded-full z-10" />
            {/* Screen */}
            <div className="w-full h-full bg-[#E5E9EE] overflow-hidden pt-8">
              {/* App UI preview */}
              <div className="px-3 pt-3">
                <div className="bg-[#1D412B] rounded-2xl p-3 mb-3">
                  <p className="text-white/60 text-[9px] font-medium mb-0.5">Chiffre d'affaires</p>
                  <p className="text-white text-lg font-bold">247 500 FCFA</p>
                  <p className="text-green-400 text-[9px]">↑ +12.4% ce mois</p>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {[{label:'Commandes', val:'127', icon:'📦'},{label:'Clients', val:'84', icon:'👥'}].map(k => (
                    <div key={k.label} className="bg-white rounded-xl p-2.5 shadow-sm">
                      <span className="text-base">{k.icon}</span>
                      <p className="text-[10px] text-neutral-500 mt-0.5">{k.label}</p>
                      <p className="text-sm font-bold text-neutral-900">{k.val}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-2.5 shadow-sm mb-2">
                  <p className="text-[9px] text-neutral-500 font-semibold mb-2">Commandes récentes</p>
                  {['Pizza Royale','Burger Classique','Yassa Poulet'].map((o, i) => (
                    <div key={o} className="flex items-center justify-between py-1 border-b border-neutral-100 last:border-0">
                      <span className="text-[9px] font-medium text-neutral-800">{o}</span>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-semibold ${i === 0 ? 'bg-green-100 text-green-700' : i === 1 ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                        {i === 0 ? 'Livré' : i === 1 ? 'En cours' : 'Nouveau'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating stat cards */}
        {floatingCards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: card.dir === 'left' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: card.delay }}
            className={`absolute ${card.pos} bg-white rounded-2xl shadow-xl p-4 min-w-[180px] max-w-[220px] z-20`}
          >
            {card.content}
          </motion.div>
        ))}

        {/* Decor icon buttons */}
        {decorIcons.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay: d.delay }}
            className={`absolute ${d.pos} w-12 h-12 rounded-full bg-[#166A3A] flex items-center justify-center shadow-lg text-xl z-10`}
          >
            {d.icon}
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-medium">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-5 text-white/30"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
