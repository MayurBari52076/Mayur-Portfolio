import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// A small ring that follows the mouse. Only on devices with a precise pointer
// and when the visitor has not asked for reduced motion.
function enabled() {
  return window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function CustomCursor() {
  const [on] = useState(enabled)
  const [big, setBig] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const raf = useRef(0)

  useEffect(() => {
    if (!on) return
    const move = (e) => {
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => {
        x.set(e.clientX)
        y.set(e.clientY)
        setBig(!!e.target.closest?.('a, button, [role="tab"]'))
      })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [on, x, y])

  if (!on) return null
  return <motion.div className="cursor" aria-hidden="true" style={{ x: sx, y: sy }} animate={{ scale: big ? 1.8 : 1 }} />
}
