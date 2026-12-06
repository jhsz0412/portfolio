import {
  CircleCheck,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react"
import { Section } from "@/components/layout/section"
import { SectionHeading } from "@/components/layout/section-heading"
import { SocialLinks } from "@/components/common/social-links"
import { TechBadge } from "@/components/common/tech-badge"
import { Badge } from "@/components/ui"
import { buttonVariants } from "@/components/ui/button"
import { education, experiences } from "@/data/experiences"
import { profile } from "@/data/profile"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const focusAreas = [
  "Full-stack web applications",
  "Business systems and automation",
  "API integrations and reporting",
]

export function AboutSection() {
  return (
    <Section
      id="about"
      className="section--alt"
      aria-labelledby="about-heading"
    >
      <SectionHeading
        id="about-heading"
        eyebrow="About me"
        title="A developer focused on practical business outcomes."
        description="I combine full-stack engineering with a consultant's mindset — understanding the workflow first, then building software that makes it better."
      />

      <div className="about-grid">
        <div className="about-intro">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <ul className="about-focus">
            {focusAreas.map((area) => (
              <li key={area}>
                <CircleCheck className="size-4 shrink-0" />
                {area}
              </li>
            ))}
          </ul>

          <div className="about-actions">
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 gap-2 px-4 text-sm"
              )}
            >
              <Download className="size-4" />
              Download resume
            </a>
            <SocialLinks />
          </div>

          <div className="about-education">
            <h3>Education</h3>
            {education.map((item) => (
              <article
                key={`${item.school}-${item.year}`}
                className="about-education-card"
                data-aos="fade-up"
              >
                <span className="about-education-icon" aria-hidden="true">
                  <GraduationCap className="size-5" />
                </span>
                <div className="space-y-1">
                  <h4>{item.school}</h4>
                  <p className="text-sm font-medium text-foreground">
                    {item.degree}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.year}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.remarks}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="about-experience">
          <h3>Professional experience</h3>
          <ol className="timeline">
            {experiences.map((experience, index) => (
              <li
                key={`${experience.company}-${experience.period}`}
                className="timeline-item"
                data-aos="fade-up"
                data-aos-delay={(index % 2) * 80}
              >
                <div className="timeline-rail" aria-hidden="true">
                  <span className="timeline-dot" />
                </div>

                <article className="timeline-card">
                  <div className="timeline-card-header">
                    <div>
                      <h4>{experience.position}</h4>
                      <p className="timeline-company">
                        {experience.company}
                        <span aria-hidden="true"> · </span>
                        {experience.type}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {experience.period}
                    </Badge>
                  </div>

                  <p className="timeline-description">
                    {experience.description}
                  </p>

                  <div className="timeline-meta">
                    <span>
                      {experience.duration}
                      {experience.location && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <MapPin className="size-3.5" />
                          {experience.location}
                        </>
                      )}
                    </span>
                  </div>

                  <div className="timeline-skills">
                    {experience.skills.map((skill) => (
                      <TechBadge key={skill} name={skill} />
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
