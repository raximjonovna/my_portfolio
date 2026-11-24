import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { Monitor, AppWindow, Layout, LayoutDashboard, RefreshCw, Paintbrush, Plug } from 'lucide-react'
import './Services.css'

const iconMap = {
  Monitor, AppWindow, Layout, LayoutDashboard, RefreshCw, Paintbrush, Plug
}

const getLocalText = (value, lang, fallback = '') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'object') {
    return value[lang] || value.uz || value.en || value.ru || fallback
  }
  return String(value)
}

export default function Services() {
  const { t, i18n } = useTranslation()
  const { services = [] } = useData()
  const lang = i18n.language?.slice(0, 2) || 'uz'

  return (
    <section id="services" className="section services">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title">{t('services.title')}</h2>
          <p className="section-subtitle">{t('services.subtitle')}</p>
        </motion.div>

        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || Monitor
            const title = getLocalText(s.title, lang)
            const desc = getLocalText(s.description, lang)
            return (
              <motion.div
                key={s.id}
                className="card service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="service-icon">
                  <Icon size={26} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}