import { useEffect, useState } from "react"
import { Phone, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { asset } from "@/lib/asset"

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

  useEffect(() => {
    if (!visible) return

    const audio = new Audio(asset("/work-promo.wav"))
    let disposed = false
    let retryDeadline: number | undefined

    function stopRetrying() {
      window.clearTimeout(retryDeadline)
      window.removeEventListener("click", playAfterInteraction, true)
      window.removeEventListener("keydown", playAfterInteraction, true)
    }

    function playAfterInteraction(event: Event) {
      if (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ") return
      stopRetrying()
      if (event.target instanceof Element && event.target.closest("[data-dismiss-work-promo]")) return
      void audio.play().catch(() => {})
    }

    void audio.play().catch((error: unknown) => {
      if (disposed || !(error instanceof DOMException) || error.name !== "NotAllowedError") return

      window.addEventListener("click", playAfterInteraction, true)
      window.addEventListener("keydown", playAfterInteraction, true)
      retryDeadline = window.setTimeout(stopRetrying, 2000)
    })

    return () => {
      disposed = true
      stopRetrying()
      audio.pause()
    }
  }, [visible])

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
          data-dismiss-work-promo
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
