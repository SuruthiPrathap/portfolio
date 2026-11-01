import { useState } from 'react'
import { profile } from '../data/data'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className={open ? 'navbar is-open' : 'navbar'}>
      <a href="#home" className="nav-brand" onClick={() => setOpen(false)}>
        <span className="nav-badge">{profile.initials}</span>
        <span className="nav-name">
          {profile.firstName.toUpperCase()}<span className="nav-dot">.</span>
        </span>
      </a>

      <nav className="nav-links" aria-label="Main">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>{link.label}</a>
        ))}
      </nav>

     

      <button
        className="nav-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        {open ? 'CLOSE' : 'MENU'}
      </button>

      <div className="menu" aria-hidden={!open}>
        <ul>
          {links.map((link, index) => (
            <li key={link.id} style={{ transitionDelay: `${index * 60}ms` }}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)}>
                <span>0{index + 1}</span> {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar