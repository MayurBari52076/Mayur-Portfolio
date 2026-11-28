import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import Projects from '../sections/Projects.jsx'
import Experience from '../sections/Experience.jsx'
import Achievements from '../sections/Achievements.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    document.title = 'Mayur Bari — Full Stack Web Developer'
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  return (
    <main id="main">
      <Hero /><About /><Skills /><Projects /><Experience /><Achievements /><Contact />
    </main>
  )
}
