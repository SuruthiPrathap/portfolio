import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

// Wraps content in a 3D card that tilts toward the mouse.
// Children with data-depth="60" float that many px in front of the card.
function TiltCard({ className = '', style, max = 14, children }) {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const wrap = wrapRef.current
        const card = cardRef.current
        const glare = card.querySelector('.tilt-glare')

        const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' })
        const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' })

        const onMove = (e) => {
          const r = wrap.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5 // -0.5 .. 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          rotY(px * max * 2)
          rotX(-py * max * 2)
          if (glare) {
            gsap.to(glare, {
              opacity: 1,
              background: `radial-gradient(circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,0.45), transparent 55%)`,
              duration: 0.3,
            })
          }
        }

        const onLeave = () => {
          rotX(0)
          rotY(0)
          if (glare) gsap.to(glare, { opacity: 0, duration: 0.4 })
        }

        // Children with data-depth pop out of the card
        gsap.utils.toArray('[data-depth]', card).forEach((el) => {
          gsap.set(el, { z: Number(el.dataset.depth) })
        })

        wrap.addEventListener('pointermove', onMove)
        wrap.addEventListener('pointerleave', onLeave)
        return () => {
          wrap.removeEventListener('pointermove', onMove)
          wrap.removeEventListener('pointerleave', onLeave)
        }
      })

      return () => mm.revert()
    },
    { scope: wrapRef }
  )

  return (
    <div ref={wrapRef} className={`tilt-wrap ${className}`} style={style}>
      <div ref={cardRef} className="tilt-card">
        {children}
      </div>
    </div>
  )
}

export default TiltCard
