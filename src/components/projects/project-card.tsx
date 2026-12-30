import { TechBadge } from "@/components/common/tech-badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui"
import { getProjectIndustry } from "@/data/projects"
import type { Project } from "@/data/types"
import { asset } from "@/lib/asset"
import { ProjectActions } from "./project-actions"
import { ProjectLabels } from "./project-labels"

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasImages = project.images.length > 0
  const hasCarousel = project.images.length > 1

  return (
    <article className="project-card" data-aos="fade-up" data-aos-delay={(index % 2) * 80}>
      {hasImages && (
        <div className="project-media">
          <Carousel className="project-carousel" opts={hasCarousel ? { loop: true } : undefined}>
            <CarouselContent className="ml-0">
              {project.images.map((image, imageIndex) => (
                <CarouselItem key={image.src} className="pl-0">
                  <img
                    src={asset(image.src)}
                    alt={image.title}
                    loading={index === 0 && imageIndex === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="project-image"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            {hasCarousel && (
              <>
                <CarouselPrevious className="project-carousel-button left-3" />
                <CarouselNext className="project-carousel-button right-3" />
              </>
            )}
          </Carousel>
          {project.category && <span className="project-category">{project.category}</span>}
        </div>
      )}

      <div className="project-body">
        <div className="project-meta">
          <span>{getProjectIndustry(project.industry)}</span>
          {project.type && <span>{project.type}</span>}
          {!hasImages && project.category && <span>{project.category}</span>}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ProjectLabels project={project} />
        {!!project.tech.length && (
          <div className="project-tech">
            {project.tech.map((tech) => <TechBadge key={tech} name={tech} />)}
          </div>
        )}
        <ProjectActions project={project} explore />
      </div>
    </article>
  )
}
