import { profile } from '../data/data'

const stats = [
  { number: '2', label: 'Internships completed' },
  { number: '2', label: 'Projects built' },
  { number: '4', label: 'MERN technologies' },
]

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="pill fade-up" style={{ '--d': '0s' }}>
          <span className="status-dot" aria-hidden="true" />
          Open to junior developer roles
        </p>

        <h1 className="fade-up" style={{ '--d': '0.1s' }}>
          <span className="h1-line">MERN STACK</span>
          <span className="h1-line h1-accent">
            DEVELOPER<span className="h1-dot">.</span>
          </span>
        </h1>

        <p className="hero-sub fade-up" style={{ '--d': '0.2s' }}>
          I'm <strong>{profile.name}</strong>, a{' '}
          <span className="hl">MERN Stack Developer</span> building responsive
          React applications with Node.js, Express and MongoDB, from the
          interface to the API and the database.
        </p>
<div className="hero-buttons fade-up" style={{ '--d': '0.3s' }}>
  <a href="#projects" className="btn btn-big">
    EXPLORE WORK <span aria-hidden="true">↗</span>
  </a>
  <a href={profile.resume} download className="btn outline btn-big">
    DOWNLOAD RESUME <span aria-hidden="true">↓</span>
  </a>
</div>


      </div>

      <div className="photo-card fade-up" style={{ '--d': '0.2s' }}>
        {/* Later: <img src="/photo.jpg" alt="Suruthi Prathap" /> */}
        <span className="photo-initials" aria-hidden="true">{profile.initials}</span>

        <div className="info-chip chip-top">
          <span className="chip-icon" aria-hidden="true">💼</span>
          <div>
            <small>Latest experience</small>
            <strong>MERN Stack Intern @ Tarcin Robotics</strong>
          </div>
        </div>

        <div className="info-chip chip-bottom">
          <span className="chip-icon" aria-hidden="true">&lt;/&gt;</span>
          <div>
            <small>Location</small>
            <strong>{profile.location}</strong>
          </div>
        </div>
      </div>

      <ul className="stats fade-up" style={{ '--d': '0.5s' }}>
        {stats.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.number}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Hero