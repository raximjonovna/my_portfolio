import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useData } from '../context/DataContext'
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const { t } = useTranslation()
  const { contact = {} } = useData()

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState(null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}

    if (!form.name.trim()) e.name = true
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = true
    if (!form.message.trim() || form.message.trim().length < 10) e.message = true

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) return

    setStatus('notConfigured')
  }

 const telegramLink = contact?.telegram
  ? contact.telegram.startsWith('http')
    ? contact.telegram
    : `https://t.me/${contact.telegram.replace(/^@/, '')}`
  : ''
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">{t('contact.title')}</h2>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
           {contact?.email && (
  <a href={`mailto:${contact.email}`} className="contact-item">
    <Mail size={20} />
    <span>{contact.email}</span>
  </a>
)}

            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="contact-item">
                <Phone size={20} />
                <span>{contact.phone}</span>
              </a>
            )}

            {contact.telegram && (
              <a
                href={telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <MessageCircle size={20} />
                <span>{contact.telegram}</span>
              </a>
            )}

            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
            )}

            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
            )}

            {contact.location && (
              <div className="contact-item">
                <MapPin size={20} />
                <span>{contact.location}</span>
              </div>
            )}

            {!contact.email &&
              !contact.phone &&
              !contact.telegram &&
              !contact.github &&
              !contact.linkedin && (
                <p className="contact-empty">{t('contact.empty')}</p>
              )}
          </motion.div>

          <motion.form
            className="contact-form card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="form-group">
              <label>{t('contact.name')}</label>
              <input
                type="text"
                value={form.name}
                onChange={e => {
                  setForm({ ...form, name: e.target.value })
                  setErrors({ ...errors, name: false })
                }}
                className={errors.name ? 'error' : ''}
              />
            </div>

            <div className="form-group">
              <label>{t('contact.email')}</label>
              <input
                type="email"
                value={form.email}
                onChange={e => {
                  setForm({ ...form, email: e.target.value })
                  setErrors({ ...errors, email: false })
                }}
                className={errors.email ? 'error' : ''}
              />
            </div>

            <div className="form-group">
              <label>{t('contact.message')}</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={e => {
                  setForm({ ...form, message: e.target.value })
                  setErrors({ ...errors, message: false })
                }}
                className={errors.message ? 'error' : ''}
              />
            </div>

            {status === 'notConfigured' && (
              <p className="form-status warning">
                {t('contact.notConfigured')}
              </p>
            )}

            {status === 'success' && (
              <p className="form-status success">
                {t('contact.success')}
              </p>
            )}

            <button type="submit" className="btn btn-primary">
              <Send size={18} />
              {t('contact.send')}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
