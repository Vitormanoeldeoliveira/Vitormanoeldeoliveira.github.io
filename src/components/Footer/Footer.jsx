import { motion } from 'framer-motion'
import { profile } from '../../data/portfolio'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="footer__code">git push origin main</span>
        <span className="footer__sep"> · </span>
        © {year} {profile.name}
      </motion.p>
      <p className="footer__note">Feito com React + muito café ☕</p>
    </footer>
  )
}
