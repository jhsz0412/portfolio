import { Clock, Globe, Mail, MapPin, ShieldCheck } from "lucide-react"
import { Section } from "@/components/layout/section"
import { SectionHeading } from "@/components/layout/section-heading"
import { SocialLinks } from "@/components/common/social-links"
import { ContactForm } from "@/components/forms/contact-form"
import { profile } from "@/data/profile"

const workingPoints = [
  {
    icon: Clock,
    text: "Replies within 1–2 business days",
  },
  {
    icon: Globe,
    text: "Remote-friendly, based in Quezon City",
  },
  {
    icon: ShieldCheck,
    text: "Clear scope, milestones, and communication",
  },
]

export function HireMeSection() {
  return (
    <Section
      id="hire-me"
      className="section--alt hire-me"
      aria-labelledby="hire-me-heading"
    >
      <SectionHeading
        id="hire-me-heading"
        eyebrow="Hire me"
        title="Let's build something that moves your business forward."
        description="Tell me what you're working on. Whether it's a new system, an integration, or an existing platform that needs attention, I'll help you find the right next step."
      />

      <div className="hire-grid">
        <div className="hire-copy" data-aos="fade-up" data-aos-delay="100">
          <ul className="hire-points">
            {workingPoints.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon className="size-4 shrink-0" />
                {text}
              </li>
            ))}
          </ul>

          <div className="hire-contact-card">
            <h3>Prefer email?</h3>
            <a href={`mailto:${profile.email}`} className="hire-contact-link">
              <Mail className="size-4" />
              {profile.email}
            </a>
            <p>
              <MapPin className="size-4" />
              {profile.location}
            </p>
            <SocialLinks />
          </div>

          <p className="hire-availability">
            <span className="hire-availability-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        <div className="hire-form-card" data-aos="fade-up">
          <div className="hire-form-header">
            <h3>Start a conversation</h3>
            <p>
              Share a few details about your project and I'll get back to you
              with a clear response.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
