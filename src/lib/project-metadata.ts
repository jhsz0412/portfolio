import type { Project } from "../data/types.js"
import { projectPath } from "./project-path.js"

export function projectMetadata(project: Project, base: string, siteOrigin?: string) {
  const path = `${base}${projectPath(project.slug).slice(1)}`
  const cover = project.images[0]?.src
  const image = cover ? `${base}${cover.replace(/^\//, "")}` : undefined
  return {
    title: `${project.title} | James Harold Saez`,
    description: project.description,
    path,
    url: siteOrigin ? new URL(path, siteOrigin).href : undefined,
    image: image && siteOrigin ? new URL(image, siteOrigin).href : image,
    imageAlt: project.images[0]?.title,
  }
}
