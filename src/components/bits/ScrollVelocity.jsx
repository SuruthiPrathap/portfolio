import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Infinite marquee that speeds up (and flips direction) with scroll speed
function ScrollVelocity({ items, baseSpeed = 40, reverse = false, className = '' }) {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const track = rootRef.current.querySelector('.sv-track')
      const half = () => track.scrollWidth / 2
      const dir = reverse ? 1 : -1
      let x = 0
      let boost = 0
      let scrollDir = 1

      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          scrollDir = self.direction
          boost = Math.min(Math.abs(self.getVelocity()) / 8, 400)
        },
      })

      const tick = (_, dt) => {
        boost *= 0.92 // settle back to base speed
        const speed = (baseSpeed + boost) * scrollDir * dir
        x += (speed * dt) / 1000
        const w = half()
        if (x <= -w) x += w
        if (x > 0) x -= w
        gsap.set(track, { x })
      }
      gsap.ticker.add(tick)

      return () => {
        gsap.ticker.remove(tick)
        st.kill()
      }
    },
    { scope: rootRef }
  )

  const row = items.map((item, i) => (
    <span className="sv-item" key={i}>
      {item}
      <span className="sv-star" aria-hidden="true">✦</span>
    </span>
  ))

  return (
    <div ref={rootRef} className={`scroll-velocity ${className}`} aria-hidden="true">
      <div className="sv-track">
        {row}
        {row}
      </div>
    </div>
  )
}

export default ScrollVelocity
