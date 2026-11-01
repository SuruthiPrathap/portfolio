import Reveal from './Reveal'

function Project({ project, index }) {
  const reverse = index % 2 === 1

  return (
    <Reveal className={reverse ? 'project reverse' : 'project'}>
      <article className="project-inner">
        <div className="project-preview">
  <div className="browser-bar" aria-hidden="true">
    <i /><i /><i />
  </div>
  <div className="browser-body">
    {project.image ? (
      <img
        src={project.image}
        alt={`Screenshot of the ${project.title} project`}
        loading="lazy"
      />
    ) : (
      <div className="preview-placeholder">
        <span>{project.number}</span>
        <p>[Add a screenshot of {project.title}]</p>
      </div>
    )}
  </div>
</div>

        <div className="project-body">
          <p className="project-type">
            {project.number} · {project.type}
          </p>
          <h3>{project.title}</h3>
          <p className="project-problem">{project.problem}</p>

          <h4>Key features</h4>
          <ul className="project-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <h4>My contribution</h4>
          <p className="project-contribution">{project.contribution}</p>

          <ul className="tech-tags" aria-label="Technologies used">
            {project.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="project-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="btn">
                Live Demo ↗
              </a>
            )}
            <a href={project.github} target="_blank" rel="noreferrer" className="btn outline">
              GitHub Repository ↗
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default Project