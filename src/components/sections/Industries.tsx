import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { fadeUp } from '@/lib/utils'

const industries = [
  {
    id: 'restaurant',
    icon: '🍽',
    label: 'Restaurant',
    headline: 'Pour les restaurateurs qui veulent plus de tables et moins de stress.',
    features: [
      'Gestion des tables et commandes en salle',
      'Menu digital partageable par QR code',
      'Paiements à table (Mobile Money, carte)',
      'Historique par client et stats journalières',
    ],
    color: '#FFF4E8',
    accent: '#F97316',
  },
  {
    id: 'commerce',
    icon: '🛍',
    label: 'Commerce',
    headline: 'Votre boutique physique avec une présence digitale complète.',
    features: [
      'Catalogue produits avec photos et variantes',
      'Gestion des stocks et alertes de rupture',
      'Marketplace publique avec lien partageable',
      'Facturation automatique pour chaque vente',
    ],
    color: '#E7F6EC',
    accent: '#166A3A',
  },
  {
    id: 'hotel',
    icon: '🏨',
    label: 'Hôtel & Résidence',
    headline: 'Réservations, check-in et paiements — tout dans une seule app.',
    features: [
      'Calendrier de réservations en temps réel',
      'Confirmation et rappel automatique par SMS',
      'Paiement partiel ou total à la réservation',
      'Gestion multi-chambres et disponibilités',
    ],
    color: '#DBEAFE',
    accent: '#3B82F6',
  },
  {
    id: 'freelance',
    icon: '💼',
    label: 'Freelance',
    headline: 'Facturez en 30 secondes, encaissez en moins d\'une heure.',
    features: [
      'Devis et factures professionnels en PDF',
      'Suivi des paiements et relances automatiques',
      'Historique complet par client et projet',
      'Lien de paiement direct pour vos clients',
    ],
    color: '#F3E8FF',
    accent: '#8B5CF6',
  },
]

export function Industries() {
  const [active, setActive] = useState(0)
  const ind = industries[active]

  return (
    <section id="industries" className="py-28 px-6" style={{ background: '#E5E9EE' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-black/5 border border-black/10 rounded-full px-4 py-2 text-sm text-neutral-600 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#166A3A] animate-pulse shrink-0" />
            Votre secteur
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-[#151A17] mb-4"
          >
            Conçu pour votre secteur
          </motion.h2>
        </div>

        {/* Tab selector */}
        <div className="flex gap-3 justify-center flex-wrap mb-12">
          {industries.map((ind, i) => (
            <motion.button
              key={ind.id}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: active === i ? ind.accent : 'white',
                color: active === i ? 'white' : '#6C756F',
                boxShadow: active === i ? `0 4px 20px ${ind.accent}40` : undefined,
              }}
            >
              <span>{ind.icon}</span>
              {ind.label}
            </motion.button>
          ))}
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            {/* Left */}
            <div>
              <div className="text-5xl mb-5">{ind.icon}</div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#151A17] mb-6 leading-tight">
                {ind.headline}
              </h3>
              <ul className="space-y-3 mb-8">
                {ind.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: ind.color }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={ind.accent} strokeWidth="3">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </div>
                    <span className="text-neutral-600 text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <motion.a
                href="https://app.iziorders.com/auth"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
                style={{ background: ind.accent }}
              >
                Essayer pour {ind.label.toLowerCase()}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </motion.a>
            </div>

            {/* Right — mini phone mockup */}
            <div className="flex justify-center">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-[240px] h-[440px] rounded-[36px] border-[8px] border-[#2a2a2a] bg-[#1a1a1a] shadow-2xl overflow-hidden relative"
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#1a1a1a] rounded-full z-10" />
                <div className="w-full h-full flex items-center justify-center text-6xl"
                  style={{ background: ind.color }}>
                  {ind.icon}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
