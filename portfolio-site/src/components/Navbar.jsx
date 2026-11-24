
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon, Globe } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const langs = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' }
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', onScroll)
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setLangOpen(false)
  }, [location.pathname])

  const goToPage = (path) => {
    setOpen(false)
    setLangOpen(false)
    navigate(path)
  }

  const changeLang = (code) => {
    i18n.changeLanguage(code)
    setLangOpen(false)
  }

  const links = [
    { id: 'home', path: '/', label: t('nav.home') },
    { id: 'about', path: '/about', label: t('nav.about') },
    { id: 'projects', path: '/projects', label: t('nav.projects') },
    { id: 'contact', path: '/contact', label: t('nav.contact') }
  ]

  const isActive = (link) => {
    if (link.path === '/') {
      return location.pathname === '/'
    }

    return location.pathname === link.path ||
      (link.path === '/projects' &&
        location.pathname.startsWith('/projects/'))
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">

        <button
          className="logo"
          onClick={() => goToPage('/')}
        >
          <span className="logo-text">
            My<span className="text-gradient">Site</span>
          </span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${isActive(link) ? 'active' : ''}`}
              onClick={() => goToPage(link.path)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">

          <div className="lang-switcher">
            <button
              className="icon-btn"
              onClick={() => setLangOpen(!langOpen)}
              aria-label="Select language"
            >
              <Globe size={18} />
              <span>
                {(i18n.language || 'uz').toUpperCase().slice(0, 2)}
              </span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="lang-dropdown"
                >
                  {langs.map((lang) => (
                    <button
                      key={lang.code}
                      className={
                        i18n.language === lang.code ? 'active' : ''
                      }
                      onClick={() => changeLang(lang.code)}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <button
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>
    </header>
  )
}
