import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext'
import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const { t } = useTranslation()
  const { contact, profile } = useData()

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-text">My<span className="text-gradient">Site</span></span>
          <p>{t('footer.description')}</p>
        </div>

        <div className="footer-links">
          <button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>{t('nav.home')}</button>
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>{t('nav.about')}</button>
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>{t('nav.projects')}</button>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{t('nav.contact')}</button>
        </div>

        <div className="footer-social">
          {contact.github && (
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a>
          )}
          {contact.linkedin && (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          )}
          {contact.telegram && (
            <a href={contact.telegram.startsWith('http') ? contact.telegram : `https://t.me/${contact.telegram.replace('@','')}`} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><MessageCircle size={20} /></a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={20} /></a>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} {profile.fullName || 'Ezoza Raximjonovna'}. {t('footer.rights')}</p>
          <button className="back-top" onClick={scrollTop} aria-label={t('footer.backToTop')}>
            <ArrowUp size={18} />
            {t('footer.backToTop')}
          </button>
        </div>
      </div>

      <div className="resume-download">
        <a
          href="/Ezoza_Raximjonovna_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="resume-download-link resume-view-link"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.577 3.01 9.964 7.178a1.012 1.012 0 010 .644C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.577-3.01-9.964-7.178z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Ko'rish
        </a>
        <a
          href="/Ezoza_Raximjonovna_Resume.pdf"
          download="Ezoza_Raximjonovna_Resume.pdf"
          className="resume-download-link resume-download-link-btn"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Yuklab olish
        </a>
      </div>
    </footer>
  )
}
