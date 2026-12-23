import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  id?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-heading",
        align === "center" && "section-heading--center",
        className
      )}
      data-aos="fade-up"
    >
      <span className="section-eyebrow">
        <span className="section-eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
