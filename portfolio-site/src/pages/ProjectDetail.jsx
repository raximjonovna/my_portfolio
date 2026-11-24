import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useData } from '../context/DataContext'
import { ArrowLeft, ExternalLink, Github, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'
import './ProjectDetail.css'

const getLocalText = (value, lang, fallback = '') => {
  if (!value) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'object') {
    return value[lang] || value.uz || value.en || value.ru || fallback
  }
  return String(value)
}

export default function ProjectDetail() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { projects } = useData()
  const lang = i18n.language?.slice(0, 2) || 'uz'

  const project = projects.find(p => String(p.id) === String(id))

  if (!project) {
    return (
      <div className="project-detail-page">
        <div className="container">
          <Link to="/projects" className="back-link">
            <ArrowLeft size={18} /> Back to projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="detail-content"
          >
            <h1>Project not found</h1>
          </motion.div>
        </div>
      </div>
    )
  }

  const name = getLocalText(project.name, lang, 'Project')
  const fullDesc = getLocalText(project.fullDesc, lang, getLocalText(project.shortDesc, lang, ''))
  const created = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString()
    : ''
  const launched = project.launchedAt
    ? new Date(project.launchedAt).toLocaleDateString()
    : ''

  return (
    <div className="project-detail-page">
      <div className="container">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={18} /> Back to projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="detail-content"
        >
          <div className="detail-image">
            {project.image ? (
              <img src={project.image} alt={name} />
            ) : (
              <div className="detail-placeholder">{name.charAt(0)}</div>
            )}
          </div>

          <div className="detail-info">
            <span className={`status-badge ${project.status || 'active'}`}>
              {t(`projects.status.${project.status || 'active'}`)}
            </span>

            <h1>{name}</h1>
            <p className="detail-desc">{fullDesc}</p>

            <div className="detail-meta">
              {created && (
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>Created: {created}</span>
                </div>
              )}
              {launched && (
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>Launched: {launched}</span>
                </div>
              )}
            </div>

            <div className="project-techs">
              {(project.technologies || []).map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="detail-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={18} /> {t('projects.liveDemo')}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={18} /> {t('projects.github')}
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}