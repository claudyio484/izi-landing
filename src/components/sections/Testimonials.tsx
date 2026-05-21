import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { fadeUp } from '@/lib/utils'

const testimonials = [
  { name: 'Aminata D.', role: 'Restauratrice', city: 'Douala, CM', avatar: 'A', color: '#166A3A', quote: "En 3 semaines, mes commandes ont augmenté de 40%. Avant, je perdais des commandes WhatsApp. Maintenant tout arrive dans l'app, même la nuit." },
  { name: 'Koffi M.', role: 'Commerçant', city: 'Abidjan, CI', avatar: 'K', color: '#F97316', quote: "Je gérais mes stocks sur un cahier. Avec IziOrders, j'ai réduit mes pertes de rupture de stock de 70%. Mes clients paient par Mobile Money sans friction." },
  { name: 'Sarah B.', role: 'Hôtelière', city: 'Dakar, SN', avatar: 'S', color: '#3B82F6', quote: "Zéro double-booking depuis 6 mois. J'ai économisé l'équivalent de 2 semaines de travail par mois sur la gestion des réservations." },
  { name: 'Jean-Paul N.', role: 'Freelance Designer', city: 'Yaoundé, CM', avatar: 'J', color: '#8B5CF6', quote: "Je génère mes factures en 30 secondes. Mes clients paient via le lien. J'ai été payé 3× plus vite ce mois qu'avec mes anciennes méthodes." },
  { name: 'Fatou K.', role: 'Propriétaire boutique', city: 'Lomé, TG', avatar: 'F', color: '#EF4444', quote: "Mon chiffre d'affaires a doublé en 2 mois. Ma boutique en ligne tourne H24 même quand je dors. C'est ça la vraie liberté." },
  { name: 'David A.', role: 'Gérant café', city: 'Cotonou, BJ', avatar: 'D', color: '#10B981', quote: "Le QR code de ma boutique circule dans tout le quartier. +180 nouveaux clients en 1 mois. Je n'aurais jamais cru que ce serait aussi simple." },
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
            className="inline-flex items-center gap-2 bg-black/5 border border-black/10 rounded-full px-4 py-2 text-sm text-neutral-600 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#166A3A] animate-pulse shrink-0" />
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
            Des entrepreneurs de toute l'Afrique partagent leurs résultats.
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
                className={`bg-white rounded-[26px] p-6 border border-neutral-100 flex flex-col gap-4 ${i === 2 ? 'hidden md:flex' : ''}`}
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
