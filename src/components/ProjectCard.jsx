function ProjectCard({ title, tech, points, github }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p className="project-tech">{tech}</p>
      <ul className="project-points">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <a href={github} target="_blank" rel="noreferrer" className="project-link">
        View on GitHub →
      </a>
    </div>
  )
}

export default ProjectCard