import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BrainCircuit, ChartNoAxesCombined, Cloud, Code2, Database, Layout, Server } from 'lucide-react'
import { skillGroups } from '../data/skills.js'

// Register any new lucide icon names used in data/skills.js here.
const icons = { Code2, Layout, Server, Database, BrainCircuit, Cloud, ChartNoAxesCombined }

export default function TechStack() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const group = skillGroups.find((g) => g.id === activeId)

  return (
    <div className="skills">
      <div className="skills__tabs" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
        {skillGroups.map((g) => {
          const Icon = icons[g.icon] ?? Code2
          return (
            <button
              key={g.id}
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={g.id === activeId}
              aria-controls="skills-panel"
              className="skills__tab"
              onClick={() => setActiveId(g.id)}
            >
              <Icon size={18} aria-hidden="true" /> {g.title}
            </button>
          )
        })}
      </div>
      <div className="skills__panel" role="tabpanel" id="skills-panel" aria-labelledby={`tab-${activeId}`}>
        <AnimatePresence mode="wait">
          <motion.div key={group.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => <li key={item} className="chip">{item}</li>)}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
