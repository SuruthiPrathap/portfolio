import { profile } from '../data/data'

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 {profile.name} · {profile.role}</p>
      <ul>
        <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href="#home">Back to top ↑</a></li>
      </ul>
    </footer>
  )
}

export default Footer