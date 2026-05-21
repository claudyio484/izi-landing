import { motion } from 'framer-motion'
import { fadeUp, scaleIn } from '@/lib/utils'
import { Package, PageEdit, Calendar, Community, CreditCard, ShopWindow } from 'iconoir-react'
import type { ComponentType, SVGProps } from 'react'

const features: { Icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; desc: string }[] = [
  {
    Icon: Package,
    title: 'Produits & Stocks',
    desc: 'Gérez votre catalogue, suivez vos stocks en temps réel et recevez des alertes de rupture.',
  },
  {
    Icon: PageEdit,
    title: 'Commandes & Factures',
    desc: 'Créez, suivez et facturez vos commandes en quelques secondes. PDF automatique inclus.',
  },
  {
    Icon: Calendar,
    title: 'Réservations & Calendrier',
    desc: 'Gérez vos réservations, créneaux et rappels clients automatiquement. Zéro double-booking.',
  },
  {
    Icon: Community,
    title: 'Clients & Historique',
    desc: "Profils clients complets, historique d'achats et suivi de fidélité en un coup d'œil.",
  },
  {
    Icon: CreditCard,
    title: 'Paiements Multi-canaux',
    desc: 'Stripe, Mobile Money, Wave, Campay, Bictorys. Encaissez partout, en toute sécurité.',
  },
  {
    Icon: ShopWindow,
    title: 'Marketplace Publique',
    desc: "Votre boutique en ligne prête en 1 clic. Partagez votre lien ou QR code à vos clients.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-black/5 border border-black/10 rounded-full px-4 py-2 text-sm text-neutral-600 mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[#166A3A] animate-pulse shrink-0" />
            Fonctionnalités
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-neutral-900 leading-tight mb-4"
          >
            Une app. Tous vos outils.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={0.16}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-neutral-500 text-base max-w-lg mx-auto leading-relaxed"
          >
            Tout ce qu'il faut pour gérer, vendre et encaisser — dans une seule application mobile.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              variants={scaleIn}
              custom={i * 0.07}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="bg-black/5 border border-black/10 rounded-[20px] px-6 py-8 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-5 shrink-0">
                <Icon width={32} height={32} color="white" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-neutral-900 mb-2">{title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
