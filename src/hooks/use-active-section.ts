import { useEffect, useState } from "react"
import type { SectionId } from "@/data/types"

export function useActiveSection(ids: SectionId[]) {
  const [activeId, setActiveId] = useState<SectionId>(ids[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const header = document.querySelector<HTMLElement>(".site-header")
      const offset = (header?.offsetHeight ?? 72) + 32
      let current = ids[0]

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offset) {
          current = id
        }
      }

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8

      if (reachedBottom) {
        current = ids[ids.length - 1]
      }

      setActiveId((previous) => (previous === current ? previous : current))
    }

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
    }
  }, [ids])

  return activeId
}
