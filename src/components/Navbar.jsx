import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import { personalInfo } from '../data/personalInfo.js'

// ✏️ Edit the nav items here. `id` must match a section id on the home page.
const items = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    if (!onHome) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [onHome])

  return (
    <header className="nav">
      <div className="wrap nav__in">
        <Link to="/" className="logo" aria-label={`${personalInfo.name}, home`} onClick={() => setOpen(false)}>
          {personalInfo.firstName[0]}{personalInfo.lastName[0]}
        </Link>
        <nav aria-label="Primary">
          <div className="nav__links" data-open={open}>
            {items.map(({ id, label }) => (
              <Link key={id} to={`/#${id}`} aria-current={onHome && active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="nav__right">
          <ThemeToggle />
          <button className="icon-btn nav__menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}
