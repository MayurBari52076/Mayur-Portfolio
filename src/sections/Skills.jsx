import SectionHeading from '../components/SectionHeading.jsx'
import TechStack from '../components/TechStack.jsx'

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHeading id="skills-h" title="Tech stack">Pick a category. Everything listed here is on my resume.</SectionHeading>
        <TechStack />
      </div>
    </section>
  )
}
