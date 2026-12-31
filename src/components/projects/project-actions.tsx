import type { ReactElement } from "react"
import { Menu } from "@base-ui/react/menu"
import { Tooltip } from "@base-ui/react/tooltip"
import { ArrowRight, ExternalLink, FileText, Play } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import type { Project } from "@/data/types"
import { projectPath } from "@/lib/project-path"

type Repository = { href: string; label: string }

const actionSize = { size: "sm", className: "min-h-9 gap-2 px-3" } as const
const outline = buttonVariants({ ...actionSize, variant: "outline" })
const githubButton = buttonVariants({ variant: "outline", size: "icon-lg", className: "cursor-pointer" })

function isProjectUrl(href: string | undefined): href is string {
  if (!href || !/^https?:\/\/[^/\s]/i.test(href)) return false

  try {
    const url = new URL(href)
    return !!url.hostname && !url.username && !url.password
  } catch {
    return false
  }
}

export function ProjectActions({ project, explore = false }: { project: Project; explore?: boolean }) {
  const links = project.links
  const liveSite = isProjectUrl(links?.live) ? links.live : undefined
  const repositories = [
    { href: links?.repo, label: "Repository" },
    { href: links?.backendRepo, label: "Backend" },
    { href: links?.frontendRepo, label: "Frontend" },
  ].filter((repository): repository is Repository => isProjectUrl(repository.href))
  const supportingLinks = [
    { href: links?.demo, label: "Watch Demo", icon: Play },
    { href: explore ? undefined : links?.documentation, label: "Documentation", icon: FileText },
  ].filter(({ href }) => isProjectUrl(href))
  const hasPublicLinks = !!liveSite || repositories.length > 0

  if (!explore && !hasPublicLinks && supportingLinks.length === 0 && !project.demoOnRequest) return null

  return (
    <div className="project-links">
      {explore && (
        <Link to={projectPath(project.slug)} className={buttonVariants(actionSize)} aria-label={`Explore Project: ${project.title}`}>
          Explore Project <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      )}
      {(explore || hasPublicLinks) && (
        <div className="flex items-center gap-2">
          {liveSite ? (
            <a href={liveSite} target="_blank" rel="noopener noreferrer" className={outline} aria-label={`Live Site: ${project.title} (opens in a new tab)`}>
              Live Site <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : explore && (
            <button type="button" className={outline} disabled aria-label={`Live Site unavailable: ${project.title}`}>
              <span className="line-through">Live Site</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {repositories.length > 0 ? (
            <GitHubAction repositories={repositories} projectTitle={project.title} />
          ) : explore && (
            <button type="button" className={githubButton} disabled aria-label={`GitHub unavailable: ${project.title}`}>
              <span className="relative inline-flex items-center justify-center" aria-hidden="true">
                <FaGithub className="size-4" />
                <span className="absolute h-0.5 w-5 -rotate-45 bg-current ring-1 ring-background" />
              </span>
            </button>
          )}
        </div>
      )}
      {supportingLinks.map(({ href, label, icon: Icon }) => (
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

function GitHubAction({ repositories, projectTitle }: { repositories: Repository[]; projectTitle: string }) {
  const [first] = repositories

  if (repositories.length === 1) {
    return (
      <GitHubTooltip label="Open GitHub repository" trigger={
        <a href={first.href} target="_blank" rel="noopener noreferrer" className={githubButton} aria-label={`GitHub repository: ${projectTitle} (opens in a new tab)`}>
          <FaGithub className="size-4" aria-hidden="true" />
        </a>
      } />
    )
  }

  return (
    <Menu.Root modal={false}>
      <GitHubTooltip label="GitHub repositories" trigger={
        <Menu.Trigger className={githubButton} aria-label={`GitHub repositories: ${projectTitle}`}>
          <FaGithub className="size-4" aria-hidden="true" />
        </Menu.Trigger>
      } />
      <Menu.Portal>
        <Menu.Positioner className="z-50" align="end" sideOffset={6}>
          <Menu.Popup aria-label="GitHub repositories" className="min-w-36 rounded-lg border border-border bg-popover p-1 text-sm text-popover-foreground shadow-md">
            {repositories.map(({ href, label }) => (
              <Menu.LinkItem
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                closeOnClick
                aria-label={`${label} GitHub repository (opens in a new tab)`}
                className="flex min-h-9 items-center justify-between gap-3 rounded-md px-2 outline-none data-highlighted:bg-muted data-highlighted:text-foreground"
              >
                {label} <ExternalLink className="size-3.5" aria-hidden="true" />
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

function GitHubTooltip({ label, trigger }: { label: string; trigger: ReactElement }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={trigger} />
      <Tooltip.Portal>
        <Tooltip.Positioner className="z-50" side="top" sideOffset={6}>
          <Tooltip.Popup className="rounded-md border border-border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-sm">
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
