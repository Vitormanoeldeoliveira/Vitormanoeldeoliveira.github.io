import { motion } from 'framer-motion'
import { profile } from '../../data/portfolio'
import SectionReveal from '../SectionReveal'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <SectionReveal className="contact__box">
        <span className="section__label">04. Contato</span>
        <motion.h2
          className="contact__title"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Vamos construir algo juntos?
        </motion.h2>
        <p className="contact__text">
          Estou aberto a freelas, vagas e projetos interessantes. Manda um alô!
        </p>
        <motion.a
          href={`mailto:${profile.email}`}
          className="btn btn--primary contact__email"
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px rgba(0, 255, 136, 0.3)',
          }}
          whileTap={{ scale: 0.98 }}
        >
          {profile.email}
        </motion.a>
        <div className="contact__social">
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -4, color: 'var(--accent)' }}
          >
            GitHub
          </motion.a>
        </div>
      </SectionReveal>
    </section>
  )
}
