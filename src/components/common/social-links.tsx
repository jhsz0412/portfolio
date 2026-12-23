import type { ComponentType } from "react"
import { contactLinks } from "@/data/contact"
import { cn } from "@/lib/utils"

type SocialLinksProps = {
  className?: string
  showLabels?: boolean
}

export function SocialLinks({
  className,
  showLabels = true,
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {contactLinks.map(({ label, href, icon }) => {
        const Icon = icon as ComponentType<{ className?: string }>

        return (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand-soft hover:text-foreground",
              !showLabels && "size-9 justify-center p-0"
            )}
          >
            <Icon className="size-4" />
            {showLabels ? <span>{label}</span> : <span className="sr-only">{label}</span>}
          </a>
        )
      })}
    </div>
  )
}
