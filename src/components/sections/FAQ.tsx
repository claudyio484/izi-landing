import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { fadeUp } from '@/lib/utils'

const faqs = [
  { q: "Est-ce vraiment gratuit pour commencer ?", a: "Oui, le Plan Gratuit est 100% gratuit, sans carte bancaire requise. Vous pouvez gérer jusqu'à 50 commandes et 10 produits sans payer un centime." },
  { q: "Quels moyens de paiement sont acceptés ?", a: "Nous acceptons Orange Money, MTN MoMo, Wave, Campay, Bictorys, Stripe (carte bancaire) et bien d'autres. La liste s'agrandit chaque mois." },
  { q: "L'app fonctionne-t-elle sans connexion internet ?", a: "Certaines fonctionnalités sont disponibles hors ligne (consultation des produits, création de commandes). La synchronisation se fait automatiquement quand vous vous reconnectez." },
  { q: "Puis-je utiliser IziOrders sur plusieurs appareils ?", a: "Absolument. Votre compte est synchronisé en temps réel sur tous vos appareils — téléphone, tablette et ordinateur." },
  { q: "Comment fonctionne la marketplace publique ?", a: "Chaque boutique reçoit un lien unique (ex: iziorders.com/ma-boutique) que vous partagez à vos clients. Ils peuvent y parcourir vos produits et passer commande directement." },
  { q: "Puis-je annuler à tout moment ?", a: "Oui, sans engagement. Vous pouvez annuler votre abonnement à tout moment depuis les paramètres. Pas de frais cachés, pas de pénalité." },
  { q: "L'application consomme-t-elle beaucoup de données mobiles ?", a: "Non. IziOrders est optimisé pour les connexions mobiles africaines. L'app fonctionne même sur 3G et consomme en moyenne moins de 5 Mo par heure d'utilisation active. Les images sont compressées automatiquement." },
  { q: "Que se passe-t-il si j'arrête de payer ? Est-ce que je perds mes données ?", a: "Non, jamais. Si vous repassez au plan gratuit, vous conservez l'accès à toutes vos données historiques, vos clients, vos commandes passées. Seules les fonctionnalités Pro sont désactivées." },
  { q: "Puis-je importer mes données depuis Excel ou un autre logiciel ?", a: "Oui, nous supportons l'import de produits et clients via fichier Excel (.xlsx). Notre équipe support peut aussi vous aider à migrer depuis d'autres outils gratuitement." },
  { q: "Mes données sont-elles sécurisées ?", a: "Toutes les données sont chiffrées et stockées sur des serveurs sécurisés. Nous ne partageons jamais vos données avec des tiers." },
  { q: "Y a-t-il un support en cas de problème ?", a: "Oui ! Notre équipe est disponible 7j/7 via le chat intégré à l'app. Les utilisateurs Pro et Business bénéficient d'un support prioritaire." },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 px-6" style={{ background: '#E5E9EE' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-16 items-start">
          {/* Left */}
          <div className="md:sticky md:top-28 text-center md:text-left flex flex-col items-center md:items-start">
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-black/5 border border-black/10 rounded-full px-4 py-2 text-sm text-neutral-600 mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-[#166A3A] animate-pulse shrink-0" />
              FAQ
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl font-extrabold text-[#151A17] mb-4"
            >
              Questions fréquentes
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-neutral-500 mb-8"
            >
              Vous avez d'autres questions ? Notre équipe est là pour vous aider.
            </motion.p>
            <motion.a
              variants={fadeUp}
              custom={0.3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              href="mailto:support@iziorders.com"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-[#1D412B] text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-[#166A3A] transition-colors"
            >
              Contacter le support
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.a>
          </div>

          {/* Right — accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i * 0.05}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-[18px] overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-[#151A17] text-sm">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-[#F97316]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-6 pb-5 text-sm text-neutral-500 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
