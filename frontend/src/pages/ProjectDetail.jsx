import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { getProjectBySlug, getRelatedProjects } from '../data/projects.js'
import { categories } from '../data/categories.js'
import { SHOW_CONTRACT_DETAILS } from '../config.js'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import Reveal from '../components/home/Reveal.jsx'
import SectionHeading from '../components/home/SectionHeading.jsx'
import {
  MapPin, Tag, Calendar, Ruler, Clock, CheckCircle, User,
  ChevronLeft, ChevronRight,
} from 'lucide-react'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [active, setActive] = useState(0)

  const project = getProjectBySlug(slug)

  usePageMeta({
    title: project ? `${project.title} | Krass Pro` : 'Project not found | Krass Pro',
    description: project ? project.description : undefined,
    noindex: !project,
  })

  useEffect(() => {
    if (!project) return
    setActive(0)
    document.title = `${project.title} | Krass Pro`
  }, [slug, project])

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const category = categories.find((c) => c.id === project.category)
  const images = project.images && project.images.length ? project.images : []
  const total = images.length
  const safeActive = Math.min(active, Math.max(total - 1, 0))
  const heroIndex =
    typeof project.heroImageIndex === 'number' &&
    project.heroImageIndex >= 0 &&
    project.heroImageIndex < total
      ? project.heroImageIndex
      : 0
  const heroImage = images[heroIndex]

  const prev = () => setActive((i) => (i - 1 + total) % total)
  const next = () => setActive((i) => (i + 1) % total)

  const infoRows = []
  if (project.location) infoRows.push({ icon: MapPin, label: 'Location', value: project.location })
  if (category) infoRows.push({ icon: Tag, label: 'Category', value: category.label })
  if (project.year != null && project.year !== '') infoRows.push({ icon: Calendar, label: 'Year', value: project.year })
  if (project.area != null && project.area !== '') infoRows.push({ icon: Ruler, label: 'Area', value: project.area })
  if (project.duration != null && project.duration !== '') infoRows.push({ icon: Clock, label: 'Duration', value: project.duration })
  if (project.status != null && project.status !== '') infoRows.push({ icon: CheckCircle, label: 'Status', value: project.status })
  if (SHOW_CONTRACT_DETAILS) {
    if (project.client != null && project.client !== '') infoRows.push({ icon: User, label: 'Client', value: project.client })
  }

  const related = getRelatedProjects(slug, 3)

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="bg-light-bg">
      <header className="relative h-[70svh] md:h-[72svh] min-h-[560px] max-h-[780px] flex items-end justify-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {heroImage && (
            <img
              src={heroImage}
              alt={project.title}
              className={`absolute inset-0 w-full h-full object-cover object-[center_top] md:object-[center_5%] ${reduced ? '' : 'animate-hero-zoom'}`}
               style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined}
              width="2000"
              height="1080"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90" />
        <div className={`relative z-10 w-full max-w-[1200px] mx-auto px-5 pb-10 md:pb-12 text-center text-white ${reduced ? '' : 'opacity-0 animate-fade-in'}`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/projects" className="hover:text-white transition-colors">Projects</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{project.title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest mb-3">{project.title}</h1>
          {project.location && (
            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">{project.location}</p>
          )}
        </div>
      </header>

      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-10">
              {total > 0 && (
                <Reveal>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                      <img
                        src={images[safeActive]}
                        alt={`${project.title} image ${safeActive + 1} of ${total}`}
                        className="w-full h-full object-cover"
                        loading="eager"
                        decoding="async"
                      />
                      {total > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <button
                            type="button"
                            onClick={next}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <ChevronRight size={20} />
                          </button>
                          <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-medium">
                            {safeActive + 1} / {total}
                          </span>
                        </>
                      )}
                    </div>
                    {total > 1 && (
                      <div className="flex gap-3 p-4 overflow-x-auto">
                        {images.map((src, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`Show image ${i + 1} of ${total}`}
                            aria-current={i === safeActive ? 'true' : undefined}
                            className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              i === safeActive ? 'border-primary' : 'border-transparent'
                            }`}
                          >
                            <img
                              src={src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="project-cover w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              )}

              {project.description && (
                <Reveal>
                  <SectionHeading align="left">About this project</SectionHeading>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{project.description}</p>
                </Reveal>
              )}
            </div>

            <div className="md:col-span-1">
              <div className="md:sticky md:top-24 space-y-6">
                {infoRows.length > 0 && (
                  <Reveal>
                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                      <h2 className="text-lg font-bold text-text-dark mb-4">Project Information</h2>
                      <ul className="space-y-3">
                        {infoRows.map((row) => {
                          const Icon = row.icon
                          return (
                            <li key={row.label} className="flex items-start gap-3">
                              <Icon size={18} className="text-primary mt-0.5 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs uppercase tracking-wide text-gray-500">{row.label}</p>
                                <p className="text-sm font-medium text-text-dark break-words">{row.value}</p>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </Reveal>
                )}

                <Reveal>
                  <Link
                    to="/#contact"
                    className="block text-center px-8 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(255,0,0,0.35)] hover:shadow-[0_0_30px_rgba(255,0,0,0.55)] transition-shadow"
                  >
                    Get in Touch
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-5">
            <Reveal>
              <SectionHeading>Related Projects</SectionHeading>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
