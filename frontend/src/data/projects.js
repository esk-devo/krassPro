import { categories } from "./categories.js";

// diplomatic-district images
import dd1 from "../assets/projects/diplomatic-district/1.webp";
import dd2 from "../assets/projects/diplomatic-district/2.webp";
import dd3 from "../assets/projects/diplomatic-district/3.webp";

// dora-al-karaz images
import dk1 from "../assets/projects/dora-al-karaz/1.webp";
import dk2 from "../assets/projects/dora-al-karaz/2.webp";
import dk3 from "../assets/projects/dora-al-karaz/3.webp";

// peoples-park images
import pp1 from "../assets/projects/peoples-park/1.webp";
import pp2 from "../assets/projects/peoples-park/2.webp";
import pp3 from "../assets/projects/peoples-park/3.webp";

// galala-heights images
import gh1 from "../assets/projects/galala-heights/1.webp";
import gh2 from "../assets/projects/galala-heights/2.webp";
import gh3 from "../assets/projects/galala-heights/3.webp";
import gh4 from "../assets/projects/galala-heights/4.webp";

// mazarine-extension images
import me1 from "../assets/projects/mazarine-extension/1.webp";
import me2 from "../assets/projects/mazarine-extension/2.webp";
import me3 from "../assets/projects/mazarine-extension/3.webp";

// skala-mountain-view images
import sm1 from "../assets/projects/scala-mountain-view/1.webp";
import sm2 from "../assets/projects/scala-mountain-view/2.webp";
import sm3 from "../assets/projects/scala-mountain-view/3.webp";

// the-vill-compound images
import vc1 from "../assets/projects/the-vill-compound/1.webp";
import vc2 from "../assets/projects/the-vill-compound/2.webp";
import vc3 from "../assets/projects/the-vill-compound/3.webp";
import vc4 from "../assets/projects/the-vill-compound/4.webp";
import vc5 from "../assets/projects/the-vill-compound/5.webp";

export const projects = [
  {
    slug: "the-vill-compound",
    title: "The Vill Compound",
    shortName: "The Vill Compound",
    category: "residential",
    location: "New Cairo",
    client: "Military Works Administration",
    featured: true,
    images: [vc1, vc2, vc3, vc4, vc5],
    // tune: heroPosition is object-position; the second value moves the visible band (0% = top of the photo, 100% = bottom)
    heroImageIndex: 0,
    heroPosition: "50% 55%",
    // TODO: review
    description:
      "Located in New Cairo, The Vill Compound is a residential development designed to offer a modern and comfortable living experience. Combining contemporary architectural design with thoughtfully planned spaces, the project focuses on quality construction, functionality, and attention to detail, creating a welcoming residential environment.",
  },

  {
    slug: "galala-heights",
    title: "Galala Heights Ain Sokhna",
    shortName: "Galala Heights",
    category: "mixed-use",
    location: "Ain Sokhna",
    client: "Military Works Administration",
    featured: true,
    images: [gh1, gh4, gh2, gh3],
    // TODO: review
    description:
      "Galala Heights Ain Sokhna is Located in Ain Sokhna, Galala Heights is a development that reflects the harmony between modern architecture and the natural beauty of its surroundings. The project focuses on delivering well-planned spaces with attention to construction quality, precision, and architectural details, creating a distinctive development in one of Egypt’s remarkable coastal destinations.",
  },

  {
    slug: "peoples-park",
    title: "People's Park, New Administrative Capital",
    shortName: "People's Park",
    category: "administrative",
    location: "New Administrative Capital, Western Sector",
    client: "Military Works Administration",
    featured: true,
    images: [pp1, pp2, pp3],
    // TODO: review
    description:
      "A landmark development in the New Administrative Capital, People's Park is designed to create an inviting outdoor environment that combines open green spaces, thoughtful landscaping, and functional recreational areas. Located in the Western Sector, the project reflects a commitment to quality execution and well-planned public spaces.",
  },

  {
    slug: "dora-al-karaz",
    title: "Dora Al Karaz Project",
    shortName: "Dora Al Karaz",
    category: "residential",
    location: "New Administrative Capital", // TODO: PDF table says New Cairo, confirm
    client: "Military Works Administration",
    featured: false,
    images: [dk1, dk2, dk3],
    // TODO: review
    description:
      "Dora Al Karaz Project is Located in Egypt’s New Administrative Capital, Dora Al Karaz Project showcases a modern approach to urban development, combining contemporary architectural design with functional spaces and attention to detail. The project reflects a commitment to quality construction and creating spaces that meet modern living standards.",
  },

  {
    slug: "mazarine-extension",
    title: "Mazarine Extension (Villas - Chalets)",
    shortName: "Mazarine Extension",
    category: "residential",
    location: "New Alameen",
    client: "Military Works Administration",
    featured: false,
    images: [me1, me2, me3],
    // TODO: review
    description:
      "Mazarine Extension (Villas - Chalets) is Located in New Alamein City, Mazarine Extension is a premium residential development featuring a collection of villas and chalets. The project combines contemporary architectural design with carefully planned spaces, offering a modern coastal lifestyle that balances comfort, elegance, and functionality.",
  },
  {
    slug: "scala-mountain-view",
    title: "Skala Mountain View",
    shortName: "Skala Mountain View",
    category: "residential",
    location: "Mountain View",
    client: null,
    featured: false,
    images: [sm1, sm2, sm3],
    // TODO: review
    description:
      "SKala Mountain View is Located in Mountain View, SKala is a distinctive residential development that brings together contemporary architecture, elegant design, and thoughtfully planned spaces. The project reflects a balance between modern living and natural surroundings, with a focus on quality construction, functionality, and attention to detail.",
  },

  {
    slug: "diplomatic-district",
    title: "Diplomatic District Project",
    shortName: "Diplomatic District",
    category: "residential",
    location: "New Administrative Capital",
    client: "Military Works Administration",
    featured: false,
    images: [dd1, dd2, dd3],
    // TODO: review
    description:
      "Diplomatic District Project is a prestigious development located in Egypt’s New Administrative Capital, dedicated to hosting diplomatic missions and international institutions. The project combines modern architectural design with functional spaces and advanced infrastructure, creating a distinguished environment that reflects the capital’s vision of becoming a leading center for diplomacy and international cooperation.",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getRelatedProjects(slug, limit = 3) {
  const current = getProjectBySlug(slug);
  if (!current) return [];
  const sameCategory = projects.filter(
    (project) => project.slug !== slug && project.category === current.category,
  );
  const others = projects.filter(
    (project) => project.slug !== slug && project.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getUsedCategories() {
  const used = new Set(projects.map((project) => project.category));
  return categories.filter((category) => used.has(category.id));
}

export default projects;
