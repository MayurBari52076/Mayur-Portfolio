import { Award, Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { certifications, highlights, stats } from '../data/achievements.js'

export default function Achievements() {
  return (
    <section className="section" id="achievements" aria-labelledby="ach-h">
      <div className="wrap">
        <SectionHeading id="ach-h" title="Achievements" />
        <dl className="stats" style={{ margin: 0 }}>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dd style={{ margin: 0 }}>
                {s.stars
                  ? <b className="stars" role="img" aria-label={s.value}>{Array.from({ length: s.stars }, (_, i) => <Star key={i} aria-hidden="true" />)}</b>
                  : <b>{s.value}</b>}
              </dd>
              <dt><span>{s.label}</span></dt>
            </div>
          ))}
        </dl>
        <ul className="certs">
          {certifications.map((c) => <li key={c} className="cert"><Award size={18} aria-hidden="true" /> {c}</li>)}
        </ul>
        {highlights.map((h) => <p key={h} className="goal">{h}</p>)}
      </div>
    </section>
  )
}
