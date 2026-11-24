import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { FolderKanban, Code2, CheckCircle, PlayCircle, Calendar } from 'lucide-react'
import './Stats.css'

export default function Stats() {
  const { t } = useTranslation()
  const { stats } = useData()

  const items = [
    { icon: FolderKanban, value: stats.projects, label: t('stats.projects') },
    { icon: Code2, value: stats.technologies, label: t('stats.technologies') },
    { icon: CheckCircle, value: stats.completed, label: t('stats.completed') },
    { icon: PlayCircle, value: stats.active, label: t('stats.active') },
    { icon: Calendar, value: stats.years || '<1', label: t('stats.years') }
  ]

  return (
    <section className="section stats-section">
      <div className="container">
        <div className="stats-grid">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <item.icon size={28} className="stat-icon" />
              <span className="stat-value">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}