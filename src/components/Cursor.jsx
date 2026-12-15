import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
export default function Cursor() {
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 35 })
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 35 })
  const [label, setLabel] = useState('')
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const m = (e) => { x.set(e.clientX); y.set(e.clientY); setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor || '') }
    window.addEventListener('mousemove', m); return () => window.removeEventListener('mousemove', m)
  }, [x, y])
  return <motion.div className={'cursor' + (label ? ' big' : '')} style={{ x, y }} aria-hidden>{label}</motion.div>
}
