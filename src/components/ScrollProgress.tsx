import { useScrollProgress } from '../hooks/useScrollAnimation'
import { motion, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function ScrollProgress() {
  const progress = useScrollProgress()
  const scaleX = useSpring(progress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    scaleX.set(progress)
  }, [progress, scaleX])

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, width: '100%' }}
    />
  )
}
