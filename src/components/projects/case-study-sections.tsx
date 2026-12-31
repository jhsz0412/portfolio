import type { ReactNode } from "react"
import { TechBadge } from "@/components/common/tech-badge"
import { getProjectAvailability, getProjectIndustry } from "@/data/projects"
import type { Project } from "@/data/types"
import { BulletList, DetailList, Flow } from "./case-study-content"
import { ProjectGallery } from "./project-gallery"

type SectionContent = { id: string; title: string; content: ReactNode }

const technologyGroups = [
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["database", "Database and data access"],
  ["infrastructure", "Infrastructure"],
  ["tools", "Development tools"],
] as const

function bulletSection(id: string, title: string, items?: string[]): SectionContent {
  return { id, title, content: !!items?.length && <BulletList items={items} /> }
}

export function getCaseStudySections(project: Project): SectionContent[] {
  const study = project.caseStudy
  const { status, visibility } = getProjectAvailability(project)
  const information = [
    ["Industry", getProjectIndustry(project.industry)],
    ["Project category", project.category],
    ["Project type", project.type],
    ["Development role", project.role],
    ["Timeline", project.timeline],
    ["Status", status],
    ["Availability", visibility],
  ].flatMap(([title, description]) => title && description ? [{ title, description }] : [])
  const techGroups = technologyGroups.flatMap(([id, title]) => {
    const items = study?.technology?.[id]
    return items?.length ? [{ title, items }] : []
  })

  return [
    { id: "overview", title: "Project overview", content: (
      <>
        <p>{study?.overview ?? project.description}</p>
        {!!study?.objectives?.length && <><h3>Objectives</h3><BulletList items={study.objectives} /></>}
        {!!study?.users?.length && <><h3>Who uses it</h3><BulletList items={study.users} /></>}
      </>
    ) },
    { id: "project-information", title: "Project information", content: information.length > 0 && (
      <DetailList items={information} />
    ) },
    bulletSection("challenges", "Business challenges", study?.businessChallenges),
    { id: "solution", title: "System solution", content: study?.solution && <p>{study.solution}</p> },
    { id: "features", title: "Key features", content: !!study?.features?.length && <DetailList items={study.features} /> },
    { id: "modules", title: "System modules", content: !!study?.modules?.length && <DetailList items={study.modules} /> },
    { id: "workflows", title: "Business workflows", content: !!study?.workflows?.length && study.workflows.map(({ title, description, steps }) => (
      <div className="case-workflow" key={title}>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        <Flow steps={steps.map((step) => ({ title: step, description: "" }))} />
      </div>
    )) },
    { id: "architecture", title: "System architecture", content: study?.architecture && (
      <>
        <p>{study.architecture.description}</p>
        {!!study.architecture.layers?.length && <Flow steps={study.architecture.layers} />}
      </>
    ) },
    { id: "technology", title: "Technology stack", content: (techGroups.length > 0 || project.tech.length > 0) && (
      <>
        {!!project.tech.length && <div className="flex flex-wrap gap-2">{project.tech.map((tech) => <TechBadge key={tech} name={tech} />)}</div>}
        {techGroups.map(({ title, items }) => (
          <div className="case-tech-group" key={title}><h3>{title}</h3><DetailList items={items} /></div>
        ))}
      </>
    ) },
    bulletSection("engineering", "Engineering highlights", study?.engineering),
    bulletSection("security", "Security and access control", study?.security),
    { id: "gallery", title: "Project gallery", content: project.images.length > 0 && <ProjectGallery images={project.images} /> },
    { id: "challenges-and-solutions", title: "Challenges and solutions", content: !!study?.challenges?.length && (
      <DetailList items={study.challenges.map(({ challenge, solution }) => ({ title: challenge, description: solution }))} />
    ) },
    bulletSection("contributions", "My contributions", study?.contributions),
    bulletSection("value", "Business value", study?.businessValue),
  ].filter(({ content }) => Boolean(content))
}
