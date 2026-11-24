import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import './Experience.css'

const getLocalText = (value, lang, fallback = '') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'object') {
    return value[lang] || value.uz || value.en || value.ru || fallback
  }
  return String(value)
}

export default function Experience() {
  const { t, i18n } = useTranslation()
  const { experience = [] } = useData()
  const lang = i18n.language?.slice(0, 2) || 'uz'

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title">{t('experience.title')}</h2>
          <p className="section-subtitle">{t('experience.subtitle')}</p>
        </motion.div>

        <div className="timeline">
          {experience.map((item, i) => {
            const title = getLocalText(item.title, lang)
            const desc = getLocalText(item.description, lang)
            return (
              <motion.div
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="timeline-dot" />
                <div className="card timeline-card">
                  <span className="timeline-year">{item.year}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}