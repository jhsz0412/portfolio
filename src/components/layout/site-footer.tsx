import { Mail, MapPin } from "lucide-react"
import { Brand } from "@/components/layout/brand"
import { SocialLinks } from "@/components/common/social-links"
import { navItems } from "@/data/navigation"
import { profile } from "@/data/profile"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Brand />
          <p className="footer-tagline">
            Full-stack developer building practical business software that
            solves real operational problems.
          </p>
          <SocialLinks />
        </div>

        <div>
          <h2 className="footer-title">Navigate</h2>
          <ul className="footer-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Get in touch</h2>
          <div className="footer-contact">
            <a href={`mailto:${profile.email}`}>
              <Mail className="size-4" />
              {profile.email}
            </a>
            <p>
              <MapPin className="size-4" />
              {profile.location}
            </p>
            <p className="footer-availability">
              <span className="footer-availability-dot" aria-hidden="true" />
              {profile.availability}
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.</p>
        </div>
      </div>
    </footer>
  )
}
