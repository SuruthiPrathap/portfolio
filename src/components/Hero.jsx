import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/data'
import TiltCard from './TiltCard'
import DotGrid from './bits/DotGrid'
import Magnet from './bits/Magnet'
import CountUp from './bits/CountUp'

gsap.registerPlugin(useGSAP, SplitText)

const stats = [
  { number: '2', label: 'Internships completed' },
  { number: '2', label: 'Projects built' },
  { number: '4', label: 'MERN technologies' },
]

function Hero({ ready = true }) {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      if (!ready) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const hero = heroRef.current
      hero.classList.add('is-ready')
      if (reduce) return

      let splits = []

      document.fonts.ready.then(() => {
        // Heading: letters flip up in 3D
        const lines = gsap.utils.toArray('.h1-line', hero)
        lines.forEach((line, lineIndex) => {
          const split = SplitText.create(line, { type: 'words,chars', charsClass: 'h1-char' })
          splits.push(split)

          // The accent line had a CSS gradient. Give each letter its own colour along that gradient.
          if (line.classList.contains('h1-accent')) {
            line.classList.add('is-split')
            const css = getComputedStyle(document.documentElement)
            const mix = gsap.utils.interpolate(
              css.getPropertyValue('--charcoal').trim(),
              css.getPropertyValue('--burgundy').trim()
            )
            split.chars.forEach((char, i, all) => {
              if (!char.closest('.h1-dot')) char.style.color = mix(Math.min(1, i / (all.length * 0.7)))
            })
          }

          gsap.from(split.chars, {
            yPercent: 110,
            rotateX: -90,
            opacity: 0,
            transformOrigin: '50% 100% -20px',
            duration: 0.9,
            ease: 'back.out(1.6)',
            stagger: 0.035,
            delay: 0.15 + lineIndex * 0.25,
          })
        })

        // Intro text: words blur in
        const sub = SplitText.create('.hero-sub', { type: 'words' })
        splits.push(sub)
        gsap.from(sub.words, {
          opacity: 0,
          filter: 'blur(10px)',
          y: 12,
          duration: 0.7,
          stagger: 0.025,
          delay: 0.6,
          ease: 'power2.out',
        })
      })

      return () => splits.forEach((s) => s.revert())
    },
    { scope: heroRef, dependencies: [ready] }
  )

  return (
    <section id="home" className="hero" ref={heroRef}>
      <DotGrid />

      <div className="hero-text">
        <p className="pill fade-up" style={{ '--d': '0s' }}>
          <span className="status-dot" aria-hidden="true" />
          <span className="shiny-text">Open to junior developer roles</span>
        </p>

        <h1 className="hero-title" aria-label="MERN Stack Developer.">
          <span className="h1-line" aria-hidden="true">MERN STACK</span>
          <span className="h1-line h1-accent" aria-hidden="true">
            DEVELOPER<span className="h1-dot">.</span>
          </span>
        </h1>

        <p className="hero-sub">
          I'm <strong>{profile.name}</strong>, a{' '}
          <span className="hl">MERN Stack Developer</span> building responsive
          React applications with Node.js, Express and MongoDB, from the
          interface to the API and the database.
        </p>

        <div className="hero-buttons fade-up" style={{ '--d': '0.9s' }}>
          <Magnet>
            <a href="#projects" className="btn btn-big">
              EXPLORE WORK <span aria-hidden="true">↗</span>
            </a>
          </Magnet>
          <Magnet>
            <a href={profile.resume} download className="btn outline btn-big">
              DOWNLOAD RESUME <span aria-hidden="true">↓</span>
            </a>
          </Magnet>
        </div>
      </div>

      <TiltCard className="photo-tilt fade-up" style={{ '--d': '0.4s' }}>
        <div className="photo-card">
          {/* Later: <img src="/photo.jpg" alt="Suruthi Prathap" /> */}
          <span className="photo-initials" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="tilt-glare" aria-hidden="true" />
        </div>

        <div className="info-chip chip-top" data-depth="70">
          <span className="chip-icon" aria-hidden="true">💼</span>
          <div>
            <small>Latest experience</small>
            <strong>MERN Stack Intern @ Tarcin Robotics</strong>
          </div>
        </div>

        <div className="info-chip chip-bottom" data-depth="90">
          <span className="chip-icon" aria-hidden="true">&lt;/&gt;</span>
          <div>
            <small>Location</small>
            <strong>{profile.location}</strong>
          </div>
        </div>
      </TiltCard>

      <ul className="stats fade-up" style={{ '--d': '1.1s' }}>
        {stats.map((stat, i) => (
          <li key={stat.label}>
            <strong>
              <CountUp to={stat.number} play={ready} delay={1.1 + i * 0.15} />
            </strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Hero
