import { useMemo, useRef, useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { projects, getUsedCategories } from '../data/projects.js'
import ProjectsHero from '../components/projects/ProjectsHero.jsx'
import CategoryFilter from '../components/projects/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/home/Reveal.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Projects() {
  usePageMeta({ title: 'Projects | Krass Pro', description: 'A selection of our residential, administrative and mixed-use construction projects.' })

  const [searchParams] = useSearchParams()
  const requested = searchParams.get('category')
  const valid = getUsedCategories().some((c) => c.id === requested)
  const activeCategory = valid ? requested : null

  const filtered = useMemo(() => {
    if (!activeCategory) return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const cardsRef = useRef(null)
  const [scrollTrigger, setScrollTrigger] = useState(0)

  useEffect(() => {
    if (scrollTrigger === 0) return
    const el = cardsRef.current
    if (!el) return
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [scrollTrigger])

  return (
    <div className="bg-light-bg">
      <ProjectsHero />
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="mb-8 flex justify-center">
            <CategoryFilter onFilter={() => setScrollTrigger((n) => n + 1)} />
          </div>
          <div ref={cardsRef} className="scroll-mt-20">
            <p className="text-center text-sm text-gray-500 mb-8">
              Showing {filtered.length} project{filtered.length === 1 ? '' : 's'}
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No projects in this category.</p>
                <Link
                  to="/projects"
                  className="px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider"
                >
                  Show all
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 60}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}