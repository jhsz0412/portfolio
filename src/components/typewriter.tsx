import { useEffect, useState } from "react"

type TypewriterProps = {
  text: string
  speed?: number
  className?: string
}

export function Typewriter({ text, speed = 100, className }: TypewriterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= text.length) return
    const id = setTimeout(() => setCount((c) => c + 1), speed)
    return () => clearTimeout(id)
  }, [count, text, speed])

  return (
    <span className={`relative inline-block ${className ?? ""}`} aria-label={text}>
      <span className="invisible" aria-hidden="true">
        {text}{"\u00a0|"}
      </span>
      <span className="absolute inset-x-0 top-0" aria-hidden="true">
        {text.slice(0, count)}
        {"\u00a0"}
        <span className="typewriter-cursor">|</span>
      </span>
    </span>
  )
}
