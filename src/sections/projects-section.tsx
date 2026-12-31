import { useState } from "react"
import { ExternalLink } from "lucide-react"
import { Section } from "@/components/layout/section"
import { SectionHeading } from "@/components/layout/section-heading"
import { ProjectCard } from "@/components/projects/project-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { projectIndustries, projects } from "@/data/projects"
import { cn } from "@/lib/utils"
import "@/styles/components/project-showcase.css"

export function ProjectsSection() {
  const [industry, setIndustry] = useState<string | null>(null)
  const visibleProjects = industry ? projects.filter((project) => project.industry === industry) : projects
  const industries = projectIndustries.filter(({ id }) => projects.some((project) => project.industry === id))

  return (
    <Section
      id="projects"
      className="section--alt"
      aria-labelledby="projects-heading"
    >
      <div className="projects-header">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Selected work and business systems."
          description="A closer look at platforms I've designed and built for operations, recruitment, HR, retail, and public service."
        />
        <a
          href="#hire-me"
          data-aos="fade-up"
          data-aos-delay="80"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-10 shrink-0 gap-2 px-4 text-sm"
          )}
        >
          Start a project
          <ExternalLink className="size-4" />
        </a>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects by industry">
        <Button variant={industry === null ? "default" : "outline"} aria-pressed={industry === null} onClick={() => setIndustry(null)}>
          All Projects
        </Button>
        {industries.map(({ id, label }) => (
          <Button key={id} variant={industry === id ? "default" : "outline"} aria-pressed={industry === id} onClick={() => setIndustry(id)}>
            {label}
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status">{visibleProjects.length} projects shown</p>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
