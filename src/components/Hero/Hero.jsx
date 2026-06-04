import { motion } from 'framer-motion'
import { profile, roles } from '../../data/portfolio'
import { useTypewriter } from '../../hooks/useTypewriter'
import './Hero.css'

const codeSnippet = `const dev = {
  name: "${profile.name}",
  stack: ["React", "Node", "..."],
  status: "open_to_work",
};`

export default function Hero() {
  const typedRole = useTypewriter(roles, 70, 2200)

  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <motion.p
          className="hero__greeting"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="hero__greeting-arrow">→</span> Olá, mundo! Eu sou
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          {profile.name}
          <motion.span
            className="hero__title-glow"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
            aria-hidden
          />
        </motion.h1>

        <motion.div
          className="hero__role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="hero__role-prefix">&gt;</span>
          <span className="hero__role-text">{typedRole}</span>
          <span className="hero__cursor" aria-hidden>
            |
          </span>
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.a
            href="#projects"
            className="btn btn--primary"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.preventDefault()
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Ver projetos
          </motion.a>
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
            whileHover={{ scale: 1.04, borderColor: 'var(--accent)' }}
            whileTap={{ scale: 0.97 }}
          >
            GitHub
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        className="hero__terminal"
        initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        whileHover={{ y: -6 }}
      >
        <div className="terminal__bar">
          <span className="terminal__dot terminal__dot--red" />
          <span className="terminal__dot terminal__dot--yellow" />
          <span className="terminal__dot terminal__dot--green" />
          <span className="terminal__title">portfolio.tsx</span>
        </div>
        <pre className="terminal__code">
          <code>
            {codeSnippet.split('\n').map((line, i) => (
              <motion.span
                key={i}
                className="terminal__line"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.12 }}
              >
                {line}
                {'\n'}
              </motion.span>
            ))}
          </code>
        </pre>
        <motion.div
          className="hero__terminal-badge"
          animate={{ rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          {'</>'}
        </motion.div>
      </motion.div>
    </section>
  )
}
