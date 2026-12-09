import { useEffect, useRef } from 'react'

interface MatrixRainProps {
  paused: boolean
}

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789<>/:=+-'

interface GlyphNode {
  ox: number
  oy: number
  energy: number
  char: string
}

interface RainStream {
  x: number
  headY: number
  speed: number
  stepY: number
  depth: number
  nodes: GlyphNode[]
}

interface Shockwave {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

export function MatrixRain({ paused }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fontSize = 14
    const stepY = 15
    const pointer = { x: -9999, y: -9999, active: false }
    const shockwaves: Shockwave[] = []

    let width = 0
    let height = 0
    let streams: RainStream[] = []
    let rafId = 0
    let lastTime = 0
    let lastScrollY = window.scrollY
    let scrollBoost = 0

    const createStreams = () => {
      const isMobile = width < 640
      const colSpacing = isMobile ? 18 : 15
      const count = Math.ceil(width / colSpacing) + 1
      const layersPerCol = isMobile ? 1 : 2
      const built: RainStream[] = []

      for (let idx = 0; idx < count; idx++) {
        for (let layer = 0; layer < layersPerCol; layer++) {
          const isForeground = layer === 0
          const trailLen = isForeground
            ? 16 + Math.floor(Math.random() * 11)
            : 12 + Math.floor(Math.random() * 9)
          const nodes: GlyphNode[] = Array.from({ length: trailLen }, () => ({
            ox: 0,
            oy: 0,
            energy: 0,
            char: randomGlyph(),
          }))
          const span = height + trailLen * stepY
          const phaseOffset = layer * (span * 0.5)
          built.push({
            x: idx * colSpacing + colSpacing * 0.5,
            headY: ((Math.random() * span + phaseOffset) % span) - trailLen * stepY * 0.25,
            speed: isForeground ? 125 + Math.random() * 105 : 85 + Math.random() * 65,
            stepY,
            depth: isForeground ? 1 : 0.62,
            nodes,
          })
        }
      }

      streams = built
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createStreams()
    }

    const render = (dt: number, animate: boolean) => {
      ctx.fillStyle = '#050906'
      ctx.fillRect(0, 0, width, height)
      ctx.font = `500 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // Exponential easing inspired by jonsaxton.com particle spring-back
      const ease = 1 - Math.exp(-11 * dt)
      const energyDecay = Math.exp(-3.8 * dt)
      const repelRadius = width < 640 ? 125 : 175
      const repelRadiusSq = repelRadius * repelRadius
      const maxPush = width < 640 ? 48 : 68

      // Update expanding click shockwaves
      if (animate) {
        for (let w = shockwaves.length - 1; w >= 0; w--) {
          const wave = shockwaves[w]
          wave.radius += 520 * dt
          wave.alpha = Math.max(0, 1 - wave.radius / wave.maxRadius)
          if (wave.radius >= wave.maxRadius) {
            shockwaves.splice(w, 1)
          }
        }
        scrollBoost *= Math.exp(-7 * dt)
      }

      for (let s = 0; s < streams.length; s++) {
        const stream = streams[s]
        const trailLen = stream.nodes.length

        if (animate) {
          stream.headY += (stream.speed + scrollBoost * stream.depth) * dt
          const wrapBottom = height + trailLen * stream.stepY + 20
          if (stream.headY > wrapBottom) {
            stream.headY = -Math.random() * 90
            for (let k = 0; k < trailLen; k++) {
              stream.nodes[k].ox = 0
              stream.nodes[k].oy = 0
              stream.nodes[k].energy = 0
            }
          }
        }

        for (let i = 0; i < trailLen; i++) {
          const node = stream.nodes[i]
          const baseY = stream.headY - i * stream.stepY
          if (baseY < -stepY * 2 || baseY > height + stepY * 2) continue

          let targetOx = 0
          let targetOy = 0
          let hitForce = 0

          // 1. Bounded radial cursor repulsion with linear falloff
          if (animate && pointer.active) {
            const dx = stream.x - pointer.x
            const dy = baseY - pointer.y
            const d2 = dx * dx + dy * dy
            if (d2 > 0.01 && d2 < repelRadiusSq) {
              const d = Math.sqrt(d2)
              const falloff = 1 - d / repelRadius
              const push = falloff * maxPush * stream.depth
              targetOx += (dx / d) * push
              targetOy += (dy / d) * push
              hitForce = Math.max(hitForce, falloff)
            }
          }

          // 2. Click / tap radial shockwave impulse
          if (animate && shockwaves.length > 0) {
            for (let w = 0; w < shockwaves.length; w++) {
              const wave = shockwaves[w]
              const dx = stream.x - wave.x
              const dy = baseY - wave.y
              const dist = Math.hypot(dx, dy)
              const band = Math.abs(dist - wave.radius)
              if (dist > 0.01 && band < 54) {
                const ringForce = (1 - band / 54) * wave.alpha
                targetOx += (dx / dist) * ringForce * 60 * stream.depth
                targetOy += (dy / dist) * ringForce * 60 * stream.depth
                hitForce = Math.max(hitForce, ringForce)
              }
            }
          }

          if (animate) {
            node.ox += (targetOx - node.ox) * ease
            node.oy += (targetOy - node.oy) * ease
            node.energy = Math.max(node.energy * energyDecay, hitForce)

            // Brisker Matrix character mutation for a heavier downpour feel
            const mutateChance = (0.028 + node.energy * 0.2) * (dt * 30)
            if (Math.random() < mutateChance) {
              node.char = randomGlyph()
            }
          }

          const drawX = stream.x + node.ox
          const drawY = baseY + node.oy
          const trailRatio = 1 - i / trailLen

          if (i === 0) {
            const alpha = Math.min(0.98, (0.78 + node.energy * 0.2) * stream.depth + 0.12)
            ctx.fillStyle = `rgba(212, 255, 228, ${alpha.toFixed(3)})`
          } else if (node.energy > 0.16) {
            const alpha = Math.min(0.95, (trailRatio * 0.62 + node.energy * 0.45) * stream.depth + 0.1)
            ctx.fillStyle = `rgba(146, 255, 190, ${alpha.toFixed(3)})`
          } else {
            const alpha = (0.1 + trailRatio * 0.62) * stream.depth
            ctx.fillStyle = `rgba(58, 222, 124, ${alpha.toFixed(3)})`
          }

          ctx.fillText(node.char, drawX, drawY)
        }
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (paused || reducedMotionQuery.matches) return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
      if (shockwaves.length >= 3) shockwaves.shift()
      shockwaves.push({
        x: event.clientX,
        y: event.clientY,
        radius: 14,
        maxRadius: width < 640 ? 220 : 320,
        alpha: 1,
      })
    }

    const handleScroll = () => {
      const nextY = window.scrollY
      const delta = nextY - lastScrollY
      lastScrollY = nextY
      scrollBoost = Math.max(-90, Math.min(160, scrollBoost + delta * 0.85))
    }

    resize()
    render(0.016, false)

    const shouldAnimate = () => !paused && !reducedMotionQuery.matches && !document.hidden

    const loop = (now: number) => {
      if (!shouldAnimate()) {
        rafId = 0
        return
      }
      if (!lastTime) lastTime = now
      const elapsed = now - lastTime
      // Cap simulation around ~45 FPS with dt clamped <= 0.05s for smooth, efficient motion
      if (elapsed >= 22) {
        const dt = Math.min(elapsed / 1000, 0.05)
        lastTime = now
        render(dt, true)
      }
      rafId = window.requestAnimationFrame(loop)
    }

    const startIfReady = () => {
      if (shouldAnimate() && !rafId) {
        lastTime = 0
        rafId = window.requestAnimationFrame(loop)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      } else {
        startIfReady()
      }
    }

    startIfReady()

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [paused])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-matrix-interactive="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  )
}
