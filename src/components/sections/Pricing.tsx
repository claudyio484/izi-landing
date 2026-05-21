import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { scaleIn, fadeUp } from '@/lib/utils'

const plans = [
  {
    id: 'free',
    name: 'Plan Gratuit',
    price: { monthly: 0, annual: 0 },
    subtitle: 'Pour démarrer',
    features: [
      { label: "Jusqu'à 50 commandes/mois", ok: true },
      { label: '10 produits', ok: true },
      { label: '1 utilisateur', ok: true },
      { label: 'Marketplace publique', ok: true },
      { label: 'Paiements en ligne', ok: false },
      { label: 'Statistiques avancées', ok: false },
      { label: 'Support prioritaire', ok: false },
    ],
    cta: 'Commencer gratuitement',
    ctaStyle: 'border border-white/30 text-white hover:bg-white/10',
    highlight: false,
  },
  {
    id: 'pro',
    name: 'Plan Pro',
    price: { monthly: 4900, annual: 3920 },
    subtitle: 'Pour les entrepreneurs actifs',
    badge: 'Le plus populaire',
    features: [
      { label: 'Commandes illimitées', ok: true },
      { label: 'Produits illimités', ok: true },
      { label: '3 utilisateurs', ok: true },
      { label: 'Marketplace publique', ok: true },
      { label: 'Paiements Stripe & Mobile Money', ok: true },
      { label: 'Statistiques & rapports', ok: true },
      { label: 'Support prioritaire', ok: true },
    ],
    cta: 'Choisir ce plan',
    ctaStyle: 'bg-white text-[#166A3A] hover:bg-white/90 font-bold',
    highlight: true,
  },
  {
    id: 'business',
    name: 'Plan Business',
    price: { monthly: 12900, annual: 10320 },
    subtitle: 'Pour les équipes & multi-sites',
    features: [
      { label: 'Tout du Plan Pro', ok: true },
      { label: 'Utilisateurs illimités', ok: true },
      { label: 'Multi-boutiques', ok: true },
      { label: 'API & intégrations', ok: true },
      { label: 'Manager de compte dédié', ok: true },
      { label: 'Rapports personnalisés', ok: true },
      { label: 'SLA garanti 99.9%', ok: true },
    ],
    cta: 'Nous contacter',
    ctaStyle: 'border border-white/30 text-white hover:bg-white/10',
    highlight: false,
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #1a3d2a 0%, #0d1f16 100%)' }}>
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white/70 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#A8F0A0] animate-pulse shrink-0" />
            Nos Offres
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
          >
            Choisissez le plan qui fait<br className="hidden md:block" />
            grandir votre business.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-white/60 text-lg mb-8"
          >
            Commencez gratuitement. Passez au plan supérieur quand vous êtes prêt.
          </motion.p>

          {/* Toggle */}
          <motion.div
            variants={fadeUp}
            custom={0.3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 bg-white/10 rounded-full p-1 backdrop-blur-sm"
          >
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${!annual ? 'bg-white text-[#1D412B]' : 'text-white/70'}`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${annual ? 'bg-white text-[#1D412B]' : 'text-white/70'}`}
            >
              Annuel
              <span className="bg-[#F97316] text-white text-xs px-2 py-0.5 rounded-full font-bold">-20%</span>
            </button>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              variants={scaleIn}
              custom={i * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative rounded-[26px] p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-[#166A3A] animate-pulse-glow md:-mt-4 md:-mb-4'
                  : 'backdrop-blur-md border border-white/10'
              }`}
              style={!plan.highlight ? { background: 'rgba(255,255,255,0.06)' } : {}}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#F97316] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-white/50 text-sm">{plan.subtitle}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={annual ? 'annual' : 'monthly'}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-baseline gap-1"
                  >
                    <span className="text-4xl font-extrabold text-white">
                      {(annual ? plan.price.annual : plan.price.monthly).toLocaleString('fr-FR')}
                    </span>
                    <span className="text-white/50 text-sm">FCFA/mois</span>
                  </motion.div>
                </AnimatePresence>
                {annual && plan.price.annual > 0 && (
                  <p className="text-white/40 text-xs mt-1">
                    Facturé {(plan.price.annual * 12).toLocaleString('fr-FR')} FCFA/an
                  </p>
                )}
              </div>

              <div className="h-px bg-white/15 mb-6" />

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f.label} className={`flex items-start gap-3 text-sm ${f.ok ? 'text-white/80' : 'text-white/30 line-through'}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${f.ok ? 'bg-white/20' : 'bg-white/5'}`}>
                      {f.ok
                        ? <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                        : <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
                      }
                    </div>
                    {f.label}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.a
                href="https://app.iziorders.com/auth"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full text-center py-3.5 rounded-full text-sm font-semibold transition-all duration-200 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>

        {/* Trust signals */}
        <motion.div
          variants={fadeUp}
          custom={0.4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-white/40 text-sm"
        >
          {['🔒 Paiement sécurisé', '↩ Annulation à tout moment', '💬 Support 7j/7'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
