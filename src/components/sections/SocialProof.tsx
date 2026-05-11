import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/utils'

const logos = [
  'Orange Money', 'MTN MoMo', 'Wave', 'Stripe', 'Campay',
  'Bictorys', 'Google Pay', 'Visa', 'Mastercard', 'PayDunya',
]

export function SocialProof() {
  return (
    <section className="bg-white py-14 overflow-hidden">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center text-sm font-medium text-neutral-500 mb-8"
      >
        Rejoignez <span className="text-[#1D412B] font-bold">+2 400 entrepreneurs</span> qui font confiance à IziOrders
      </motion.p>

      {/* Marquee */}
      <div className="relative">
        {/* Fade masks */}
        <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, white, transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, white, transparent)' }} />

        <div className="flex gap-12 animate-marquee w-max">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0 text-neutral-300 font-bold text-lg tracking-tight hover:text-neutral-500 transition-colors cursor-default">
              <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-xs text-neutral-400 font-bold">
                {logo[0]}
              </div>
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
