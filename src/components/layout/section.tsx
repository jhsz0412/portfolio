import * as React from "react"
import { cn } from "@/lib/utils"

type SectionProps = React.ComponentProps<"section"> & {
  containerClassName?: string
}

export function Section({
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("section", className)} {...props}>
      <div className={cn("section-inner", containerClassName)}>{children}</div>
    </section>
  )
}
