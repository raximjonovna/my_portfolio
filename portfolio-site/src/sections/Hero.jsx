import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download } from 'lucide-react'
import { useData } from '../context/DataContext'
import './Hero.css'

export default function Hero() {
  const { t } = useTranslation()
  const { profile } = useData()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="container hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="hero-greeting">{t('hero.greeting')}</p>
          <h1 className="hero-name">{profile.fullName || t('hero.name')}</h1>
          <h2 className="hero-role text-gradient">{profile.role || t('hero.role')}</h2>
          <p className="hero-desc">{t('hero.description')}</p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              {t('hero.viewProjects')}
              <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => scrollTo('contact')}>
              <Mail size={18} />
              {t('hero.contactMe')}
            </button>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className="btn btn-secondary">
                <Download size={18} />
                {t('hero.downloadCV')}
              </a>
            ) : null}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="avatar-ring">
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.fullName} className="avatar-img" />
            ) : (
              <div className="avatar-placeholder">
                <span>{(profile.fullName || 'E').charAt(0)}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}