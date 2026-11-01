import Reveal from './Reveal'
import { experience } from '../data/data'

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="split">
        <Reveal className="split-head">
          <p className="label">Experience</p>
          <h2>Where I <em>learned</em></h2>
          <p className="split-note">
            Two internships, one focused on frontend and one on full-stack MERN
            development.
          </p>
        </Reveal>

        <ol className="timeline">
          {experience.map((item) => (
            <Reveal as="li" key={item.company} className="timeline-item">
              <p className="timeline-period">{item.period}</p>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <ul className="timeline-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tech-tags" aria-label="Technologies used">
                {item.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience