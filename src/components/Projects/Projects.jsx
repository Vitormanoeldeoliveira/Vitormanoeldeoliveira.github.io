import { motion } from 'framer-motion'
import { projects } from '../../data/portfolio'
import SectionReveal from '../SectionReveal'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionReveal className="section__header">
        <span className="section__label">03. Projetos</span>
        <h2 className="section__title">Coisas que construí</h2>
      </SectionReveal>

      <div className="projects__grid">
        {projects.map((project, i) => (
          <SectionReveal key={project.id} delay={i * 0.1}>
            <motion.article
              className="project-card"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <span className="project-card__index">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
              <ul className="project-card__tech">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-card__links">
                {project.githubFrontend && (
                  <a
                    href={project.githubFrontend}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub — ${project.title}`}
                  >
                    Frontend ↗
                  </a>
                )}
                {project.githubApi && (
                  <a
                    href={project.githubApi}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub — ${project.title}`}
                  >
                    Backend ↗
                  </a>
                )}
                {!project.githubApi && !project.githubFrontend && (
                  <a
                    rel="noreferrer"
                    aria-label={`Repositório Privado — ${project.title}`}
                  >
                    *Repositório Privado*
                  </a>
                )}
              </div>
              <motion.div
                className="project-card__glow"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </motion.article>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
