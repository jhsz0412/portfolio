import { useMemo } from "react"
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { ScrollToTop } from "@/components/common/scroll-to-top"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { getCaseStudySections } from "@/components/projects/case-study-sections"
import { ProjectActions } from "@/components/projects/project-actions"
import { ProjectLabels } from "@/components/projects/project-labels"
import { buttonVariants } from "@/components/ui/button"
import { getProjectIndustry, getRelatedProjects, projects } from "@/data/projects"
import type { Project } from "@/data/types"
import { useActiveSection } from "@/hooks/use-active-section"
import { projectPath } from "@/lib/project-path"
import "@/styles/sections/case-study.css"

export default function ProjectDetails() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader projectPage />
      <main id="main-content" className="site-main case-study" tabIndex={-1}>
        <div className="section-inner">
          <nav aria-label="Breadcrumb">
            <ol className="case-breadcrumbs">
              <li><Link to="/#home">Home</Link></li>
              <li><ChevronRight aria-hidden="true" /><Link to="/#projects">Projects</Link></li>
              {project && <li aria-current="page"><ChevronRight aria-hidden="true" /><span>{project.title}</span></li>}
            </ol>
          </nav>
          <Link to="/#projects" className="case-back-link">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Projects
          </Link>
          {project ? (
            <CaseStudy key={project.slug} project={project} previous={projects[index - 1]} next={projects[index + 1]} />
          ) : (
            <header className="case-header">
              <h1 className="section-title">Project not found</h1>
              <p className="section-description">Choose a project from the portfolio to explore its case study.</p>
            </header>
          )}
        </div>
      </main>
      <SiteFooter />
      <ScrollToTop />
    </div>
  )
}

function CaseStudy({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  const sections = useMemo(() => getCaseStudySections(project), [project])
  const related = getRelatedProjects(project)
  const sectionIds = useMemo(() => [
    ...sections.map(({ id }) => id),
    ...(related.length > 0 ? ["related-projects"] : []),
    "discuss-project",
  ], [sections, related.length])
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="case-study-enter">
      <header className="case-header">
        <p className="section-eyebrow"><span className="section-eyebrow-dot" aria-hidden="true" />{getProjectIndustry(project.industry)}</p>
        <h1 className="section-title">{project.title}</h1>
        <p className="section-description">{project.description}</p>
        <ProjectLabels project={project} />
        <ProjectActions project={project} />
      </header>

      <div className="case-layout">
        <nav className="case-contents" aria-label="Case study sections">
          <p>On this page</p>
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>{title}</a></li>
            ))}
            {related.length > 0 && <li><a href="#related-projects" aria-current={activeSection === "related-projects" ? "location" : undefined}>Related projects</a></li>}
            <li><a href="#discuss-project" aria-current={activeSection === "discuss-project" ? "location" : undefined}>Discuss a project</a></li>
          </ul>
        </nav>

        <div className="case-content">
          {sections.map(({ id, title, content }) => (
            <section className="case-panel" key={id} id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
              <h2 id={`${id}-heading`}>{title}</h2>
              {content}
            </section>
          ))}
          {related.length > 0 && (
            <section id="related-projects" className="case-panel" aria-labelledby="related-projects-heading">
              <h2 id="related-projects-heading">Related projects</h2>
              <ul className="case-related">
                {related.map((candidate) => (
                  <li key={candidate.slug}>
                    <Link to={projectPath(candidate.slug)}>
                      <span>{getProjectIndustry(candidate.industry)}</span>
                      <strong>{candidate.title}</strong>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section id="discuss-project" className="case-panel case-contact" aria-labelledby="discuss-project-heading">
            <h2 id="discuss-project-heading">Planning a similar system?</h2>
            <p>Tell me what you need and how your team works today.</p>
            <Link to="/#hire-me" className={buttonVariants({ size: "lg" })}>
              {project.demoOnRequest ? "Discuss a project or request a demo" : "Discuss a project"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
          {(previous || next) && (
            <nav aria-label="More project case studies" className="case-pagination">
              {previous && <Link to={projectPath(previous.slug)}><span>Previous project</span><strong>{previous.title}</strong></Link>}
              {next && <Link to={projectPath(next.slug)}><span>Next project</span><strong>{next.title}</strong></Link>}
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}
