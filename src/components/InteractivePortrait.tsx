import { useEffect, useRef, useState } from 'react'
export type GazeDirection =
  | 'center'
  | 'up'
  | 'upRight'
  | 'right'
  | 'downRight'
  | 'down'
  | 'downLeft'
  | 'left'
  | 'upLeft'

export interface PortraitGazeAssets {
  center: string
  up: string
  upRight: string
  right: string
  downRight: string
  down: string
  downLeft: string
  left: string
  upLeft: string
}

interface InteractivePortraitProps {
  assets: PortraitGazeAssets
  fullName: string
  location: string
  onExpand: (imageUrl: string, alt: string, caption?: string) => void
}

const DIRECTIONS: GazeDirection[] = [
  'center',
  'up',
  'upRight',
  'right',
  'downRight',
  'down',
  'downLeft',
  'left',
  'upLeft',
]

// const DIRECTION_STATUS: Record<GazeDirection, string> = {
//   center: 'Looking ahead',
//   up: 'Looking up',
//   upRight: 'Looking up-right',
//   right: 'Looking right',
//   downRight: 'Looking down-right',
//   down: 'Looking down',
//   downLeft: 'Looking down-left',
//   left: 'Looking left',
//   upLeft: 'Looking up-left',
// }

function resolveGazeFromOffset(dx: number, dy: number, deadzone: number): GazeDirection {
  const distance = Math.hypot(dx, dy)
  if (distance <= deadzone) return 'center'

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI
  const sector = Math.round(angleDeg / 45)

  switch (sector) {
    case 0:
      return 'right'
    case 1:
      return 'downRight'
    case 2:
      return 'down'
    case 3:
      return 'downLeft'
    case 4:
    case -4:
      return 'left'
    case -3:
      return 'upLeft'
    case -2:
      return 'up'
    case -1:
      return 'upRight'
    default:
      return 'center'
  }
}

export function InteractivePortrait({
  assets,
  fullName,
}: InteractivePortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)
  const gazeRef = useRef<GazeDirection>('center')
  const [gaze, setGaze] = useState<GazeDirection>('center')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      const reduced = media.matches
      setReducedMotion(reduced)
      if (reduced) {
        gazeRef.current = 'center'
        setGaze('center')
      }
    }
    syncMotion()
    media.addEventListener('change', syncMotion)
    return () => media.removeEventListener('change', syncMotion)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    let targetRotX = 0
    let targetRotY = 0
    let currentRotX = 0
    let currentRotY = 0
    let targetGlareX = 50
    let targetGlareY = 30
    let rafId = 0

    const animateTilt = () => {
      currentRotX += (targetRotX - currentRotX) * 0.14
      currentRotY += (targetRotY - currentRotY) * 0.14

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(920px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg)`
      }
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${targetGlareX.toFixed(1)}% ${targetGlareY.toFixed(1)}%, rgba(255,255,255,0.16), transparent 60%)`
      }

      const settled =
        Math.abs(targetRotX - currentRotX) < 0.02 && Math.abs(targetRotY - currentRotY) < 0.02

      if (!settled) {
        rafId = window.requestAnimationFrame(animateTilt)
      } else {
        rafId = 0
      }
    }

    const scheduleTilt = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animateTilt)
      }
    }

    const updateFromPoint = (clientX: number, clientY: number) => {
      const el = frameRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = clientX - centerX
      const dy = clientY - centerY
      const deadzone = Math.min(rect.width, rect.height) * 0.2

      const nextGaze = resolveGazeFromOffset(dx, dy, deadzone)
      if (nextGaze !== gazeRef.current) {
        gazeRef.current = nextGaze
        setGaze(nextGaze)
      }

      // Subtle, restrained 3D frame tilt clamped to +/- 4.5 deg
      const normX = Math.max(-1, Math.min(1, dx / Math.max(window.innerWidth * 0.45, 240)))
      const normY = Math.max(-1, Math.min(1, dy / Math.max(window.innerHeight * 0.45, 240)))
      targetRotY = normX * 4.5
      targetRotX = -normY * 4.5
      targetGlareX = 50 + normX * 32
      targetGlareY = 45 + normY * 32
      scheduleTilt()
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      updateFromPoint(event.clientX, event.clientY)
    }

    const handleMouseLeave = () => {
      gazeRef.current = 'center'
      setGaze('center')
      targetRotX = 0
      targetRotY = 0
      targetGlareX = 50
      targetGlareY = 30
      scheduleTilt()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  const handleTouchInteract = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'touch') return
    const el = frameRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const deadzone = Math.min(rect.width, rect.height) * 0.18
    const nextGaze = resolveGazeFromOffset(dx, dy, deadzone)

    gazeRef.current = nextGaze
    setGaze(nextGaze)
  }

  return (
    <figure className="min-w-0">
      <div
        ref={frameRef}
        onPointerDown={handleTouchInteract}
        onPointerMove={handleTouchInteract}
        data-gaze={gaze}
        className="relative w-full"
      >
        <div
          ref={tiltRef}
          className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-[var(--border-ui)] bg-[var(--bg-subtle)] will-change-transform"
        >
          {imageError ? (
            <div
              role="alert"
              className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[var(--ink-secondary)]"
            >
              Portrait images could not be loaded. Check files in public/assets/portrait/.
            </div>
          ) : (
            DIRECTIONS.map((dir) => {
              const isActive = gaze === dir
              const isBase = dir === 'center'
              return (
                <img
                  key={dir}
                  src={assets[dir]}
                  alt={isBase ? `Portrait of ${fullName}` : ''}
                  aria-hidden={isBase ? undefined : true}
                  width={960}
                  height={960}
                  fetchPriority={isBase ? 'high' : undefined}
                  decoding="async"
                  onError={isBase ? () => setImageError(true) : undefined}
                  className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-120 ease-out ${
                    isBase ? 'z-0 opacity-100' : isActive ? 'z-10 opacity-100' : 'z-10 opacity-0'
                  }`}
                />
              )
            })
          )}

          {/* Subtle specular angle reflection synced with cursor */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          />

        </div>
      </div>
    </figure>
  )
}
