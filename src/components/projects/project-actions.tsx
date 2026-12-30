import { ArrowRight, CodeXml, ExternalLink, FileText, Play } from "lucide-react"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import type { Project } from "@/data/types"
import { projectPath } from "@/lib/project-path"

export function ProjectActions({ project, explore = false }: { project: Project; explore?: boolean }) {
  const links = project.links
  const externalActions = [
    { href: links?.live, label: "Live Site", icon: ExternalLink },
    { href: links?.repo, label: "GitHub", icon: CodeXml },
    { href: links?.frontendRepo, label: "Frontend GitHub", icon: CodeXml },
    { href: links?.backendRepo, label: "Backend GitHub", icon: CodeXml },
    { href: links?.demo, label: "Watch Demo", icon: Play },
    { href: explore ? undefined : links?.documentation, label: "Documentation", icon: FileText },
  ].filter(({ href }) => href && /^https?:\/\//i.test(href))

  if (!explore && externalActions.length === 0 && !project.demoOnRequest) return null

  const outline = buttonVariants({ variant: "outline", size: "sm", className: "min-h-9 gap-2 px-3" })

  return (
    <div className="project-links">
      {explore && (
        <Link to={projectPath(project.slug)} className={buttonVariants({ size: "sm", className: "min-h-9 gap-2 px-3" })} aria-label={`Explore Project: ${project.title}`}>
          Explore Project <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      )}
      {externalActions.map(({ href, label, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={outline}>
          {label} <Icon className="size-3.5" aria-hidden="true" />
        </a>
      ))}
      {project.demoOnRequest && (
        <Link to="/#hire-me" className={outline}>Request Demo</Link>
      )}
    </div>
  )
}
