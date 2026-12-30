import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ProjectScreenshot } from "@/data/types"
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock"
import { asset } from "@/lib/asset"

export function ProjectGallery({ images }: { images: ProjectScreenshot[] }) {
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const categories = [...new Set(images.map((image) => image.category))]
  const groups = categories.map((category) => ({
    category,
    images: images.filter((image) => image.category === category),
  }))
  const orderedImages = groups.flatMap((group) => group.images)
  const current = active === null ? undefined : orderedImages[active]
  useBodyScrollLock(active !== null)

  function openImage(image: ProjectScreenshot) {
    setActive(orderedImages.indexOf(image))
    dialogRef.current?.showModal()
  }

  function move(offset: number) {
    setActive((index) => index === null ? index : (index + offset + images.length) % images.length)
  }

  return (
    <>
      {groups.map(({ category, images: groupImages }) => (
        <div className="case-gallery-group" key={category}>
          <h3>{category}</h3>
          <div className="case-gallery-grid">
            {groupImages.map((image) => (
              <figure key={image.src}>
                <button type="button" className="case-gallery-preview" onClick={() => openImage(image)} aria-label={`View ${image.title} fullscreen`}>
                  <img src={asset(image.src)} alt="" loading="lazy" decoding="async" />
                  <Maximize2 className="size-4" aria-hidden="true" />
                </button>
                <figcaption>
                  <strong>{image.title}</strong>
                  <span>{image.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}

      <dialog
        className="case-gallery-dialog"
        ref={dialogRef}
        aria-label="Project screenshot viewer"
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
          event.preventDefault()
          move(event.key === "ArrowLeft" ? -1 : 1)
        }}
      >
        <div className="case-gallery-toolbar">
          <p aria-live="polite">{current?.title} {active !== null && `(${active + 1} of ${images.length})`}</p>
          <Button variant="outline" size="icon-lg" aria-label="Close screenshot viewer" onClick={() => dialogRef.current?.close()}>
            <X aria-hidden="true" />
          </Button>
        </div>
        {current && <img className="case-gallery-full-image" src={asset(current.src)} alt={current.title} />}
        <div className="case-gallery-controls">
          {images.length > 1 && (
            <Button variant="outline" size="icon-lg" aria-label="Previous screenshot" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
          )}
          <p>{current?.caption}</p>
          {images.length > 1 && (
            <Button variant="outline" size="icon-lg" aria-label="Next screenshot" onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          )}
        </div>
      </dialog>
    </>
  )
}
