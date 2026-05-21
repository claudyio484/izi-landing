import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/utils'

const screens = [
  {
    id: 'dashboard',
    label: 'Tableau de bord',
    description: "Vue globale de votre activité en temps réel — chiffre d'affaires, commandes du jour, alertes stock.",
    ui: (
      <div className="w-full h-full bg-[#E5E9EE] p-3 overflow-hidden">
        <div className="bg-[#1D412B] rounded-2xl p-3 mb-2">
          <p className="text-white/60 text-[8px] font-medium mb-0.5">Chiffre d'affaires du mois</p>
          <p className="text-white text-base font-bold">247 500 FCFA</p>
          <p className="text-green-400 text-[8px]">↑ +12.4% vs mois dernier</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5 mb-2">
          {[{l:'Commandes',v:'127',i:'📦',c:'bg-white'},{l:'Clients actifs',v:'84',i:'👥',c:'bg-white'},{l:'Produits',v:'42',i:'📋',c:'bg-white'},{l:'Revenus net',v:'89K',i:'💰',c:'bg-white'}].map(k => (
            <div key={k.l} className={`${k.c} rounded-xl p-2 shadow-sm`}>
              <span className="text-xs">{k.i}</span>
              <p className="text-[8px] text-neutral-500">{k.l}</p>
              <p className="text-xs font-bold text-neutral-900">{k.v}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl p-2">
          <p className="text-[8px] font-semibold text-neutral-500 mb-1.5">Commandes récentes</p>
          {['Pizza Royale · 4 500 FCFA','Yassa Poulet · 3 200 FCFA','Coca-Cola x4 · 1 600 FCFA'].map((o, i) => (
            <div key={o} className="flex items-center justify-between py-1 border-b border-neutral-100 last:border-0">
              <span className="text-[8px] text-neutral-700">{o}</span>
              <span className={`text-[7px] px-1 py-0.5 rounded-full font-semibold ${i===0?'bg-green-100 text-green-700':i===1?'bg-orange-100 text-orange-700':'bg-blue-100 text-blue-700'}`}>{i===0?'Livré':i===1?'En cours':'Nouveau'}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'orders',
    label: 'Commandes',
    description: "Créez et gérez vos commandes en quelques secondes. Notifications automatiques pour vos clients.",
    ui: (
      <div className="w-full h-full bg-[#E5E9EE] p-3 overflow-hidden">
        <div className="bg-white rounded-xl p-2.5 mb-2 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[9px] font-bold text-neutral-900">Nouvelle commande</p>
            <span className="text-[7px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">Nouveau</span>
          </div>
          <div className="space-y-1">
            {[{n:'Thieboudienne',q:'1',p:'4 500'},{ n:'Jus de bissap',q:'2',p:'1 000'}].map(item => (
              <div key={item.n} className="flex justify-between items-center">
                <span className="text-[8px] text-neutral-700">{item.n} ×{item.q}</span>
                <span className="text-[8px] font-semibold text-neutral-900">{item.p} FCFA</span>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-100 mt-2 pt-2 flex justify-between">
            <span className="text-[8px] font-bold text-neutral-900">Total</span>
            <span className="text-[8px] font-bold text-[#166A3A]">5 500 FCFA</span>
          </div>
        </div>
        <div className="space-y-1.5">
          {[{n:'Cmd #124',s:'Livré',c:'bg-green-100 text-green-700'},{n:'Cmd #123',s:'En cours',c:'bg-orange-100 text-orange-700'},{n:'Cmd #122',s:'Payé',c:'bg-blue-100 text-blue-700'}].map(o => (
            <div key={o.n} className="bg-white rounded-xl p-2 shadow-sm flex justify-between items-center">
              <span className="text-[8px] font-medium text-neutral-800">{o.n}</span>
              <span className={`text-[7px] px-1.5 py-0.5 rounded-full font-semibold ${o.c}`}>{o.s}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'marketplace',
    label: 'Boutique en ligne',
    description: "Votre boutique publique prête en 1 clic — partagez votre lien ou QR code sur WhatsApp.",
    ui: (
      <div className="w-full h-full bg-[#E5E9EE] p-3 overflow-hidden">
        <div className="bg-[#166A3A] rounded-xl p-2.5 mb-2 text-center">
          <p className="text-white text-[8px] font-medium">🔗 iziorders.com/ma-boutique</p>
        </div>
        <div className="bg-white rounded-xl p-2 mb-2 shadow-sm">
          <p className="text-[8px] font-bold text-neutral-900 mb-1.5">Mes produits</p>
          <div className="grid grid-cols-2 gap-1">
            {[{n:'Pizza Royale',p:'4 500 FCFA',e:'🍕'},{n:'Burger',p:'3 000 FCFA',e:'🍔'},{n:'Yassa',p:'2 500 FCFA',e:'🍛'},{n:'Jus Bissap',p:'500 FCFA',e:'🥤'}].map(p => (
              <div key={p.n} className="bg-neutral-50 rounded-lg p-1.5 text-center">
                <div className="text-lg mb-0.5">{p.e}</div>
                <p className="text-[7px] font-medium text-neutral-800 leading-tight">{p.n}</p>
                <p className="text-[7px] font-bold text-[#166A3A]">{p.p}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl p-2 shadow-sm text-center">
          <p className="text-[7px] text-neutral-500 mb-1">QR Code boutique</p>
          <div className="w-12 h-12 mx-auto bg-neutral-100 rounded-lg flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#166A3A" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3"/><rect x="19" y="14" width="2" height="2"/><rect x="14" y="19" width="2" height="2"/><rect x="18" y="18" width="3" height="3"/></svg>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'payments',
    label: 'Paiements',
    description: "Encaissez via Mobile Money, Wave, Stripe. Chaque paiement est tracé et notifié instantanément.",
    ui: (
      <div className="w-full h-full bg-[#E5E9EE] p-3 overflow-hidden">
        <div className="bg-white rounded-xl p-2.5 mb-2 shadow-sm">
          <p className="text-[8px] font-bold text-neutral-900 mb-2">Moyens de paiement</p>
          <div className="space-y-1.5">
            {[{n:'Orange Money',c:'bg-orange-50',t:'text-orange-600'},{n:'MTN Mobile Money',c:'bg-yellow-50',t:'text-yellow-700'},{n:'Wave',c:'bg-blue-50',t:'text-blue-600'},{n:'Carte bancaire (Stripe)',c:'bg-purple-50',t:'text-purple-600'}].map(m => (
              <div key={m.n} className={`${m.c} rounded-lg px-2 py-1.5 flex items-center justify-between`}>
                <span className={`text-[8px] font-semibold ${m.t}`}>{m.n}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl p-2 shadow-sm">
          <p className="text-[8px] font-bold text-neutral-900 mb-1.5">Derniers encaissements</p>
          {[{a:'6 790 FCFA',m:'Orange Money',t:'Il y a 2min'},{a:'3 500 FCFA',m:'Wave',t:'Il y a 15min'}].map(t => (
            <div key={t.a+t.t} className="flex justify-between items-center py-1 border-b border-neutral-100 last:border-0">
              <div><p className="text-[8px] font-bold text-neutral-900">{t.a}</p><p className="text-[7px] text-neutral-400">{t.m} · {t.t}</p></div>
              <span className="text-[7px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-semibold">Reçu</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export function Demo() {
  return (
    <section id="demo" className="py-28 px-6 bg-white">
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
            Aperçu de l'application
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-[#151A17] mb-4"
          >
            Voyez IziOrders en action
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-neutral-500 text-lg max-w-xl mx-auto"
          >
            Chaque écran est conçu pour aller vite. Pas de formation, pas de manuel.
          </motion.p>
        </div>

        {/* Screens grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              {/* Phone mockup */}
              <div className="relative mb-4">
                <div
                  className="mx-auto rounded-[32px] border-[6px] border-[#2a2a2a] bg-[#1a1a1a] shadow-2xl shadow-black/20 overflow-hidden"
                  style={{ width: '180px', height: '320px' }}
                >
                  {/* Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#1a1a1a] rounded-full z-10" />
                  {/* Screen content */}
                  <div className="w-full h-full pt-6 overflow-hidden">
                    {screen.ui}
                  </div>
                </div>
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: '0 0 60px rgba(22,106,58,0.15)', margin: '6px' }}
                />
              </div>

              {/* Label */}
              <div className="text-center px-2">
                <p className="font-bold text-[#151A17] mb-1">{screen.label}</p>
                <p className="text-sm text-neutral-500 leading-relaxed">{screen.description}</p>
              </div>
            </motion.div>
          ))}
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
            Essayer gratuitement maintenant
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </motion.a>
          <p className="mt-3 text-sm text-neutral-400">Aucune carte requise · Opérationnel en 3 minutes</p>
        </motion.div>
      </div>
    </section>
  )
}
