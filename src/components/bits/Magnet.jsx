import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

// Pulls its child toward the cursor when the cursor is nearby
function Magnet({ children, strength = 0.35, padding = 40, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const el = ref.current
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })

        const onMove = (e) => {
          const r = el.getBoundingClientRect()
          const cx = r.left + r.width / 2
          const cy = r.top + r.height / 2
          const dx = e.clientX - cx
          const dy = e.clientY - cy
          const near =
            Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding
          xTo(near ? dx * strength : 0)
          yTo(near ? dy * strength : 0)
        }

        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <span ref={ref} className={`magnet ${className}`}>
      {children}
    </span>
  )
}

export default Magnet
