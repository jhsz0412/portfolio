import { profile } from "@/data/profile"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
