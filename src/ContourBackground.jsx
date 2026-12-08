import { useEffect, useRef, useState } from 'react'

const CELL = 12 // grid size in px: smaller is smoother but costs more
const LEVELS = [-2.1, -1.8, -1.5, -1.2, -0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1]
const SPEED = 0.12 // radians per second
const FRAME_MS = 1000 / 30

// A smooth, slowly shifting height map. The contour lines trace equal heights.
function height(x, y, t) {
  return (
    Math.sin(x * 0.0061 + Math.sin(y * 0.0043 + t) * 1.4) +
    Math.sin(y * 0.0072 - t * 0.8 + Math.sin(x * 0.0037 - t * 0.6) * 1.6) +
    Math.sin((x + y) * 0.0029 + t * 0.5) * 0.6
  )
}

// Marching squares: join the points where each level crosses the edges of a cell.
function draw(ctx, width, tall, t) {
  const cols = Math.ceil(width / CELL) + 1
  const rows = Math.ceil(tall / CELL) + 1
  const field = new Float32Array(cols * rows)
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) field[j * cols + i] = height(i * CELL, j * CELL, t)
  }

  ctx.clearRect(0, 0, width, tall)
  ctx.beginPath()
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = field[j * cols + i] // top left
      const b = field[j * cols + i + 1] // top right
      const c = field[(j + 1) * cols + i + 1] // bottom right
      const d = field[(j + 1) * cols + i] // bottom left
      const min = Math.min(a, b, c, d)
      const max = Math.max(a, b, c, d)
      const x = i * CELL
      const y = j * CELL

      for (const level of LEVELS) {
        if (level < min || level >= max) continue
        const p = []
        if (a > level !== b > level) p.push(x + (CELL * (level - a)) / (b - a), y)
        if (b > level !== c > level) p.push(x + CELL, y + (CELL * (level - b)) / (c - b))
        if (d > level !== c > level) p.push(x + (CELL * (level - d)) / (c - d), y + CELL)
        if (a > level !== d > level) p.push(x, y + (CELL * (level - a)) / (d - a))
        for (let k = 0; k < p.length; k += 4) {
          ctx.moveTo(p[k], p[k + 1])
          ctx.lineTo(p[k + 2], p[k + 3])
        }
      }
    }
  }
  ctx.stroke()
}

export default function ContourBackground() {
  const canvasRef = useRef(null)
  const time = useRef(0)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduced(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let tall = 0
    let frame = 0
    let last = 0
    let visible = true

    const render = () => draw(ctx, width, tall, time.current)

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      tall = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = tall * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.strokeStyle = getComputedStyle(canvas).color
      ctx.lineWidth = 1
      render()
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (!visible || now - last < FRAME_MS) return
      // Cap the step so the pattern does not jump after the tab has been hidden.
      time.current += (Math.min(now - last, 100) / 1000) * SPEED
      last = now
      render()
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    view.observe(canvas)
    if (!reduced) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      view.disconnect()
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className="contours" />
}
