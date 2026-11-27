import { useRef, useState } from 'react'
import ContactModal from './ContactModal'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { profile } from '../data/data'
import ScrollVelocity from './bits/ScrollVelocity'
import Magnet from './bits/Magnet'

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

const marquee = ['MERN Stack Developer', 'React', 'Node.js', 'Express', 'MongoDB', 'Open to work']

function Footer() {
  const footerRef = useRef(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const splits = []

        // Heading lights up word by word while scrolling
        const cta = SplitText.create('.footer-cta', { type: 'words' })
        splits.push(cta)
        gsap.fromTo(
          cta.words,
          { opacity: 0.12, filter: 'blur(6px)' },
          {
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.footer-cta',
              start: 'top 85%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        )

        // Giant name: letters rise and flip up
        const name = SplitText.create('.footer-name', { type: 'chars', charsClass: 'fn-char' })
        splits.push(name)
        gsap.from(name.chars, {
          yPercent: 60,
          rotateX: -70,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: '.footer-name', start: 'top 95%' },
        })

        gsap.from('.footer-hello', {
          scale: 0,
          rotate: -90,
          duration: 0.9,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.footer-top', start: 'top 80%' },
        })

        return () => splits.forEach((s) => s.revert())
      })
      return () => mm.revert()
    },
    { scope: footerRef }
  )

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer" ref={footerRef}>
      <ScrollVelocity items={[...marquee, ...marquee]} className="footer-marquee" />

      <div className="footer-top">
        <h2 className="footer-cta">
          Have an idea or a role in mind? Let's build something together.
        </h2>

       <Magnet strength={0.4} padding={60}>
  <a
    href={`mailto:${profile.email}`}
    className="footer-hello"
    onClick={(e) => {
      e.preventDefault()
      setOpen(true)
    }}
  >
    <span>Say hello</span>
    <span aria-hidden="true">↗</span>
  </a>
</Magnet>
      </div>

      <div className="footer-bottom">
        <p>© 2026 {profile.name} · {profile.role}</p>
        <ul>
          <li>
            <Magnet>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </Magnet>
          </li>
          <li>
            <Magnet>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </Magnet>
          </li>
          <li>
            <Magnet>
              <button type="button" className="footer-top-btn" onClick={toTop}>
                Back to top ↑
              </button>
            </Magnet>
          </li>
        </ul>
      </div>

      <p className="footer-name" aria-hidden="true">
        {profile.firstName.toUpperCase()}.
      </p>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </footer>
  )
}

export default Footer
