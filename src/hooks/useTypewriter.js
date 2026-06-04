import { useEffect, useState } from 'react'

export function useTypewriter(words, typingSpeed = 80, pauseMs = 2000) {
  const [display, setDisplay] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setCharIndex((c) => c + 1)
        setDisplay(current.slice(0, charIndex + 1))
      }, typingSpeed)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseMs)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setCharIndex((c) => c - 1)
        setDisplay(current.slice(0, charIndex - 1))
      }, typingSpeed / 2)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [words, wordIndex, charIndex, deleting, typingSpeed, pauseMs])

  return display
}
