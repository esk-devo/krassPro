import { categories } from './categories.js'

// diplomatic-district images
import dd1 from '../assets/projects/diplomatic-district/1.webp'
import dd2 from '../assets/projects/diplomatic-district/2.webp'
import dd3 from '../assets/projects/diplomatic-district/3.webp'

// dora-al-karaz images
import dk1 from '../assets/projects/dora-al-karaz/1.webp'
import dk2 from '../assets/projects/dora-al-karaz/2.webp'
import dk3 from '../assets/projects/dora-al-karaz/3.webp'

// peoples-park images
import pp1 from '../assets/projects/peoples-park/1.webp'
import pp2 from '../assets/projects/peoples-park/2.webp'
import pp3 from '../assets/projects/peoples-park/3.webp'

// galala-heights images
import gh1 from '../assets/projects/galala-heights/1.webp'
import gh2 from '../assets/projects/galala-heights/2.webp'
import gh3 from '../assets/projects/galala-heights/3.webp'

// mazarine-extension images
import me1 from '../assets/projects/mazarine-extension/1.webp'
import me2 from '../assets/projects/mazarine-extension/2.webp'
import me3 from '../assets/projects/mazarine-extension/3.webp'

// scala-mountain-view images
import sm1 from '../assets/projects/scala-mountain-view/1.webp'
import sm2 from '../assets/projects/scala-mountain-view/2.webp'
import sm3 from '../assets/projects/scala-mountain-view/3.webp'

export const projects = [
  {
    slug: 'diplomatic-district',
    title: 'Diplomatic District Project',
    shortName: 'Diplomatic District',
    category: 'residential',
    location: 'New Administrative Capital',
    client: 'Military Works Administration',
    value: 80000000,
    featured: true,
    images: [dd1, dd2, dd3],
    // TODO: review
    description: 'Diplomatic District Project is located in the New Administrative Capital. It was contracted to the Military Works Administration.',
  },
  {
    slug: 'dora-al-karaz',
    title: 'Dora Al Karaz Project',
    shortName: 'Dora Al Karaz',
    category: 'residential',
    location: 'New Administrative Capital', // TODO: PDF table says New Cairo, confirm
    client: 'Military Works Administration',
    value: 75000000,
    featured: false,
    images: [dk1, dk2, dk3],
    // TODO: review
    description: 'Dora Al Karaz Project is located in the New Administrative Capital. It was contracted to the Military Works Administration.',
  },
  {
    slug: 'peoples-park',
    title: "People's Park, New Administrative Capital",
    shortName: "People's Park",
    category: 'administrative',
    location: 'New Administrative Capital, Western Sector',
    client: 'Military Works Administration',
    value: 75000000,
    featured: false,
    images: [pp1, pp2, pp3],
    // TODO: review
    description: "People's Park is a project in the New Administrative Capital, Western Sector. It was contracted to the Military Works Administration.",
  },
  {
    slug: 'galala-heights',
    title: 'Galala Heights Ain Sokhna',
    shortName: 'Galala Heights',
    category: 'mixed-use',
    location: 'Ain Sokhna',
    client: 'Military Works Administration',
    value: 92000000,
    featured: true,
    images: [gh1, gh2, gh3],
    // TODO: review
    description: 'Galala Heights Ain Sokhna is located in Ain Sokhna. It was contracted to the Military Works Administration.',
  },
  {
    slug: 'mazarine-extension',
    title: 'Mazarine Extension (Villas - Chalets)',
    shortName: 'Mazarine Extension',
    category: 'residential',
    location: 'New Alameen',
    client: 'Military Works Administration',
    value: 112000000,
    featured: true,
    images: [me1, me2, me3],
    // TODO: review
    description: 'Mazarine Extension (Villas - Chalets) is located in New Alameen. It was contracted to the Military Works Administration.',
  },
  {
    slug: 'scala-mountain-view',
    title: 'Scala Mountain View',
    shortName: 'Scala Mountain View',
    category: 'residential',
    location: 'Mountain View',
    client: null,
    value: 70000000,
    featured: false,
    images: [sm1, sm2, sm3],
    // TODO: review
    description: 'Scala Mountain View is located in Mountain View.',
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null
}

export function getRelatedProjects(slug, limit = 3) {
  const current = getProjectBySlug(slug)
  if (!current) return []
  const sameCategory = projects.filter(
    (project) => project.slug !== slug && project.category === current.category
  )
  const others = projects.filter(
    (project) => project.slug !== slug && project.category !== current.category
  )
  return [...sameCategory, ...others].slice(0, limit)
}

export function getUsedCategories() {
  const used = new Set(projects.map((project) => project.category))
  return categories.filter((category) => used.has(category.id))
}

export default projects