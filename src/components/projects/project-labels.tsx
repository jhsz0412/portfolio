import { Badge } from "@/components/ui"
import { getProjectAvailability } from "@/data/projects"
import type { Project } from "@/data/types"

export function ProjectLabels({ project }: { project: Project }) {
  const { status, visibility } = getProjectAvailability(project)
  if (!status && !visibility && !project.featured) return null

  return (
    <div className="flex flex-wrap gap-2">
      {project.featured && <Badge variant="secondary">Featured</Badge>}
      {visibility && <Badge variant="outline">{visibility}</Badge>}
      {status && <Badge variant="outline">{status}</Badge>}
    </div>
  )
}
