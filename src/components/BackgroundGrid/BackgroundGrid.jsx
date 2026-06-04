import { motion } from 'framer-motion'
import './BackgroundGrid.css'

const symbols = ['{ }', '</>', '01', 'fn', '=>', 'git', 'npm', '{}', '[]']

export default function BackgroundGrid() {
  return (
    <div className="bg-grid" aria-hidden="true">
      <div className="bg-grid__gradient" />
      <div className="bg-grid__lines" />
      {symbols.map((sym, i) => (
        <motion.span
          key={`${sym}-${i}`}
          className="bg-grid__symbol"
          style={{
            left: `${8 + (i * 11) % 85}%`,
            top: `${12 + (i * 17) % 75}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.03, 0.12, 0.03],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 6 + i * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          {sym}
        </motion.span>
      ))}
      <motion.div
        className="bg-grid__orb bg-grid__orb--1"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="bg-grid__orb bg-grid__orb--2"
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
