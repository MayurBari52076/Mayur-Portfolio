import SectionHeading from '../components/SectionHeading.jsx'
import Timeline from '../components/Timeline.jsx'
import { experience } from '../data/experience.js'
import { education } from '../data/education.js'

// Education.jsx is merged here: one section, two columns, both data-driven.
export default function Experience() {
  const xp = experience.map((e) => ({ id: e.id, when: e.period, title: e.role, subtitle: e.org, points: e.points }))
  const edu = education.map((e) => ({ id: e.id, when: e.period, title: e.degree, subtitle: e.institution, points: [e.result] }))
  return (
    <section className="section" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <SectionHeading id="exp-h" title="Training and education" />
        <div className="xp">
          <div><h3>Experience</h3><Timeline items={xp} label="Experience" /></div>
          <div><h3>Education</h3><Timeline items={edu} label="Education" /></div>
        </div>
      </div>
    </section>
  )
}
