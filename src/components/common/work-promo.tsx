import { useEffect, useState } from "react"
import { Phone, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"

const dismissalKey = "portfolio-work-promo-dismissed"
const phoneNumber = "09167104980"

export function WorkPromo() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dismissalKey)) return
    } catch {
      // The card can still appear when storage is unavailable.
    }

    const timer = window.setTimeout(() => setVisible(true), 900)
    return () => window.clearTimeout(timer)
  }, [])

  function dismiss() {
    setVisible(false)
    try {
      sessionStorage.setItem(dismissalKey, "1")
    } catch {
      // The card stays closed for this page visit.
    }
  }

  if (!visible) return null

  return (
    <aside className="work-promo" aria-labelledby="work-promo-title">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
          Open for new work
        </p>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          className="-me-1 text-muted-foreground"
          aria-label="Dismiss work promotion"
          onClick={dismiss}
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <h2 id="work-promo-title" className="mt-1 text-lg font-semibold tracking-tight">
        Need a website?
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Work directly with one developer to launch your website, web app, or business system and keep it running.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <a
          href="tel:+639167104980"
          className={buttonVariants({ size: "lg" })}
          aria-label={`Call now at ${phoneNumber}`}
        >
          <Phone className="size-4" aria-hidden="true" />
          Call now
        </a>
        <span className="text-sm font-medium tabular-nums">{phoneNumber}</span>
      </div>
    </aside>
  )
}
