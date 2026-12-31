import { useEffect, useRef } from "react"
import { ArrowUpRight, ChevronRight, Mail } from "lucide-react"
import { navItems } from "@/data/navigation"
import { profile } from "@/data/profile"
import { SocialLinks } from "@/components/common/social-links"
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock"
import { cn } from "@/lib/utils"

type MobileNavProps = {
  open: boolean
  activeId?: string
  onClose: () => void
  homePath?: string
}

export function MobileNav({ open, activeId, onClose, homePath = "" }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    const trigger = document.getElementById("mobile-menu-trigger")
    const focusables = [
      ...(panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled])'
            )
          )
        : []),
      ...(trigger ? [trigger] : []),
    ]

    focusables[0]?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
        return
      }

      if (event.key !== "Tab" || focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div
        className="mobile-nav-backdrop lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobile-navigation"
        ref={panelRef}
        className="mobile-nav-panel lg:hidden"
      >
        <nav aria-label="Mobile navigation">
          <div className="mobile-nav-list">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`${homePath}#${item.id}`}
                onClick={onClose}
                className={cn(
                  "mobile-nav-link",
                  item.cta && "mobile-nav-link--cta"
                )}
                data-active={activeId === item.id}
                aria-current={activeId === item.id ? "true" : undefined}
              >
                <span>{item.label}</span>
                {item.cta ? (
                  <ArrowUpRight className="size-4" />
                ) : (
                  <ChevronRight className="size-4" />
                )}
              </a>
            ))}
          </div>
        </nav>

        <div className="mobile-nav-footer">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="size-4" />
            {profile.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </>
  )
}
