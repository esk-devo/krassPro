import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'

export default function ProjectCard({ project }) {
  const category = categories.find((c) => c.id === project.category)
  const cover = project.images && project.images.length ? project.images[0] : null

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex h-full flex-col bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(255,0,0,0.12)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-gray-100">
        {cover && (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            decoding="async"
            width="1600"
            height="1200"
            className="project-cover w-full h-full object-cover"
          />
        )}
        {category && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-medium tracking-wide">
            {category.label}
          </span>
        )}
      </div>
      <div className="p-5 flex-1">
        <h3 className="text-lg font-bold text-text-dark mb-1 group-hover:text-primary transition-colors truncate">
          {project.shortName || project.title}
        </h3>
        {project.location && <p className="text-sm text-gray-500">{project.location}</p>}
      </div>
    </Link>
  )
}