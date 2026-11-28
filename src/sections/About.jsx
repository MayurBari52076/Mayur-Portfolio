import SectionHeading from '../components/SectionHeading.jsx'
import { about } from '../data/about.js'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap about">
        <div>
          <SectionHeading id="about-h" title="About">{null}</SectionHeading>
          <h3 className="about__title">{about.title}</h3>
          <p className="about__p">{about.paragraph}</p>
          <ul className="tags" aria-label="Interests">
            {about.interests.map((i) => <li key={i} className="tag">{i}</li>)}
          </ul>
          <p className="goal">{about.goal}</p>
        </div>
        <ul className="pillars" style={{ alignSelf: 'end' }}>
          {about.pillars.map((p) => (
            <li key={p.lead} className="pillar"><h3>{p.lead}</h3><p>{p.detail}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
