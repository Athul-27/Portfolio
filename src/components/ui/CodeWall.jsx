import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { codeWallSnippets } from '../../data/codeWallSnippets'

const COL_W = 14
const LINE_H = 16
const FONT = "12px 'JetBrains Mono', ui-monospace, monospace"
const TAIL_ROWS = 44
const FRAME_MS = 33

const FALLBACK_ACCENT = [255, 75, 75]
const FALLBACK_HIGHLIGHT = [255, 204, 42]

function parseRgbTriple(raw, fallback) {
  const parts = String(raw || '')
    .trim()
    .split(/\s+/)
    .map(Number)
  if (parts.length >= 3 && parts.slice(0, 3).every((n) => Number.isFinite(n) && n >= 0 && n <= 255)) {
    return parts.slice(0, 3)
  }
  return fallback
}

function makeStream() {
  const snippet = codeWallSnippets[Math.floor(Math.random() * codeWallSnippets.length)]
  return snippet.replace(/\n/g, ' ').replace(/[ \t]{2,}/g, ' ')
}

export default function CodeWall({ className = '' }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const colors = { accent: FALLBACK_ACCENT, highlight: FALLBACK_HIGHLIGHT }

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement)
      colors.accent = parseRgbTriple(styles.getPropertyValue('--hex-accent'), FALLBACK_ACCENT)
      colors.highlight = parseRgbTriple(styles.getPropertyValue('--hex-accent-1'), FALLBACK_HIGHLIGHT)
    }
    readColors()

    let width = 0
    let height = 0
    let columns = []
    let rafId = 0
    let lastFrame = 0

    const rand = (min, max) => min + Math.random() * (max - min)

    const makeColumn = (x, fill) => ({
      x,
      speed: rand(26, 88),
      head: fill ? rand(-height * 0.4, height) : rand(-height, -LINE_H * 2),
      stream: makeStream(),
      seed: Math.floor(Math.random() * 4096),
    })

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.font = FONT
      ctx.textBaseline = 'top'

      const [ar, ag, ab] = colors.accent
      const [hr, hg, hb] = colors.highlight

      for (const col of columns) {
        const { stream, seed } = col
        const len = stream.length
        const headRow = Math.floor(col.head / LINE_H)

        for (let k = 0; k < TAIL_ROWS; k++) {
          const y = col.head - k * LINE_H
          if (y < -LINE_H || y > height) continue

          const row = headRow - k
          const ch = stream[(((row + seed) % len) + len) % len]
          if (ch === ' ') continue

          if (k === 0) {
            ctx.fillStyle = `rgba(${hr},${hg},${hb},0.95)`
          } else {
            const flicker = 0.72 + 0.28 * ((Math.abs(seed + row * 37) % 13) / 13)
            const alpha = 0.55 * (1 - k / TAIL_ROWS) * flicker
            if (alpha <= 0.02) continue
            ctx.fillStyle = `rgba(${ar},${ag},${ab},${alpha.toFixed(3)})`
          }
          ctx.fillText(ch, col.x, y)
        }
      }
    }

    const step = (dt) => {
      for (const col of columns) {
        col.head += col.speed * dt
        if (col.head - TAIL_ROWS * LINE_H > height) {
          const fresh = makeColumn(col.x, false)
          col.speed = fresh.speed
          col.head = fresh.head
          col.stream = fresh.stream
          col.seed = fresh.seed
        }
      }
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const colW = width < 640 ? COL_W * 2 : COL_W
      const count = Math.max(1, Math.ceil(width / colW))
      columns = Array.from({ length: count }, (_, i) => makeColumn(i * colW + 3, true))

      if (reduce) draw()
    }

    resize()

    const themeObserver = new MutationObserver(() => {
      readColors()
      if (reduce) draw()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const sizeObserver = new ResizeObserver(() => resize())
    sizeObserver.observe(container)

    if (!reduce) {
      const loop = (t) => {
        rafId = requestAnimationFrame(loop)
        if (!lastFrame) lastFrame = t
        const elapsed = t - lastFrame
        if (elapsed < FRAME_MS) return
        lastFrame = t
        step(Math.min(elapsed / 1000, 0.1))
        draw()
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      themeObserver.disconnect()
      sizeObserver.disconnect()
    }
  }, [reduce])

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}