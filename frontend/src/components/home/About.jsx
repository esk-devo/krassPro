import { ShieldCheck, Lightbulb, Ruler, Gauge, Leaf, Handshake } from 'lucide-react'
import aboutPhoto from '../../assets/about-krass.webp'
import { about } from '../../data/about.js'
import Reveal from './Reveal.jsx'
import TiltCard from './TiltCard.jsx'
import SectionHeading from './SectionHeading.jsx'

const iconMap = { ShieldCheck, Lightbulb, Ruler, Gauge, Leaf, Handshake }

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-light-bg py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-primary/40" aria-hidden="true" />
              <img
                src={aboutPhoto}
                alt="Krass Pro construction worker holding a hard hat"
                width="900"
                height="700"
                loading="lazy"
                decoding="async"
                className="relative rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <SectionHeading align="left" className="mb-6">
                About Krass Pro
              </SectionHeading>
              <p className="text-gray-600 leading-relaxed">{about.intro}</p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Reveal>
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 h-full">
              <h3 className="text-lg font-bold text-text-dark mb-3">Our Vision</h3>
              <div className="w-10 h-1 bg-primary mb-4 rounded" />
              <p className="text-sm text-gray-600 leading-relaxed">{about.vision}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 h-full">
              <h3 className="text-lg font-bold text-text-dark mb-3">Our Mission</h3>
              <div className="w-10 h-1 bg-primary mb-4 rounded" />
              <p className="text-sm text-gray-600 leading-relaxed">{about.mission}</p>
            </div>
          </Reveal>
        </div>

        <SectionHeading className="mb-8">Our Core Values</SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {about.values.map((v, i) => {
            const Icon = iconMap[v.icon]
            return (
              <Reveal key={v.title} delay={i * 60}>
                <TiltCard className="h-full">
                  <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(255,0,0,0.12)] transition-colors h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                      {Icon && <Icon size={24} className="text-white" aria-hidden="true" />}
                    </div>
                    <h4 className="text-lg font-bold text-text-dark mb-2">{v.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}