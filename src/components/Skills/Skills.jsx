import { motion } from 'framer-motion'
import { skills } from '../../data/portfolio'
import SectionReveal from '../SectionReveal'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionReveal className="section__header">
        <span className="section__label">02. Skills</span>
        <h2 className="section__title">Stack & ferramentas</h2>
      </SectionReveal>

      <div className="skills__list">
        {skills.map((skill, i) => (
          <SectionReveal key={skill.name} delay={i * 0.08}>
            <div className="skills__item">
              <div className="skills__item-head">
                <span className="skills__name">{skill.name}</span>
                <span className="skills__level">{skill.level}%</span>
              </div>
              <div className="skills__track">
                <motion.div
                  className="skills__fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.2,
                    delay: 0.2 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal className="skills__tags" delay={0.3}>
        {['React', 'GraphQL', 'REST', 'Nest.js', 'PostgreSQL', 'MySQL', 'MongoDB'].map((tag, i) => (
          <motion.span
            key={tag}
            className="skills__tag"
            whileHover={{
              scale: 1.08,
              backgroundColor: 'rgba(0, 255, 136, 0.15)',
              borderColor: 'var(--accent)',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * i, type: 'spring', stiffness: 200 }}
          >
            {tag}
          </motion.span>
        ))}
      </SectionReveal>
    </section>
  )
}
