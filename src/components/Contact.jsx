import Reveal from './Reveal'
import { profile } from '../data/data'

function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal>
        <p className="label light">Contact</p>
        <h2>
          Have a role <em>in mind?</em>
        </h2>
        <p className="contact-text">
          I'm open to junior developer opportunities. Call or email me, and I
          will reply as soon as I can.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="contact-links">
          <li>
            <span>Call</span>
            <a href={`tel:${profile.phoneLink}`} className="contact-phone">
              {profile.phone}
            </a>
          </li>
          <li>
            <span>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span>LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              View profile ↗
            </a>
          </li>
          <li>
            <span>GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              View profile ↗
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  )
}

export default Contact