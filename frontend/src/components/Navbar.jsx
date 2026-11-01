import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import logoWhite from '../assets/krasspro-white.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/#services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id || 'home')
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    ;['about', 'services', 'contact'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    const onScrollTop = () => {
      if (window.scrollY < 200) setActiveSection('home')
    }
    window.addEventListener('scroll', onScrollTop)
    onScrollTop()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [location.pathname])

  const isActive = (item) => {
    if (item.label === 'Home') return location.pathname === '/' && activeSection === 'home'
    if (item.label === 'Projects') return location.pathname.startsWith('/projects')
    const id = item.to.split('#')[1]
    if (location.pathname === '/') return activeSection === id
    return false
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? 'bg-black/55' : 'bg-black/40'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      <div className="relative max-w-[1200px] mx-auto px-5">
        {/* Desktop */}
        <div className="hidden md:grid grid-cols-3 items-center py-3">
          <div className="flex items-center">
            <Link to="/" onClick={() => setOpen(false)}>
              <img src={logoWhite} alt="Krass Pro Logo" className="w-[90px]" />
            </Link>
          </div>
          <div className="flex items-center justify-center gap-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`relative text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 ${
                  isActive(l)
                    ? 'text-primary after:w-full'
                    : 'text-white after:w-0 hover:after:w-full hover:text-white/80'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-end">
            <Link
              to="/#contact"
              className="px-5 py-2 rounded-full bg-primary text-white text-xs font-semibold tracking-wider uppercase shadow-[0_0_20px_rgba(255,0,0,0.35)] hover:shadow-[0_0_30px_rgba(255,0,0,0.55)] transition-shadow"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile bar */}
        <div className="md:hidden flex items-center justify-between py-3">
          <Link to="/" onClick={() => setOpen(false)}>
            <img src={logoWhite} alt="Krass Pro Logo" className="w-[90px]" />
          </Link>
          <button
            ref={buttonRef}
            className="flex flex-col gap-[5px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div id="mobile-menu" ref={menuRef} className="md:hidden mb-3 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 p-5 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                  isActive(l) ? 'text-primary' : 'text-white'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 px-5 py-2 rounded-full bg-primary text-white text-xs font-semibold tracking-wider uppercase text-center shadow-[0_0_20px_rgba(255,0,0,0.35)]"
            >
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}