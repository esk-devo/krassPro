import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'

export default function NotFound() {
  usePageMeta({ title: '404 | Krass Pro', description: 'Page not found.', noindex: true })
  return (
    <section className="pt-28 pb-16 text-center">
      <div className="max-w-[1200px] mx-auto px-5">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <p className="mt-4 text-gray-600">Page not found.</p>
        <Link
          to="/"
          className="inline-block mt-6 px-8 py-3 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-wider"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
