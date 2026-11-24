import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { Calendar, User, Target, Rocket } from 'lucide-react'
import './About.css'

const getLocalText = (value, lang, fallback = '') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'object') {
    return value[lang] || value.uz || value.en || value.ru || fallback
  }
  return String(value)
}

export default function About() {
  const { t, i18n } = useTranslation()
  const { profile } = useData()
  const lang = i18n.language?.slice(0, 2) || 'uz'

  const aboutText = getLocalText(profile.aboutText, lang, t('about.aboutText'))
  const goalsText = getLocalText(profile.goals, lang, t('about.goalsText'))
  const futureText = getLocalText(profile.future, lang, t('about.futureText'))

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">{t('about.title')}</h2>
          <p className="section-subtitle">{t('about.subtitle')}</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-card main-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="about-header">
              <div className="about-avatar">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.fullName} />
                ) : (
                  <span>{(profile.fullName || 'E').charAt(0)}</span>
                )}
              </div>
              <div>
                <h3>{profile.fullName}</h3>
                <p className="text-gradient">{profile.role}</p>
              </div>
            </div>
            <p className="about-text">{aboutText}</p>
          </motion.div>

          <div className="about-meta">
            <motion.div className="card meta-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <User size={22} className="meta-icon" />
              <div>
                <span className="meta-label">{t('about.age')}</span>
                <strong>{profile.age} {t('about.years')}</strong>
              </div>
            </motion.div>
            <motion.div className="card meta-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <Calendar size={22} className="meta-icon" />
              <div>
                <span className="meta-label">{t('about.started')}</span>
                <strong>{profile.startedYear}</strong>
              </div>
            </motion.div>
            <motion.div className="card meta-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}>
              <Target size={22} className="meta-icon" />
              <div>
                <span className="meta-label">{t('about.goals')}</span>
                <p>{goalsText}</p>
              </div>
            </motion.div>
            <motion.div className="card meta-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <Rocket size={22} className="meta-icon" />
              <div>
                <span className="meta-label">{t('about.future')}</span>
                <p>{futureText}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}