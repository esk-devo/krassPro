import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const NAVBAR_OFFSET = 80

export default function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
          window.scrollTo({ top: y, behavior: 'smooth' })
        }
      }
      requestAnimationFrame(() => requestAnimationFrame(tryScroll))
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  return null
}