import { useLayoutEffect, useRef } from "react"
import AOS from "aos"
import { BrowserRouter, Routes, Route, useLocation, matchPath } from "react-router-dom"
import { projects } from "@/data/projects"
import { projectMetadata } from "@/lib/project-metadata"
import { asset } from "@/lib/asset"
import Home from "./pages/Home"
import ProjectDetails from "./pages/ProjectDetails"

function RouteEffects() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef<string | null>(null)

  useLayoutEffect(() => {
    const anchor = hash ? document.getElementById(hash.slice(1)) : null
    if (previousPath.current === pathname) {
      anchor?.scrollIntoView()
      return
    }
    const navigated = previousPath.current !== null
    previousPath.current = pathname

    AOS.refreshHard()
    if (navigated) document.getElementById("main-content")?.focus({ preventScroll: true })
    if (anchor) anchor.scrollIntoView({ behavior: "instant" })
    else if (navigated) window.scrollTo({ top: 0, behavior: "instant" })

    const slug = matchPath("/projects/:slug", pathname)?.params.slug
    const project = projects.find((entry) => entry.slug === slug)
    const home = pathname === "/"
    const origin = import.meta.env.VITE_SITE_URL || window.location.origin
    const metadata = project && projectMetadata(project, import.meta.env.BASE_URL, origin)
    const title = metadata ? metadata.title : home ? "James Harold Saez — Full-Stack Developer" : "Page not found | James Harold Saez"
    const description = metadata ? metadata.description : home
      ? "James Harold Saez — Technical Consultant and Full-Stack Developer building modern business applications, HRIS platforms, and custom web systems."
      : undefined
    const socialDescription = home
      ? "Full-stack developer building practical business software: HRIS, inventory, POS, recruitment, and reporting systems."
      : description
    const image = metadata ? metadata.image : home ? new URL(asset("/me.jpg"), origin).href : undefined
    const canonical = metadata ? metadata.url : home ? new URL(asset("/"), origin).href : undefined

    document.title = title
    updateMeta("name", "description", description)
    updateMeta("name", "robots", home || project ? undefined : "noindex")
    updateMeta("name", "twitter:card", metadata ? (image ? "summary_large_image" : "summary") : undefined)
    updateMeta("property", "og:type", home || project ? "website" : undefined)
    updateMeta("property", "og:title", home ? "James Harold Saez — Full-Stack Developer & Technical Consultant" : project ? title : undefined)
    updateMeta("property", "og:description", socialDescription)
    updateMeta("property", "og:image", image)
    updateMeta("property", "og:image:alt", metadata ? metadata.imageAlt : undefined)
    updateMeta("property", "og:url", canonical)

    const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement("link")
    if (canonical) {
      canonicalLink.rel = "canonical"
      canonicalLink.href = canonical
      document.head.append(canonicalLink)
    } else {
      canonicalLink.remove()
    }
  }, [hash, pathname])

  return null
}

function updateMeta(attribute: "name" | "property", name: string, content?: string) {
  const tag = document.head.querySelector(`meta[${attribute}="${name}"]`) ?? document.createElement("meta")
  if (content) {
    tag.setAttribute(attribute, name)
    tag.setAttribute("content", content)
    document.head.append(tag)
  } else {
    tag.remove()
  }
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="*" element={<ProjectDetails />} />
      </Routes>
    </BrowserRouter>
  )
}
