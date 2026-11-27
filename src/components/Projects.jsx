import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Project from './Project'
import { projects } from '../data/data'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Keep in sync with the media query in App.css (Horizontal projects section)
export const HORIZONTAL_QUERY =
  '(min-width: 900px) and (prefers-reduced-motion: no-preference)'

function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(HORIZONTAL_QUERY, () => {
        const section = sectionRef.current
        const track = trackRef.current
        const distance = () => track.scrollWidth - window.innerWidth

        // 1. Pin the section and move the track sideways while scrolling down
        const scrollTween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(barRef.current, { scaleX: self.progress }),
          },
        })

        // 2. Each card swings in and out in 3D as it crosses the screen
        gsap.utils.toArray('.project-panel', section).forEach((panel) => {
          const card = panel.querySelector('.project-inner')
          const image = panel.querySelector('.browser-body img')

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrollTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })

          tl.fromTo(
            card,
            { rotateY: -32, rotateX: 6, z: -260, opacity: 0.35 },
            { rotateY: 0, rotateX: 0, z: 0, opacity: 1, ease: 'power2.out' }
          ).to(card, {
            rotateY: 26,
            rotateX: -4,
            z: -260,
            opacity: 0.35,
            ease: 'power2.in',
          })

          // Screenshot parallax inside the browser frame
          if (image) {
            gsap.fromTo(
              image,
              { xPercent: -6, scale: 1.15 },
              {
                xPercent: 6,
                scale: 1.15,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scrollTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              }
            )
          }
        })

        // 3. Intro title drifts slower than the track for depth
        gsap.to('.work-intro-inner', {
          xPercent: 35,
          rotateY: -18,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-intro',
            containerAnimation: scrollTween,
            start: 'left left',
            end: 'right left',
            scrub: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section id="projects" className="work" ref={sectionRef}>
      <div className="work-track" ref={trackRef}>
        <div className="work-intro">
          <div className="work-intro-inner">
            <p className="label">Selected work</p>
            <h2>
              My <em>projects</em>
            </h2>
            <p className="work-hint" aria-hidden="true">
              Scroll to explore <span>→</span>
            </p>
          </div>
        </div>

        {projects.map((project, index) => (
          <div className="project-panel" key={project.title}>
            <Project project={project} index={index} />
          </div>
        ))}
      </div>

      <div className="work-progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </section>
  )
}

export default Projects
