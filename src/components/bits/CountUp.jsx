import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

// Counts from 0 to `to` once `play` is true
function CountUp({ to, duration = 1.6, delay = 0, play = true }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (!play) return
      const el = ref.current
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = to
        return
      }
      const counter = { v: 0 }
      gsap.to(counter, {
        v: Number(to),
        duration,
        delay,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(counter.v)
        },
      })
    },
    { dependencies: [play, to] }
  )

  return <span ref={ref}>{play ? 0 : to}</span>
}

export default CountUp
