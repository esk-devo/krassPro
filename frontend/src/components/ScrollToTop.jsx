import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
      className="group fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-black/55 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-black/70 hover:border-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <ArrowUp size={20} className={`group-hover:text-primary transition-colors duration-200 ${reduced ? '' : 'transition-transform duration-300 group-hover:-translate-y-0.5'}`} />
    </button>
  )
}