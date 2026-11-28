import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import Button from './Button.jsx'
import SocialIcon from './SocialIcon.jsx'
import ProjectPreview from './ProjectPreview.jsx'

export default function ProjectCard({ project }) {
  const { slug, index, title, subtitle, category, tech, summary, links, preview } = project
  return (
    <motion.article className="pcard" initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.5 }}>
      <div className="pcard__media">
        <span className="pcard__num" aria-hidden="true">{index}</span>
        <Link to={`/projects/${slug}`} aria-label={`Read the ${title} case study`} tabIndex={-1}>
          <ProjectPreview preview={preview} title={title} />
        </Link>
      </div>
      <div className="pcard__body">
        <span className="pcard__cat">{category}</span>
        <h3>{title}</h3>
        <p><strong>{subtitle}.</strong> {summary}</p>
        <ul className="tags" style={{ marginTop: 0 }}>
          {tech.slice(0, 8).map((t) => <li key={t} className="tag">{t}</li>)}
          {tech.length > 8 && <li className="tag tag--fill">+{tech.length - 8} more</li>}
        </ul>
        <div className="pcard__actions">
          <Link className="btn btn--solid btn--sm" to={`/projects/${slug}`}>
            Case study <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Button small href={links.github} external disabledLabel="GitHub link not added">
            <SocialIcon name="github" size={16} /> GitHub
          </Button>
          <Button small href={links.live} external disabledLabel="Live demo link not added">
            <ExternalLink size={16} aria-hidden="true" /> Live demo
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
