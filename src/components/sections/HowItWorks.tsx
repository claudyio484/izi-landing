import { motion } from 'framer-motion'
import { fadeUp, slideInLeft } from '@/lib/utils'

const steps = [
  {
    num: '01',
    icon: '👤',
    title: 'Créez votre compte',
    desc: 'Inscrivez-vous en 2 minutes avec votre téléphone. Aucune carte bancaire requise pour commencer.',
    color: '#E7F6EC',
  },
  {
    num: '02',
    icon: '📦',
    title: 'Ajoutez vos produits',
    desc: 'Importez votre catalogue, définissez vos prix et gérez vos stocks directement depuis l\'app.',
    color: '#FFF4E8',
  },
  {
    num: '03',
    icon: '🔗',
    title: 'Partagez votre lien',
    desc: 'Votre boutique en ligne est prête. Partagez votre lien ou QR code sur WhatsApp et réseaux sociaux.',
    color: '#DBEAFE',
  },
]

export function HowItWorks() {
  return (
    <section className="py-28 px-6 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-black/5 border border-black/10 rounded-full px-4 py-2 text-sm text-neutral-600 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#166A3A] animate-pulse shrink-0" />
            Comment ça marche
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-[#151A17] mb-4"
          >
            Opérationnel en 3 minutes
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-neutral-500 text-lg max-w-md mx-auto"
          >
            Pas de configuration complexe. Pas de formation. Juste ouvrir et vendre.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line desktop */}
          <div className="hidden md:block absolute top-14 left-[16.6%] right-[16.6%] h-px bg-neutral-200">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="h-full bg-[#166A3A] origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                variants={slideInLeft}
                custom={i * 0.15}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-28 h-28 rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-lg"
                  style={{ background: s.color }}
                >
                  {s.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#166A3A] text-white text-xs font-bold flex items-center justify-center">
                    {s.num}
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold text-[#151A17] mb-3">{s.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="https://app.iziorders.com/auth"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-[#1D412B] text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-[#166A3A] transition-colors"
          >
            Commencer maintenant — c'est gratuit
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
