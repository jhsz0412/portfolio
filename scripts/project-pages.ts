import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { Plugin, ResolvedConfig } from "vite"
import { projects } from "../src/data/projects.ts"
import { projectMetadata } from "../src/lib/project-metadata.ts"

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
}

export function projectPages(): Plugin {
  let config: ResolvedConfig

  return {
    name: "portfolio-project-pages",
    apply: "build",
    configResolved(resolved) {
      config = resolved
    },
    async writeBundle({ dir }) {
      if (!dir) return
      const template = await readFile(join(dir, "index.html"), "utf8")
      const configuredOrigin = config.env.VITE_SITE_URL
      const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      const pagesOwner = process.env.GITHUB_REPOSITORY_OWNER
      const origin = configuredOrigin || (vercelHost
        ? `https://${vercelHost}`
        : pagesOwner && config.base !== "/" ? `https://${pagesOwner}.github.io` : undefined)
      const shell = template
        .replace(/\s*<title>[\s\S]*?<\/title>/i, "")
        .replace(/\s*<meta\s+(?:name="description"|property="og:[^"]+")[^>]*>/gi, "")

      for (const project of projects) {
        const metadata = projectMetadata(project, config.base, origin)
        const fields = [
          ["name", "description", metadata.description],
          ["property", "og:type", "website"],
          ["property", "og:title", metadata.title],
          ["property", "og:description", metadata.description],
          ["property", "og:url", metadata.url],
          ["property", "og:image", metadata.image],
          ["property", "og:image:alt", metadata.imageAlt],
          ["name", "twitter:card", metadata.image ? "summary_large_image" : "summary"],
        ]
        const tags = [
          `<title>${escapeHtml(metadata.title)}</title>`,
          ...fields.flatMap(([kind, name, value]) => value
            ? [`<meta ${kind}="${name}" content="${escapeHtml(value)}" />`] : []),
          ...(metadata.url ? [`<link rel="canonical" href="${escapeHtml(metadata.url)}" />`] : []),
        ]
        const pageDir = join(dir, "projects", project.slug)
        await mkdir(pageDir, { recursive: true })
        await writeFile(join(pageDir, "index.html"), shell.replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`))
      }

      const notFound = '<title>Page not found | James Harold Saez</title><meta name="robots" content="noindex" />'
      await writeFile(join(dir, "404.html"), shell.replace("</head>", () => `${notFound}\n  </head>`))
    },
  }
}
