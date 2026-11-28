import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import Button from '../components/Button.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import ProjectPreview from '../components/ProjectPreview.jsx'
import ArchitectureDiagram from '../components/ArchitectureDiagram.jsx'
import NotFound from './NotFound.jsx'
import { projects } from '../data/projects.js'

// Sections are built from project.caseStudy. Empty strings are skipped automatically.
const textSections = [
  ['overview', 'Overview'],
  ['problem', 'The problem'],
  ['architecture', 'Architecture'],
  ['authentication', 'Authentication and authorization'],
  ['realtime', 'Real-time communication'],
  ['database', 'Database design'],
  ['security', 'Security'],
  ['challenges', 'Challenges'],
  ['implementation', 'Final implementation'],
]

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    if (project) document.title = `${project.title} case study — Mayur Bari`
    window.scrollTo(0, 0)
  }, [project])

  if (!project) return <NotFound />
  const { caseStudy: cs } = project
  const sections = textSections.filter(([key]) => key === 'architecture' || (Array.isArray(cs[key]) ? cs[key].length : cs[key]))

  return (
    <main id="main" className="cs wrap">
      <Link to="/#projects" className="cs__back"><ArrowLeft size={18} aria-hidden="true" /> All projects</Link>
      <h1>{project.title}</h1>
      <p className="cs__sub">{project.subtitle}</p>
      <ul className="cs__meta tags">
        <li className="tag tag--fill">{project.category}</li>
        {project.tech.map((t) => <li key={t} className="tag">{t}</li>)}
      </ul>
      <div className="hero__cta">
        <Button solid href={project.links.live} external disabledLabel="Live demo link not added"><ExternalLink size={18} aria-hidden="true" /> Live demo</Button>
        <Button href={project.links.github} external disabledLabel="GitHub link not added"><SocialIcon name="github" size={18} /> GitHub</Button>
      </div>
      <div style={{ marginTop: '2.5rem', maxWidth: 900 }}><ProjectPreview preview={project.preview} title={project.title} /></div>

      <div className="cs__grid">
        <nav className="cs__toc" aria-label="Case study sections">
          {sections.map(([key, label]) => <a key={key} href={`#${key}`}>{label}</a>)}
          <a href="#features">Feature list</a>
        </nav>
        <div>
          {sections.map(([key, label]) => (
            <section key={key} id={key} className="cs__sec" aria-labelledby={`h-${key}`}>
              <h2 id={`h-${key}`}>{label}</h2>
              {key === 'architecture' ? (
                <>
                  <div className="diagram"><ArchitectureDiagram architecture={project.architecture} title={project.title} /></div>
                  <p className="diagram__cap">{project.deployment}</p>
                </>
              ) : Array.isArray(cs[key]) ? (
                <ul className="bul">{cs[key].map((c) => <li key={c}>{c}</li>)}</ul>
              ) : (
                <p>{cs[key]}</p>
              )}
            </section>
          ))}
          <section id="features" className="cs__sec" aria-labelledby="h-features">
            <h2 id="h-features">Feature list</h2>
            <ul className="bul">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        </div>
      </div>
    </main>
  )
}
