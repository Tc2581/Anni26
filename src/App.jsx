import { useState, useEffect, useRef } from 'react'
import Landing from './components/Landing'
import Letter from './components/Letter'
import PolaroidWall from './components/PolaroidWall'
import Crossword from './components/Crossword'
import Platformer from './components/Platformer'
import WhackAMole from './components/WhackAMole'
import PixelArt from './components/PixelArt'
import MemoryGame from './components/MemoryGame'
import JarOfLove from './components/JarOfLove'
import MakeAWish from './components/MakeAWish'
import LoveNoteVideo from './components/LoveNoteVideo'

const navItems = [
  { id: 'landing', emoji: '🏠', label: 'Home' },
  { id: 'letter', emoji: '💌', label: 'Letter' },
  { id: 'polaroid', emoji: '📸', label: 'Photos' },
  { id: 'crossword', emoji: '🧩', label: 'Crossword' },
  { id: 'platformer', emoji: '🎮', label: 'Platformer' },
  { id: 'whackamole', emoji: '🎯', label: 'Catch' },
  { id: 'pixelart', emoji: '🎨', label: 'Paint' },
  { id: 'memory', emoji: '🧠', label: 'Memory' },
  { id: 'jar', emoji: '🫙', label: 'Love Jar' },
  { id: 'wish', emoji: '🌟', label: 'Wish' },
  { id: 'video', emoji: '🎥', label: 'Surprise' },
]

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    padding: '10px 10px 8px',
    background: 'rgba(255, 248, 240, 0.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '2px solid rgba(244, 143, 177, 0.3)',
    transition: 'transform 0.3s ease',
    overflowX: 'auto',
    overflowY: 'hidden',
    gap: '2px',
  },
  navHidden: {
    transform: 'translateY(-100%)',
  },
  navBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '4px 10px',
    borderRadius: '12px',
    transition: 'all 0.2s ease',
    minWidth: '52px',
    flexShrink: 0,
  },
  navBtnActive: {
    background: 'rgba(244, 143, 177, 0.25)',
  },
  navEmoji: {
    fontSize: '1.3rem',
    lineHeight: 1.2,
  },
  navLabel: {
    fontSize: '0.6rem',
    fontFamily: "'Quicksand', sans-serif",
    fontWeight: 600,
    color: '#4a3347',
    marginTop: '1px',
    whiteSpace: 'nowrap',
  },
  section: {
    scrollMarginTop: '70px',
  },
  footer: {
    textAlign: 'center',
    padding: '40px 20px',
    background: 'linear-gradient(180deg, #fff8f0 0%, #fce4ec 100%)',
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.5rem',
    color: '#e91e63',
  },
  musicBtn: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    zIndex: 999,
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '2px solid #f48fb1',
    background: 'rgba(255, 248, 240, 0.9)',
    backdropFilter: 'blur(8px)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    boxShadow: '0 4px 16px rgba(233, 30, 99, 0.15)',
    transition: 'all 0.2s ease',
  },
  progressBar: {
    position: 'fixed',
    top: 0,
    left: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #f48fb1, #ce93d8, #f48fb1)',
    zIndex: 1001,
    transition: 'width 0.1s linear',
  },
}

function App() {
  const [activeSection, setActiveSection] = useState('landing')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showNav, setShowNav] = useState(true)
  const lastScrollYRef = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(progress)

      // Auto-hide nav on scroll down, show on scroll up
      if (scrollTop > lastScrollYRef.current && scrollTop > 100) {
        setShowNav(false)
      } else {
        setShowNav(true)
      }
      lastScrollYRef.current = scrollTop

      // Update active section
      const sections = navItems.map(item => ({
        id: item.id,
        el: document.getElementById(item.id),
      })).filter(s => s.el)

      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = sections[i].el.getBoundingClientRect()
        if (rect.top <= 150) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Progress bar */}
      <div style={{ ...styles.progressBar, width: `${scrollProgress}%` }} />

      {/* Navigation */}
      <nav style={{ ...styles.nav, ...(showNav ? {} : styles.navHidden) }}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            style={{
              ...styles.navBtn,
              ...(activeSection === item.id ? styles.navBtnActive : {}),
            }}
            aria-label={`Go to ${item.label}`}
          >
            <span style={styles.navEmoji}>{item.emoji}</span>
            <span style={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Sections */}
      <div id="landing" style={styles.section}>
        <Landing />
      </div>
      <div id="letter" style={styles.section}>
        <Letter />
      </div>
      <div id="polaroid" style={styles.section}>
        <PolaroidWall />
      </div>
      <div id="crossword" style={styles.section}>
        <Crossword />
      </div>
      <div id="platformer" style={styles.section}>
        <Platformer />
      </div>
      <div id="whackamole" style={styles.section}>
        <WhackAMole />
      </div>
      <div id="pixelart" style={styles.section}>
        <PixelArt />
      </div>
      <div id="memory" style={styles.section}>
        <MemoryGame />
      </div>
      <div id="jar" style={styles.section}>
        <JarOfLove />
      </div>
      <div id="wish" style={styles.section}>
        <MakeAWish />
      </div>
      <div id="video" style={styles.section}>
        <LoveNoteVideo />
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>Made with all my love, for you 💕</p>
        
      </footer>
    </>
  )
}

export default App
