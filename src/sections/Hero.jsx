import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, FileText, FolderOpen } from 'lucide-react'
import Button from '../components/Button.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import Orbit from '../components/Orbit.jsx'
import { personalInfo } from '../data/personalInfo.js'
import { socialLinks } from '../data/socialLinks.js'

const fullText = personalInfo.terminalLines.join('\n')

function Terminal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduced ? fullText.length : 0)

  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setCount((c) => (c >= fullText.length ? c : c + 1)), 45)
    return () => clearInterval(id)
  }, [reduced])

  const lines = fullText.slice(0, count).split('\n')
  return (
    <div className="term" aria-label="Terminal showing a short introduction">
      <div className="term__bar" aria-hidden="true"><i /><i /><i /><span className="mono">~/mayur</span></div>
      <pre className="term__body" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
        {lines.map((l, i) => (
          <span key={i} className={l.startsWith('$') ? '' : 'ok'}>{l}{i < lines.length - 1 ? '\n' : ''}</span>
        ))}
        <span className="caret" aria-hidden="true" />
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <>
      <section className="section hero" aria-labelledby="hero-title">
        <div className="wrap" style={{ display: 'grid', gap: '2rem' }}>
          <div className="hero__grid">
            <div>
              <h1 id="hero-title" className="hero__name" aria-label={personalInfo.name}>
                <motion.span aria-hidden="true" initial={{ y: '40%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
                  {personalInfo.firstName}
                </motion.span>
                <motion.span aria-hidden="true" className="out" initial={{ y: '40%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}>
                  {personalInfo.lastName}
                </motion.span>
              </h1>
              <p className="hero__role">{personalInfo.title}</p>
            </div>
            <div className="hero__side">
              <Orbit><Terminal /></Orbit>
            </div>
          </div>
          <div className="hero__grid" style={{ alignItems: 'start' }}>
            <div className="hero__side">
              <h2 className="hero__lede" style={{ lineHeight: 1.05 }}>{personalInfo.headline}</h2>
              <p>{personalInfo.intro}</p>
            </div>
            <div className="hero__side">
              <div className="hero__cta">
                <Button solid href="#projects"><FolderOpen size={18} aria-hidden="true" /> View my work</Button>
                <Button href={personalInfo.resumeUrl || personalInfo.resumeFile} external><FileText size={18} aria-hidden="true" /> View resume</Button>
              </div>
              <div className="hero__foot" style={{ margin: 0 }}>
                <div className="socials">
                  {socialLinks.map((s) => (
                    <a key={s.id} className="icon-btn" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><SocialIcon name={s.icon} /></a>
                  ))}
                </div>
                <a className="scroll-ind mono" href="#about"><ArrowDown size={16} aria-hidden="true" /> scroll</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...personalInfo.marquee, ...personalInfo.marquee].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </>
  )
}
