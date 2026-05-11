import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { fadeUp } from '@/lib/utils'

const testimonials = [
  { name: 'Aminata D.', role: 'Restauratrice', city: 'Douala, CM', avatar: 'A', color: '#166A3A', quote: "IziOrders a transformé la gestion de mon restaurant. En 2 semaines, mes commandes ont augmenté de 40% grâce à la marketplace." },
  { name: 'Koffi M.', role: 'Commerçant', city: 'Abidjan, CI', avatar: 'K', color: '#F97316', quote: "Je gérais mes commandes sur papier. Maintenant tout est sur mon téléphone et mes clients peuvent payer par Mobile Money." },
  { name: 'Sarah B.', role: 'Hôtelière', city: 'Dakar, SN', avatar: 'S', color: '#3B82F6', quote: "La gestion des réservations est devenue ultra simple. Zéro double-booking depuis que j'utilise IziOrders." },
  { name: 'Jean-Paul N.', role: 'Freelance Designer', city: 'Yaoundé, CM', avatar: 'J', color: '#8B5CF6', quote: "Je génère mes factures en 30 secondes et mes clients paient directement via le lien. Révolutionnaire !" },
  { name: 'Fatou K.', role: 'Propriétaire boutique', city: 'Lomé, TG', avatar: 'F', color: '#EF4444', quote: "Mes stocks, mes commandes, mes clients — tout au même endroit. Je ne peux plus m'en passer." },
  { name: 'David A.', role: 'Gérant café', city: 'Cotonou, BJ', avatar: 'D', color: '#10B981', quote: "Le QR code de ma boutique tourne dans tout le quartier. Mes commandes en ligne ont explosé en 1 mois." },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(t)
  }, [isPlaying])

  const visible = [0, 1, 2].map((offset) => testimonials[(current + offset) % testimonials.length])

  return (
    <section className="py-28 px-6 bg-white overflow-hidden">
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
            Témoignages
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-[#151A17] mb-4"
          >
            Ils font confiance à IziOrders
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-neutral-500 text-lg"
          >
            +2 400 entrepreneurs à travers l'Afrique nous font confiance chaque jour.
          </motion.p>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                key={t.name + current}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[26px] p-6 shadow-[0px_0px_20px_-4px_rgb(0_0_0_/_12%)] border border-neutral-100 flex flex-col gap-4"
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#F97316"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>

                <p className="text-neutral-700 text-sm leading-relaxed italic flex-1">"{t.quote}"</p>

                <div className="flex items-center gap-3 pt-2 border-t border-neutral-100">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ background: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#151A17]">{t.name}</p>
                    <p className="text-xs text-neutral-500">{t.role} · {t.city}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: current === i ? '24px' : '8px',
                height: '8px',
                background: current === i ? '#166A3A' : '#D2D8D0',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
