import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/utils'

export function CTA() {
  return (
    <section className="py-28 px-6 relative overflow-hidden"
      style={{ background: '#1D412B' }}>
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Watermark bag icon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <svg width="600" height="600" viewBox="0 0 80 80" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M64.8655 61.1073C64.8973 52.1842 64.971 31.617 65 23.6229C65.0099 20.8245 62.9743 18.4517 60.2419 18.0778C53.46 17.1496 37.6549 14.9864 30.873 14.0582C28.1412 13.6843 25.5594 15.4251 24.839 18.1264C22.7812 25.8427 17.4877 45.6956 15.1908 54.3087C14.7776 55.8579 15.0425 57.513 15.9171 58.8496C16.7916 60.1868 18.1913 61.0762 19.758 61.2907L58.6407 66.6123C60.2075 66.8267 61.7892 66.3453 62.9813 65.291C64.1733 64.2372 64.8598 62.7123 64.8655 61.1073Z" fill="white"/>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Stars */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center gap-1 mb-6"
        >
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#F97316">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          ))}
        </motion.div>

        <motion.h2
          variants={fadeUp}
          custom={0.1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
        >
          Prêt à développer<br />votre business ?
        </motion.h2>

        <motion.p
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-white/60 text-lg mb-10 max-w-md mx-auto"
        >
          Rejoignez des milliers d'entrepreneurs africains. Gratuit pour démarrer. Sans carte bancaire. Sans engagement.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={0.25}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white/70 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#A8F0A0] animate-pulse shrink-0" />
          Nouvelle inscription toutes les 3 heures en moyenne
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={0.3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="https://app.iziorders.com/auth"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA6A0E] text-white font-bold px-10 py-4 rounded-full text-base transition-colors shadow-lg shadow-orange-900/30"
          >
            Commencer gratuitement
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.a>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-white/10 transition-colors"
          >
            Voir une démo
          </motion.a>
        </motion.div>

        {/* App store badges */}
        <motion.div
          variants={fadeUp}
          custom={0.4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          {[
            { label: 'App Store', icon: '🍎', sub: 'Disponible sur' },
            { label: 'Google Play', icon: '▶', sub: 'Disponible sur' },
          ].map((s) => (
            <motion.a
              key={s.label}
              href="https://app.iziorders.com"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl px-5 py-3 transition-all duration-200"
            >
              <span className="text-2xl">{s.icon}</span>
              <div className="text-left">
                <p className="text-white/50 text-[10px]">{s.sub}</p>
                <p className="text-white font-bold text-sm">{s.label}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
