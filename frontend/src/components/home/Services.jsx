import { Home, Building2, Route, Check } from 'lucide-react'
import { services } from '../../data/services.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const iconMap = { Home, Building2, Route }

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-dark-bg py-20 text-white">
      <div className="max-w-[1200px] mx-auto px-5">
        <Reveal className="text-white">
          <SectionHeading>Our Services</SectionHeading>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.title} delay={i * 80}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 h-full hover:-translate-y-1 hover:border-primary/60 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-5">
                    {Icon && <Icon size={28} className="text-primary" aria-hidden="true" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{s.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-5">{s.description}</p>
                  <ul className="space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-white/80">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}