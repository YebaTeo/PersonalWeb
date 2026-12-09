import { useRef, useState, type ChangeEvent } from 'react'
import { Expand, ImagePlus, RotateCcw, TriangleAlert } from 'lucide-react'

interface PhotoFrameProps {
  slotId: string
  src?: string
  fit?: 'cover' | 'contain'
  localPreviewUrl?: string
  onLocalPreviewChange: (slotId: string, file: File | null) => void
  slotLabel: string
  shotPrompt: string
  suggestedFilename: string
  caption?: string
  alt: string
  width: number
  height: number
  aspectClass: string
  isHero?: boolean
  onExpand?: (imageUrl: string, alt: string, caption?: string) => void
}

export function PhotoFrame({
  slotId,
  src,
  fit = 'cover',
  localPreviewUrl,
  onLocalPreviewChange,
  slotLabel,
  shotPrompt,
  suggestedFilename,
  caption,
  alt,
  width,
  height,
  aspectClass,
  isHero = false,
  onExpand,
}: PhotoFrameProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const activeUrl = localPreviewUrl ?? src
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null)
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)

  const isError = Boolean(activeUrl && failedUrl === activeUrl)
  const isLoaded = Boolean(activeUrl && loadedUrl === activeUrl)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setFileError('Please choose an image file (JPG, PNG, or WebP).')
      return
    }
    setFileError(null)
    setFailedUrl(null)
    onLocalPreviewChange(slotId, file)
  }

  return (
    <figure className="min-w-0">
      <div
        className={`relative w-full overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--bg-subtle)] ${
          activeUrl && !isError ? aspectClass : `${aspectClass} min-h-[276px]`
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
        />

        {activeUrl && !isError ? (
          <>
            {!isLoaded ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-[var(--bg-subtle)] text-xs font-medium text-[var(--ink-muted)]"
              >
                Loading image...
              </div>
            ) : null}

            <img
              src={activeUrl}
              alt={alt}
              width={width}
              height={height}
              loading={isHero ? undefined : 'lazy'}
              fetchPriority={isHero ? 'high' : undefined}
              onLoad={() => setLoadedUrl(activeUrl)}
              onError={() => setFailedUrl(activeUrl)}
              className={`h-full w-full transition-opacity duration-200 ${
                fit === 'contain' ? 'object-contain p-2' : 'object-cover'
              } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />

            {/* Controls bar over loaded image with solid high-contrast surface (R-25) */}
            <div className="absolute bottom-3 right-3 flex flex-wrap items-center justify-end gap-2">
              {onExpand && isLoaded ? (
                <button
                  type="button"
                  onClick={() => onExpand(activeUrl, alt, caption)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full view</span>
                </button>
              ) : null}

              {localPreviewUrl ? (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label={`Swap local photo for ${slotLabel}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Swap photo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onLocalPreviewChange(slotId, null)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                    aria-label={`Reset preview for ${slotLabel}`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </>
              ) : null}
            </div>
          </>
        ) : (
          /* Honest Empty / Error Architectural Photo Placeholder (R-23, R-27, R-38) */
          <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7">
            {/* Subtle corner registration marks (editorial print framing cue) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[var(--border-ui)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[var(--border-ui)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[var(--border-ui)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[var(--border-ui)]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="tabular-nums font-semibold text-[var(--accent)]">{slotLabel}</span>
              <span className="tabular-nums text-[var(--ink-muted)]">
                {width} x {height}
              </span>
            </div>

            <div className="my-auto py-4">
              {isError ? (
                <div role="alert" className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                    <TriangleAlert className="h-4 w-4" aria-hidden="true" />
                    <span>Image file could not be loaded</span>
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Check that <code className="font-semibold">{suggestedFilename}</code> exists,
                    or test a local image below.
                  </p>
                </div>
              ) : (
                <div className="max-w-sm space-y-2">
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {shotPrompt}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                    <code className="inline-block whitespace-nowrap rounded-[2px] bg-[var(--surface)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--ink)]">
                      {suggestedFilename}
                    </code>
                  </p>
                </div>
              )}

              {fileError ? (
                <p role="alert" className="mt-2 text-xs font-medium text-[var(--accent)]">
                  {fileError}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label={`Preview local photo for ${slotLabel}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-ui)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg)]"
              >
                <ImagePlus className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Preview photo</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {caption ? (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 text-xs leading-relaxed text-[var(--ink-muted)]">
          <span>{caption}</span>
          {localPreviewUrl ? (
            <span className="shrink-0 font-semibold text-[var(--accent)]">Local preview</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
