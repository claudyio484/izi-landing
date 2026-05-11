import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { fadeUp } from '@/lib/utils'

const metrics = [
  { value: 2400, suffix: '+', label: 'Entrepreneurs actifs', prefix: '' },
  { value: 18000, suffix: '+', label: 'Commandes ce mois', prefix: '' },
  { value: 15, suffix: '', label: 'Pays en Afrique', prefix: '' },
  { value: 4.8, suffix: '★', label: 'Note App Store', prefix: '' },
]

function Counter({ value, suffix, prefix }: { value: number; suffix: string; prefix: string }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) =>
    value < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('fr-FR')
  )
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) { setStarted(true) } },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const controls = animate(count, value, { duration: 2, ease: 'easeOut' })
    return controls.stop
  }, [started, count, value])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}<motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}

export function Metrics() {
  return (
    <section className="py-28 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1D412B 0%, #166A3A 100%)' }}>
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Decorative dots */}
      <div className="absolute top-8 left-8 w-3 h-3 rounded-full bg-[#F97316] opacity-60" />
      <div className="absolute bottom-8 right-12 w-2 h-2 rounded-full bg-[#F97316] opacity-40" />
      <div className="absolute top-1/2 right-8 w-4 h-4 rounded-full border-2 border-white/20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              variants={fadeUp}
              custom={i * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center"
            >
              <div
                className="text-4xl md:text-5xl font-extrabold text-white mb-2 tabular-nums"
              >
                <Counter value={m.value} suffix={m.suffix} prefix={m.prefix} />
              </div>
              <p className="text-white/60 text-sm font-medium">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
