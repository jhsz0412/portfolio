import { useEffect, useRef } from "react"

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    if (!finePointer.matches) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY
    let frame = 0
    let visible = false

    const render = () => {
      const dx = targetX - currentX
      const dy = targetY - currentY

      currentX += dx * 0.18
      currentY += dy * 0.18

      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`

      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        frame = 0
        return
      }

      frame = window.requestAnimationFrame(render)
    }

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(render)
    }

    const show = () => {
      if (visible) return
      visible = true
      glow.classList.add("is-visible")
    }

    const hide = () => {
      visible = false
      glow.classList.remove("is-visible")
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      targetX = event.clientX
      targetY = event.clientY
      show()
      start()
    }

    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`

    window.addEventListener("pointermove", handleMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", hide)
    window.addEventListener("blur", hide)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", handleMove)
      document.documentElement.removeEventListener("pointerleave", hide)
      window.removeEventListener("blur", hide)
    }
  }, [])

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
