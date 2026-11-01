import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import {
  TowerCrane,
  Wheelbarrow,
  BricksTrowel,
  Bulldozer,
  WorkerBust,
  TrafficCone,
  DumpTruck,
  ConcreteMixer,
  WindowFrameHoisted,
  Jackhammer,
  BuildingCrane,
  WorkerDigging,
} from '../components/home/hero-icons.jsx'
import { projects } from '../data/projects.js'
import { company } from '../data/company.js'
import About from '../components/home/About.jsx'
import Services from '../components/home/Services.jsx'
import FeaturedProjects from '../components/home/FeaturedProjects.jsx'
import Contact from '../components/home/Contact.jsx'

const HeroScene = lazy(() => import('../components/three/HeroScene.jsx'))

const heroIcons = [
  { Icon: TowerCrane, size: 56, color: 'rgba(255,255,255,0.28)', pos: { left: '6%', top: '18%' }, duration: '6s', delay: '0s', mobile: true },
  { Icon: Wheelbarrow, size: 52, color: 'rgba(255,255,255,0.24)', pos: { right: '7%', top: '14%' }, duration: '7s', delay: '1s', mobile: true },
  { Icon: BricksTrowel, size: 50, color: 'rgba(255,255,255,0.26)', pos: { left: '8%', bottom: '22%' }, duration: '6.5s', delay: '0.5s', mobile: true },
  { Icon: Bulldozer, size: 58, color: 'rgba(255,0,0,0.3)', pos: { right: '9%', bottom: '24%' }, duration: '8s', delay: '2s', mobile: true },
  { Icon: WorkerBust, size: 48, color: 'rgba(255,255,255,0.3)', pos: { left: '14%', top: '30%' }, duration: '6.8s', delay: '0.8s', mobile: true },
  { Icon: TrafficCone, size: 44, color: 'rgba(255,0,0,0.32)', pos: { right: '15%', top: '32%' }, duration: '5.5s', delay: '2.5s', mobile: true },
  { Icon: DumpTruck, size: 54, color: 'rgba(255,255,255,0.24)', pos: { left: '10%', bottom: '30%' }, duration: '7.2s', delay: '1.2s', mobile: false },
  { Icon: ConcreteMixer, size: 56, color: 'rgba(255,255,255,0.22)', pos: { right: '12%', bottom: '32%' }, duration: '7.8s', delay: '2.2s', mobile: false },
  { Icon: WindowFrameHoisted, size: 48, color: 'rgba(255,255,255,0.26)', pos: { left: '18%', top: '20%' }, duration: '6.2s', delay: '1.8s', mobile: false },
  { Icon: Jackhammer, size: 46, color: 'rgba(255,255,255,0.28)', pos: { right: '18%', top: '22%' }, duration: '6.6s', delay: '1.4s', mobile: false },
  { Icon: BuildingCrane, size: 58, color: 'rgba(255,255,255,0.24)', pos: { left: '20%', bottom: '18%' }, duration: '7.4s', delay: '2.4s', mobile: false },
  { Icon: WorkerDigging, size: 50, color: 'rgba(255,255,255,0.26)', pos: { right: '20%', bottom: '20%' }, duration: '6.4s', delay: '1.6s', mobile: false },
]

export default function Home() {
  usePageMeta({ title: 'Krass Pro | Construction & Contracting', description: 'Krass Pro construction and contracting company.' })
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const statsList = [
    { label: 'Projects', value: projects.length },
    { label: 'Service Categories', value: 3 },
  ]
  if (company.stats) {
    Object.entries(company.stats).forEach(([key, val]) => {
      if (val != null) {
        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()).trim()
        statsList.push({ label, value: val })
      }
    })
  }

  const [counts, setCounts] = useState(statsList.map(() => 0))
  const [started, setStarted] = useState(false)
  const statsRef = useRef(null)

  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (prefersReducedMotion) {
      setCounts(statsList.map((s) => s.value))
      setStarted(true)
      return
    }
    const el = statsRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!started || prefersReducedMotion) return
    const duration = 1500
    const start = performance.now()
    const targets = statsList.map((s) => s.value)
    let raf
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCounts(targets.map((v) => Math.round(v * eased)))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started])

  useEffect(() => {
    if (prefersReducedMotion) return
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setParallax({ x, y })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [prefersReducedMotion])

  return (
    <>
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-black via-black to-primary/40 pb-24">
        <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-black to-primary/60" />}>
          <HeroScene />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-primary/60 z-[2]" />

        {/* Floating construction icons */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none overflow-hidden"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `translate(${parallax.x * 8}px, ${parallax.y * 8}px)`,
          }}
        >
          {heroIcons.map((item, idx) => {
            const Icon = item.Icon
            return (
              <div
                key={idx}
                className={`${item.mobile ? '' : 'hidden sm:block'}`}
                style={{ position: 'absolute', ...item.pos }}
              >
                <Icon
                  size={item.size}
                  color={item.color}
                  className={prefersReducedMotion ? '' : 'animate-float'}
                  style={{
                    animationDuration: item.duration,
                    animationDelay: item.delay,
                  }}
                />
              </div>
            )
          })}
        </div>

        <div className="relative z-[3] max-w-[1200px] mx-auto px-5 text-center text-white pt-20">
          <h1 className="font-bold mb-4 uppercase opacity-0 animate-fade-in-up" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '0.05em', animationDelay: '0s' }}>
            <span className="block">Building</span>
            <span className="block" style={{ animationDelay: '0.3s' }}>
              Egypt's Future
            </span>
          </h1>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto mb-6 text-white/80 opacity-0 animate-fade-in leading-relaxed"
            style={{ animationDelay: '0.6s' }}
          >
            Leading construction and project development company delivering high-quality residential,
            commercial, and infrastructure projects
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.9s' }}>
            <Link
              to="/projects"
              className="px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider hover:-translate-y-1 transition-transform"
            >
              View Projects
            </Link>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border-2 border-white text-white text-sm font-semibold uppercase tracking-wider hover:bg-white hover:text-primary transition-colors"
            >
              Contact Us
            </a>
          </div>
          <div ref={statsRef} className="flex flex-col md:flex-row justify-center gap-6 md:gap-10 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            {statsList.map((s, i) => (
              <div key={s.label} className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">{counts[i]}</h3>
                <p className="text-xs uppercase tracking-widest opacity-80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-scroll-indicator absolute bottom-6 left-1/2 -translate-x-1/2 z-[3]">
          <span className="block w-8 h-12 border-2 border-white rounded-full relative">
            <span className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full animate-scroll" />
          </span>
        </div>
      </section>

      <About />
      <Services />
      <FeaturedProjects />
      <Contact />
    </>
  )
}