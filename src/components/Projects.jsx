import Reveal from './Reveal'
import Project from './Project'
import { projects } from '../data/data'

function Projects() {
  return (
    <section id="projects" className="work">
      <Reveal>
        <p className="label">Selected work</p>
        <h2>My <em>projects</em></h2>
      </Reveal>

      {projects.map((project, index) => (
        <Project key={project.title} project={project} index={index} />
      ))}
    </section>
  )
}

export default Projects