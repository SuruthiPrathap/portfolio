import Reveal from './Reveal'

const facts = [
  { label: 'Looking for', value: 'Junior MERN / React roles' },
  { label: 'Experience', value: '2 internships' },
  { label: 'Stack', value: 'MongoDB, Express, React, Node.js' },
  { label: 'Location', value: 'India' },
]

function About() {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <Reveal>
          <p className="label">About me</p>
          <p className="about-big">
            I build web apps where the <em>frontend</em> and the{' '}
            <em>backend</em> work together, and I learn best by shipping real
            projects.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="about-side">
          <p>
            I completed two internships. At Hazzino Technologies I built
            responsive pages with HTML, CSS and JavaScript and used Git in a
            team. At Tarcin Robotics I built a React project and a full-stack
            MERN project, Private Hub, connecting a React interface to a
            Node.js and Express API.
          </p>
          <p>
            I care about clean, readable code, working through problems step by
            step, and learning from the team around me.
          </p>

          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export default About