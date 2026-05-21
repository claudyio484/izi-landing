import { motion } from 'framer-motion'
import { scaleIn, fadeUp } from '@/lib/utils'

const features = [
  {
    icon: '📦',
    title: 'Produits & Stocks',
    desc: 'Gérez votre catalogue, suivez vos stocks en temps réel et recevez des alertes de rupture.',
    color: '#E7F6EC',
    span: '',
  },
  {
    icon: '🧾',
    title: 'Commandes & Factures',
    desc: 'Créez, suivez et facturez vos commandes en quelques secondes. PDF automatique inclus.',
    color: '#FFF4E8',
    span: '',
  },
  {
    icon: '📅',
    title: 'Réservations & Calendrier',
    desc: 'Gérez vos réservations, créneaux et rappels clients automatiquement. Zéro double-booking.',
    color: '#DBEAFE',
    span: 'md:row-span-2',
  },
  {
    icon: '👥',
    title: 'Clients & Historique',
    desc: "Profils clients complets, historique d'achats et suivi de fidélité en un coup d'œil.",
    color: '#F3E8FF',
    span: '',
  },
  {
    icon: '💳',
    title: 'Paiements Multi-canaux',
    desc: 'Stripe, Mobile Money, Wave, Campay, Bictorys. Encaissez partout, en toute sécurité.',
    color: '#FEF3C7',
    span: '',
  },
  {
    icon: '🏪',
    title: 'Marketplace Publique',
    desc: "Votre boutique en ligne prête en 1 clic. Partagez votre lien ou QR code à vos clients.",
    color: '#E7F6EC',
    span: '',
  },
]

export function Features() {
  return (
    <section id="features" className="py-28 px-6" style={{ background: '#E5E9EE' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[#166A3A] bg-[#E7F6EC] mb-4"
          >
            Tout ce dont vous avez besoin
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-[#151A17] mb-4"
          >
            Une app. Tous vos outils.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-neutral-500 text-lg max-w-xl mx-auto"
          >
            Tout ce qu'il faut pour gérer, vendre et encaisser — dans une seule application mobile.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[200px]">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={scaleIn}
              custom={i * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`bg-white rounded-[26px] p-6 shadow-[0px_0px_11px_-1px_rgb(213_213_213_/_18%)] overflow-hidden cursor-default flex flex-col justify-between ${f.span}`}
            >
              <div>
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.2 }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: f.color }}
                >
                  {f.icon}
                </motion.div>
                <h3 className="text-lg font-bold text-[#151A17] mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{f.desc}</p>
              </div>
              <div className="mt-4">
                <a href="https://app.iziorders.com/auth" className="text-sm font-semibold text-[#166A3A] flex items-center gap-1 hover:gap-2 transition-all">
                  En savoir plus
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
