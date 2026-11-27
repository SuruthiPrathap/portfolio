import { useEffect, useRef } from 'react'

// Canvas grid of dots that light up and push away from the cursor
// Colours default to the theme tokens --ink-rgb (idle dots) and --accent-rgb (near the cursor)
function DotGrid({ gap = 28, radius = 1.6, reach = 140, color, active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const idleRgb = color || css.getPropertyValue('--ink-rgb').trim()
    const activeRgb = active || css.getPropertyValue('--accent-rgb').trim()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let dots = []
    let w = 0
    let h = 0
    let frame = 0
    const mouse = { x: -9999, y: -9999 }

    const build = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          dots.push({ ox: x, oy: y, x, y })
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const dx = d.ox - mouse.x
        const dy = d.oy - mouse.y
        const dist = Math.hypot(dx, dy)
        const t = Math.max(0, 1 - dist / reach) // 1 near cursor, 0 far

        // ease each dot toward its pushed-away target
        const push = t * 18
        const tx = d.ox + (dist ? (dx / dist) * push : 0)
        const ty = d.oy + (dist ? (dy / dist) * push : 0)
        d.x += (tx - d.x) * 0.15
        d.y += (ty - d.y) * 0.15

        ctx.beginPath()
        ctx.fillStyle = t > 0 ? `rgba(${activeRgb},${0.35 + t * 0.65})` : `rgba(${idleRgb},0.16)`
        ctx.arc(d.x, d.y, radius + t * 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) frame = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    build()
    draw()

    const ro = new ResizeObserver(build)
    ro.observe(canvas)
    const host = canvas.parentElement
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    // pause when the hero is off screen
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !reduce) frame = requestAnimationFrame(draw)
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [gap, radius, reach, color, active])

  return <canvas ref={canvasRef} className="dot-grid" aria-hidden="true" />
}

export default DotGrid
