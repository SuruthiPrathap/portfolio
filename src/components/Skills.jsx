import Reveal from './Reveal'
import { skillGroups } from '../data/data'

function Skills() {
  let count = 0

  return (
    <section id="skills" className="skills">
      <Reveal>
        <p className="label light">Skills</p>
        <h2>What I <em>work with</em></h2>
      </Reveal>

      <div className="skill-grid">
        {skillGroups.map((group) => (
          <div key={group.group} className="skill-group">
            <h3 className="skill-group-title">{group.group}</h3>
            <ul>
              {group.items.map((skill) => {
                count += 1
                const number = String(count).padStart(2, '0')
                return (
                  <Reveal as="li" key={skill.name} className="skill-row">
                    <span className="skill-num">{number}</span>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-note">{skill.note}</span>
                  </Reveal>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills