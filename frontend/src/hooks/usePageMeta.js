import { useEffect } from 'react'

export default function usePageMeta({ title, description, noindex = false }) {
  useEffect(() => {
    if (title) document.title = title
    const setMeta = (name, content, attr = 'name') => {
      if (!content) return
      let el = document.querySelector(`meta[${attr}="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }
    setMeta('description', description)
    setMeta('robots', noindex ? 'noindex, nofollow' : null)
  }, [title, description, noindex])
}
