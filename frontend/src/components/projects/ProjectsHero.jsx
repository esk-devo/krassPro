import { Link } from 'react-router-dom'
import workers from '../../assets/hero/workers.webp'

export default function ProjectsHero() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <header className="relative h-[70svh] md:h-[72svh] min-h-[560px] max-h-[780px] flex items-end justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={workers}
          alt="Construction workers on a building site"
          className={`absolute inset-0 w-full h-full object-cover object-[center_top] md:object-[center_5%] ${reduced ? '' : 'animate-hero-zoom'}`}
          width="2000"
          height="1080"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="absolute inset-0 bg-primary/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90" />
      <div
        className={`relative z-10 w-full max-w-[1200px] mx-auto px-5 pb-10 md:pb-12 text-center text-white ${reduced ? '' : 'opacity-0 animate-fade-in'}`}
        style={reduced ? undefined : { animationDelay: '0.3s' }}
      >
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white">Projects</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest mb-3">Our Projects</h1>
        <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">
          A selection of our residential, administrative and mixed-use construction projects.
        </p>
      </div>
    </header>
  )
}