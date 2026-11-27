import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { profile } from '../../data/data'

gsap.registerPlugin(useGSAP, ScrambleTextPlugin)

// The MERN stack boots one service at a time
const stack = [
  { letter: 'M', name: 'MongoDB', log: 'connecting mongodb atlas cluster' },
  { letter: 'E', name: 'Express', log: 'mounting express api routes' },
  { letter: 'R', name: 'React', log: 'rendering react 19 interface' },
  { letter: 'N', name: 'Node.js', log: 'starting node.js server' },
]

const STEP = 0.32 // seconds between services
const START = 0.35

function Preloader({ onDone }) {
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      let seen = false
      try {
        seen = sessionStorage.getItem('pl-seen') === '1'
      } catch {
        // storage blocked: just show the preloader
      }
      if (reduce || seen) {
        onDone()
        return
      }

      document.documentElement.classList.add('is-loading')
      const root = rootRef.current
      const css = getComputedStyle(document.documentElement)
      const indigo = css.getPropertyValue('--rose').trim()
      const lemon = css.getPropertyValue('--lemon').trim()

      const tiles = gsap.utils.toArray('.pl-tile', root)
      const log = root.querySelector('.pl-log-text')
      const pct = root.querySelector('.pl-pct')
      const counter = { value: 0 }
      const total = START + stack.length * STEP + 0.25

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          try {
            sessionStorage.setItem('pl-seen', '1') // skip it on reloads in this tab
          } catch {
            // ignore
          }
          document.documentElement.classList.remove('is-loading')
          onDone()
        },
      })

      // 1. Intro: meta line and dim letters rise in
      tl.from('.pl-meta > *', { y: 12, opacity: 0, stagger: 0.06, duration: 0.4 }, 0)
        .from('.pl-letter', { yPercent: 40, opacity: 0, stagger: 0.05, duration: 0.5 }, 0.05)
        .from('.pl-log', { opacity: 0, duration: 0.3 }, 0.2)

      // 2. Each service boots: letter lights up indigo, log line scrambles
      tiles.forEach((tile, i) => {
        const at = START + i * STEP
        tl.to(tile.querySelector('.pl-letter'), {
          color: indigo,
          textShadow: `0 0 28px ${indigo}88, 0 0 2px ${indigo}`,
          duration: 0.25,
        }, at)
          .to(tile, { borderColor: `${indigo}55`, duration: 0.25 }, at)
          .to(tile.querySelector('.pl-dot'), { backgroundColor: indigo, boxShadow: `0 0 10px ${indigo}`, duration: 0.2 }, at)
          .to(tile.querySelector('.pl-state'), {
            scrambleText: { text: 'ready', chars: 'lowerCase', speed: 0.8 },
            color: indigo,
            duration: 0.3,
          }, at + 0.05)
          .to(log, {
            scrambleText: { text: stack[i].log, chars: '01<>/{}_', speed: 0.9 },
            duration: STEP * 0.9,
          }, at)
      })

      // 3. Counter and progress bar run across the whole boot
      tl.to(counter, {
        value: 100,
        duration: total - 0.15,
        ease: 'power1.inOut',
        onUpdate: () => {
          pct.textContent = String(Math.round(counter.value)).padStart(3, '0')
        },
      }, 0.15)
        .to('.pl-progress span', { scaleX: 1, duration: total - 0.15, ease: 'power1.inOut' }, 0.15)

      // 4. All systems go: letters flash lemon, final log line
      tl.to('.pl-letter', {
        color: lemon,
        textShadow: `0 0 36px ${lemon}77, 0 0 2px ${lemon}`,
        stagger: 0.05,
        duration: 0.25,
      }, total)
        .to(log, {
          scrambleText: { text: `${profile.firstName.toLowerCase()}.dev is live`, chars: '01<>/{}_', speed: 1 },
          color: lemon,
          duration: 0.35,
        }, total)
        .to('.pl-prompt', { color: lemon, duration: 0.2 }, total)

      // 5. Exit: letters lift away, then black, indigo and lemon panels sweep up
      tl.to('.pl-letter', { yPercent: -60, opacity: 0, stagger: 0.04, duration: 0.4, ease: 'power2.in' }, '+=0.2')
        .to('.pl-meta, .pl-tile-info, .pl-log, .pl-footer', { opacity: 0, duration: 0.3 }, '<')
        .to('.pl-c1', { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.1')
        .to('.pl-c2', { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.6')
        .to('.pl-c3', { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.6')

      tl.timeScale(1.3) // about 2.5s in total

      return () => document.documentElement.classList.remove('is-loading')
    },
    { scope: rootRef }
  )

  return (
    <div className="preloader" ref={rootRef} role="status" aria-label="Loading portfolio">
      <div className="pl-curtain pl-c3" />
      <div className="pl-curtain pl-c2" />
      <div className="pl-curtain pl-c1">
        <div className="pl-content" aria-hidden="true">
          <div className="pl-meta">
            <span className="pl-brand">
              <i className="pl-brand-dot" />
              {profile.name}
            </span>
            <span>{profile.role}</span>
          </div>

          <ul className="pl-stack">
            {stack.map((item) => (
              <li className="pl-tile" key={item.letter}>
                <span className="pl-letter">{item.letter}</span>
                <span className="pl-tile-info">
                  <span className="pl-tech">{item.name}</span>
                  <span className="pl-status">
                    <i className="pl-dot" />
                    <span className="pl-state">idle</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <p className="pl-log">
            <span className="pl-prompt">$</span>
            <span className="pl-log-text">npm run dev</span>
            <span className="pl-cursor" />
          </p>

          <div className="pl-footer">
            <div className="pl-progress">
              <span />
            </div>
            <span className="pl-pct">000</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Preloader
