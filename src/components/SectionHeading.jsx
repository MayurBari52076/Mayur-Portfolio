import { motion } from 'motion/react'

export default function SectionHeading({ id, title, children }) {
  return (
    <div className="sh">
      <motion.h2
        id={id}
        initial={{ y: 28 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {title}
      </motion.h2>
      {children && <p>{children}</p>}
    </div>
  )
}
