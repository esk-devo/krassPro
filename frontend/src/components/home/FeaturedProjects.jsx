import { Link } from 'react-router-dom'
import { projects } from '../../data/projects.js'
import ProjectCard from '../ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="projects-preview" className="scroll-mt-24 bg-light-bg py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <Reveal>
          <SectionHeading>Featured Projects</SectionHeading>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-block px-8 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(255,0,0,0.35)] hover:shadow-[0_0_30px_rgba(255,0,0,0.55)] transition-shadow"
          >
            View All Projects
          </Link>
        </Reveal>
      </div>
    </section>
  )
}