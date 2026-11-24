import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { Link } from 'react-router-dom'
import { ExternalLink, Github, Search } from 'lucide-react'
import './Projects.css'

const getLocalText = (value, lang, fallback = '') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'object') {
    return value[lang] || value.uz || value.en || value.ru || fallback
  }
  return String(value)
}

export default function Projects() {
  const { t, i18n } = useTranslation()
  const { projects } = useData()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const lang = i18n.language?.slice(0, 2) || 'uz'

  const allTechs = useMemo(() => {
    const set = new Set()
    projects.forEach(p => (p.technologies || []).forEach(t => set.add(t)))
    return ['all', ...Array.from(set)]
  }, [projects])

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const name = getLocalText(p.name, lang).toLowerCase()
      const matchSearch = !search || name.includes(search.toLowerCase())
      const matchFilter = filter === 'all' || (p.technologies || []).includes(filter)
      return matchSearch && matchFilter
    })
  }, [projects, search, filter, lang])

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title">{t('projects.title')}</h2>
          <p className="section-subtitle">{t('projects.subtitle')}</p>
        </motion.div>

        <div className="projects-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder={t('projects.search')}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-chips">
            {allTechs.map(tech => (
              <button
                key={tech}
                className={`chip ${filter === tech ? 'active' : ''}`}
                onClick={() => setFilter(tech)}
              >
                {tech === 'all' ? t('projects.all') : tech}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="no-projects">{t('projects.noProjects')}</p>
        ) : (
          <div className="projects-grid">
            {filtered.map((p, i) => {
              const name = getLocalText(p.name, lang, 'Project')
              const short = getLocalText(p.shortDesc, lang)
              return (
                <motion.div
                  key={p.id}
                  className="card project-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="project-img">
                    {p.image ? (
                      <img src={p.image} alt={name} />
                    ) : (
                      <div className="project-img-placeholder">{name.charAt(0)}</div>
                    )}
                    <span className={`status-badge ${p.status || 'active'}`}>
                      {t(`projects.status.${p.status || 'active'}`)}
                    </span>
                  </div>
                  <div className="project-body">
                    <h3>{name}</h3>
                    <p>{short}</p>
                    <div className="project-techs">
                      {(p.technologies || []).map(tech => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <Link to={`/projects/${p.id}`} className="btn btn-secondary btn-sm">
                        {t('projects.viewDetails')}
                      </Link>
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="icon-link">
                          <ExternalLink size={18} />
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-link">
                          <Github size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}