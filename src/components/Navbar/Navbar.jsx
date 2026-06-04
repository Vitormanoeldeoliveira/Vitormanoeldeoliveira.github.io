import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { navLinks, profile } from '../../data/portfolio'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href="#home"
        className="navbar__logo"
        onClick={(e) => {
          e.preventDefault()
          scrollTo('home')
        }}
      >
        <span className="navbar__logo-bracket">&lt;</span>
        {profile.name.split(' ')[0]}
        <span className="navbar__logo-bracket">/&gt;</span>
      </a>

      <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
        {navLinks.map((link, i) => (
          <motion.button
            key={link.id}
            type="button"
            className="navbar__link"
            onClick={() => scrollTo(link.id)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            whileHover={{ color: 'var(--accent)' }}
          >
            <span className="navbar__link-num">0{i + 1}.</span>
            {link.label}
          </motion.button>
        ))}
      </nav>

      <motion.a
        href="#contact"
        className="navbar__cta"
        whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(0, 255, 136, 0.35)' }}
        whileTap={{ scale: 0.98 }}
        onClick={(e) => {
          e.preventDefault()
          scrollTo('contact')
        }}
      >
        Vamos conversar
      </motion.a>

      <button
        type="button"
        className="navbar__burger"
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
    </motion.header>
  )
}
