import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'
import { personalInfo } from '../data/personalInfo.js'
import { socialLinks } from '../data/socialLinks.js'

export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div>
          <div className="foot__big">{personalInfo.name}</div>
          <small>{personalInfo.title}</small>
        </div>
        <div className="socials">
          {socialLinks.map((s) => (
            <a key={s.id} className="icon-btn" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <SocialIcon name={s.icon} />
            </a>
          ))}
          <a className="icon-btn" href={`mailto:${personalInfo.email}`} aria-label="Email"><SocialIcon name="mail" /></a>
        </div>
        <small>© {personalInfo.copyrightYear} {personalInfo.name}. All rights reserved.</small>
      </div>
      {show && <button className="totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <ArrowUp size={20} />
      </button>}
    </footer>
  )
}
