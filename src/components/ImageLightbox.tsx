import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export interface LightboxImage {
  url: string
  alt: string
  caption?: string
}

interface ImageLightboxProps {
  image: LightboxImage | null
  onClose: () => void
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!image) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Full view: ${image.alt}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 sm:p-8"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="dialog-elevation flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[10px] border border-[var(--border-ui)] bg-[var(--surface)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3">
          <p className="truncate text-sm font-medium text-[var(--ink)]">
            {image.caption ?? image.alt}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
            aria-label="Close full view"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[var(--bg-subtle)] p-4">
          <img
            src={image.url}
            alt={image.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-[4px] object-contain"
          />
        </div>
      </div>
    </div>
  )
}
