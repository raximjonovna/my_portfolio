import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { Code2, Palette, FileCode, Atom } from 'lucide-react'
import './Skills.css'

const iconMap = {
  Code2, Palette, FileCode, Atom
}

export default function Skills() {
  const { t, i18n } = useTranslation()
  const { skills } = useData()
  const lang = i18n.language?.slice(0, 2) || 'uz'

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title">{t('skills.title')}</h2>
          <p className="section-subtitle">{t('skills.subtitle')}</p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Code2
            const desc = skill.description?.[lang] || skill.description?.uz || ''
            return (
              <motion.div
                key={skill.id}
                className="card skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="skill-icon">
                  <Icon size={28} />
                </div>
                <h3>{skill.name}</h3>
                <p className="skill-desc">{desc}</p>
                <div className="skill-progress">
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                    />
                  </div>
                  <span className="progress-value">{skill.level}%</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}