import { motion } from 'framer-motion'
import { about } from '../../data/portfolio'
import SectionReveal from '../SectionReveal'
import './About.css'

const stats = [
  { value: '4+', label: 'Anos de código' },
  { value: '20+', label: 'Projetos' },
  { value: '100%', label: 'Café & commits' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionReveal className="section__header">
        <span className="section__label">01. Sobre</span>
        <h2 className="section__title">Quem sou eu</h2>
      </SectionReveal>

      <div className="about__grid">
        <SectionReveal className="about__text" delay={0.1}>
          <p>{about}</p>
          <p className="about__extra">
            Fora do editor, gosto de aprender tecnologias novas, contribuir em
            open source e compartilhar o que aprendo com a comunidade dev.
          </p>
        </SectionReveal>

        <SectionReveal className="about__stats" delay={0.2}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="about__stat"
              whileHover={{
                scale: 1.03,
                borderColor: 'rgba(0, 255, 136, 0.4)',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i }}
            >
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}
