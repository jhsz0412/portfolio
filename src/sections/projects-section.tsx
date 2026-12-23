import { CodeXml, ExternalLink } from "lucide-react"
import { Section } from "@/components/layout/section"
import { SectionHeading } from "@/components/layout/section-heading"
import { TechBadge } from "@/components/common/tech-badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui"
import { buttonVariants } from "@/components/ui/button"
import { projects } from "@/data/projects"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

export function ProjectsSection() {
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

      <div className="projects-grid">
        {projects.map((project, index) => {
          const hasLinks = Boolean(project.links?.live || project.links?.repo)

          return (
            <article
              key={project.title}
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 80}
            >
              <div className="project-media">
                <Carousel
                  className="project-carousel"
                  opts={
                    project.images.length > 1 ? { loop: true } : undefined
                  }
                >
                  <CarouselContent className="ml-0">
                    {project.images.map((src, imageIndex) => (
                      <CarouselItem key={src} className="pl-0">
                        <img
                          src={asset(src)}
                          alt={`${project.title} screenshot ${imageIndex + 1}`}
                          loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="project-image"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>

                  {project.images.length > 1 && (
                    <>
                      <CarouselPrevious className="project-carousel-button left-3" />
                      <CarouselNext className="project-carousel-button right-3" />
                    </>
                  )}
                </Carousel>

                {project.category && (
                  <span className="project-category">{project.category}</span>
                )}
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span>{project.category ?? "Project"}</span>
                  <span>{project.tech.length} technologies</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>

                {hasLinks && (
                  <div className="project-links">
                    {project.links?.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "h-8 gap-2 px-3"
                        )}
                      >
                        Live demo
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    {project.links?.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "h-8 gap-2 px-3"
                        )}
                      >
                        Source
                        <CodeXml className="size-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
