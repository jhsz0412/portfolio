import { Badge } from "@/components/ui"
import { iconHelper, invertOnDark } from "@/data/icon-helper"
import { cn } from "@/lib/utils"

type TechBadgeProps = {
  name: string
  variant?: "secondary" | "outline"
  className?: string
}

export function TechBadge({
  name,
  variant = "secondary",
  className,
}: TechBadgeProps) {
  const icon = iconHelper[name]

  return (
    <Badge
      variant={variant}
      className={cn("h-7 gap-2 px-3 text-xs", className)}
    >
      {icon && (
        <img
          src={icon}
          alt=""
          loading="lazy"
          decoding="async"
          className={cn(
            "size-4 object-contain",
            invertOnDark.has(name) && "dark:invert"
          )}
          onError={(event) => {
            event.currentTarget.style.display = "none"
          }}
        />
      )}
      {name}
    </Badge>
  )
}
