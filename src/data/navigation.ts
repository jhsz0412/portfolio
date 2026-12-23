import type { NavItem, SectionId } from "./types"

export const navItems: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About Me", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Tech Stack", id: "tech-stack" },
  { label: "Hire Me", id: "hire-me", cta: true },
]

export const sectionIds: SectionId[] = navItems.map((item) => item.id)
