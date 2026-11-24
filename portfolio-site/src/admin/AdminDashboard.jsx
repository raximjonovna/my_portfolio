import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import {
  LayoutDashboard, User, Code2, FolderKanban, Briefcase, Wrench,
  Mail, Settings, LogOut, Plus, Trash2, Save
} from 'lucide-react'
import './Admin.css'

const TABS = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'dashboard' },
  { id: 'profile', icon: User, label: 'profile' },
  { id: 'skills', icon: Code2, label: 'skills' },
  { id: 'projects', icon: FolderKanban, label: 'projects' },
  { id: 'experience', icon: Briefcase, label: 'experience' },
  { id: 'services', icon: Wrench, label: 'services' },
  { id: 'contact', icon: Mail, label: 'contact' },
  { id: 'settings', icon: Settings, label: 'settings' }
]

export default function AdminDashboard() {
  const { t } = useTranslation()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const data = useData()
  const [tab, setTab] = useState('dashboard')

  const handleLogout = () => {
    logout()
    navigate('/superadmin')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <span className="logo-text">My<span className="text-gradient">Site</span></span>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="sidebar-nav">
          {TABS.map(item => (
            <button
              key={item.id}
              className={`sidebar-link ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <item.icon size={18} />
              {t(`admin.${item.label}`)}
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={18} />
          {t('admin.logout')}
        </button>
      </aside>

      <main className="admin-main">
        {tab === 'dashboard' && <DashboardTab stats={data.stats} />}
        {tab === 'profile' && <ProfileTab profile={data.profile} update={data.updateProfile} />}
        {tab === 'skills' && <SkillsTab skills={data.skills} update={data.updateSkills} />}
        {tab === 'projects' && <ProjectsTab projects={data.projects} update={data.updateProjects} />}
        {tab === 'experience' && <ExperienceTab experience={data.experience} update={data.updateExperience} />}
        {tab === 'services' && <ServicesTab services={data.services} update={data.updateServices} />}
        {tab === 'contact' && <ContactTab contact={data.contact} update={data.updateContact} />}
        {tab === 'settings' && <SettingsTab />}
      </main>
    </div>
  )
}

function DashboardTab({ stats }) {
  const { t } = useTranslation()
  return (
    <div>
      <h1>{t('admin.dashboard')}</h1>
      <div className="admin-stats">
        <div className="admin-stat"><span>{stats.projects}</span><small>{t('stats.projects')}</small></div>
        <div className="admin-stat"><span>{stats.technologies}</span><small>{t('stats.technologies')}</small></div>
        <div className="admin-stat"><span>{stats.completed}</span><small>{t('stats.completed')}</small></div>
        <div className="admin-stat"><span>{stats.active}</span><small>{t('stats.active')}</small></div>
      </div>
    </div>
  )
}

function ProfileTab({ profile, update }) {
  const { t } = useTranslation()
  const [form, setForm] = useState({ ...profile })

  const save = () => {
    update(form)
    alert('Saved!')
  }

  return (
    <div>
      <h1>{t('admin.profile')}</h1>
      <div className="admin-form">
        <div className="form-group">
          <label>Full Name</label>
          <input value={form.fullName || ''} onChange={e => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Age</label>
            <input type="number" value={form.age || ''} onChange={e => setForm({ ...form, age: +e.target.value })} />
          </div>
          <div className="form-group">
            <label>Started Year</label>
            <input type="number" value={form.startedYear || ''} onChange={e => setForm({ ...form, startedYear: +e.target.value })} />
          </div>
        </div>
        <div className="form-group">
          <label>Role</label>
          <input value={form.role || ''} onChange={e => setForm({ ...form, role: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Avatar URL</label>
          <input value={form.avatar || ''} onChange={e => setForm({ ...form, avatar: e.target.value })} placeholder="https://..." />
        </div>
        <div className="form-group">
          <label>CV URL</label>
          <input value={form.cvUrl || ''} onChange={e => setForm({ ...form, cvUrl: e.target.value })} placeholder="https://..." />
        </div>
        <div className="form-group">
          <label>About (UZ)</label>
          <textarea rows={3} value={form.aboutText?.uz || ''} onChange={e => setForm({ ...form, aboutText: { ...form.aboutText, uz: e.target.value } })} />
        </div>
        <div className="form-group">
          <label>About (EN)</label>
          <textarea rows={3} value={form.aboutText?.en || ''} onChange={e => setForm({ ...form, aboutText: { ...form.aboutText, en: e.target.value } })} />
        </div>
        <div className="form-group">
          <label>About (RU)</label>
          <textarea rows={3} value={form.aboutText?.ru || ''} onChange={e => setForm({ ...form, aboutText: { ...form.aboutText, ru: e.target.value } })} />
        </div>
        <button className="btn btn-primary" onClick={save}><Save size={16} /> {t('admin.save')}</button>
      </div>
    </div>
  )
}

function SkillsTab({ skills, update }) {
  const { t } = useTranslation()
  const [list, setList] = useState([...skills])

  const add = () => {
    setList([...list, { id: Date.now().toString(), name: 'New Skill', icon: 'Code2', level: 50, description: { uz: '', en: '', ru: '' } }])
  }

  const remove = (id) => setList(list.filter(s => s.id !== id))
  const change = (id, field, value) => {
    setList(list.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const save = () => {
    update(list)
    alert('Saved!')
  }

  return (
    <div>
      <div className="admin-header-row">
        <h1>{t('admin.skills')}</h1>
        <button className="btn btn-secondary" onClick={add}><Plus size={16} /> {t('admin.add')}</button>
      </div>
      {list.map(s => (
        <div key={s.id} className="admin-item-card">
          <input value={s.name} onChange={e => change(s.id, 'name', e.target.value)} placeholder="Name" />
          <input type="number" value={s.level} onChange={e => change(s.id, 'level', +e.target.value)} min={0} max={100} style={{ width: 80 }} />
          <input value={s.icon} onChange={e => change(s.id, 'icon', e.target.value)} placeholder="Icon" style={{ width: 100 }} />
          <button className="btn-icon danger" onClick={() => remove(s.id)}><Trash2 size={16} /></button>
        </div>
      ))}
      <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}><Save size={16} /> {t('admin.save')}</button>
    </div>
  )
}

function ProjectsTab({ projects, update }) {
  const { t } = useTranslation()
  const [list, setList] = useState(() => projects.map(p => ({ ...p })))

  const add = () => {
    const newP = {
      id: Date.now().toString(),
      name: { uz: 'Yangi loyiha', en: 'New Project', ru: 'Новый проект' },
      shortDesc: { uz: '', en: '', ru: '' },
      fullDesc: { uz: '', en: '', ru: '' },
      technologies: ['React'],
      status: 'active',
      createdAt: new Date().toISOString().slice(0, 10),
      launchedAt: '',
      githubUrl: '',
      liveUrl: '',
      image: ''
    }
    setList(prev => [...prev, newP])
  }

  const remove = (id) => {
    setList(prev => prev.filter(p => p.id !== id))
  }

  const updateItem = (id, field, value) => {
    setList(prev => prev.map(p =>
      String(p.id) === String(id) ? { ...p, [field]: value } : p
    ))
  }

  const save = () => {
    update(list)
    alert('Saved!')
  }

  return (
    <div>
      <div className="admin-header-row">
        <h1>{t('admin.projects')}</h1>
        <button className="btn btn-secondary" onClick={add}>
          <Plus size={16} /> {t('admin.add')}
        </button>
      </div>

      {list.map(p => (
        <div key={p.id} className="admin-item-card column">
          <div className="admin-item-row">
            <input
              value={p.name?.uz || p.name || ''}
              onChange={e => updateItem(p.id, 'name', {
                ...(typeof p.name === 'object' ? p.name : {}),
                uz: e.target.value,
                en: e.target.value,
                ru: e.target.value
              })}
              placeholder="Project name"
            />

            <select
              value={p.status || 'active'}
              onChange={e => updateItem(p.id, 'status', e.target.value)}
            >
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="paused">Paused</option>
            </select>

            <button className="btn-icon danger" onClick={() => remove(p.id)}>
              <Trash2 size={16} />
            </button>
          </div>

          <input
            value={(p.technologies || []).join(', ')}
            onChange={e => updateItem(
              p.id,
              'technologies',
              e.target.value.split(',').map(s => s.trim()).filter(Boolean)
            )}
            placeholder="Technologies (comma separated)"
          />

          <input
            value={p.githubUrl || ''}
            onChange={e => updateItem(p.id, 'githubUrl', e.target.value)}
            placeholder="GitHub URL"
          />

          <input
            value={p.liveUrl || ''}
            onChange={e => updateItem(p.id, 'liveUrl', e.target.value)}
            placeholder="Live Demo URL"
          />

          <textarea
            rows={2}
            value={p.shortDesc?.uz || ''}
            onChange={e => updateItem(p.id, 'shortDesc', {
              ...(p.shortDesc || {}),
              uz: e.target.value,
              en: e.target.value,
              ru: e.target.value
            })}
            placeholder="Short description"
          />
        </div>
      ))}

      <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}>
        <Save size={16} /> {t('admin.save')}
      </button>
    </div>
  )
}


function ExperienceTab({ experience, update }) {
  const { t } = useTranslation()
  const [list, setList] = useState([...experience])

  const add = () => {
    setList([...list, { id: Date.now().toString(), year: new Date().getFullYear().toString(), title: { uz: '', en: '', ru: '' }, description: { uz: '', en: '', ru: '' } }])
  }

  const remove = (id) => setList(list.filter(e => e.id !== id))
  const change = (id, field, value) => {
    setList(list.map(e => e.id === id ? { ...e, [field]: value } : e))
  }

  const save = () => {
    update(list)
    alert('Saved!')
  }

  return (
    <div>
      <div className="admin-header-row">
        <h1>{t('admin.experience')}</h1>
        <button className="btn btn-secondary" onClick={add}><Plus size={16} /> {t('admin.add')}</button>
      </div>
      {list.map(item => (
        <div key={item.id} className="admin-item-card column">
          <div className="admin-item-row">
            <input value={item.year} onChange={e => change(item.id, 'year', e.target.value)} style={{ width: 100 }} />
            <input
              value={item.title?.uz || ''}
              onChange={e => change(item.id, 'title', { uz: e.target.value, en: e.target.value, ru: e.target.value })}
              placeholder="Title"
            />
            <button className="btn-icon danger" onClick={() => remove(item.id)}><Trash2 size={16} /></button>
          </div>
          <textarea
            rows={2}
            value={item.description?.uz || ''}
            onChange={e => change(item.id, 'description', { uz: e.target.value, en: e.target.value, ru: e.target.value })}
            placeholder="Description"
          />
        </div>
      ))}
      <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}><Save size={16} /> {t('admin.save')}</button>
    </div>
  )
}

function ServicesTab({ services, update }) {
  const { t } = useTranslation()
  const [list, setList] = useState([...services])

  const add = () => {
    setList([...list, { id: Date.now().toString(), title: { uz: 'Yangi xizmat', en: 'New Service', ru: 'Новая услуга' }, icon: 'Monitor', description: { uz: '', en: '', ru: '' } }])
  }

  const remove = (id) => setList(list.filter(s => s.id !== id))
  const change = (id, field, value) => {
    setList(list.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const save = () => {
    update(list)
    alert('Saved!')
  }

  return (
    <div>
      <div className="admin-header-row">
        <h1>{t('admin.services')}</h1>
        <button className="btn btn-secondary" onClick={add}><Plus size={16} /> {t('admin.add')}</button>
      </div>
      {list.map(s => (
        <div key={s.id} className="admin-item-card column">
          <div className="admin-item-row">
            <input
              value={s.title?.uz || ''}
              onChange={e => change(s.id, 'title', { uz: e.target.value, en: e.target.value, ru: e.target.value })}
              placeholder="Title"
            />
            <input value={s.icon || ''} onChange={e => change(s.id, 'icon', e.target.value)} placeholder="Icon" style={{ width: 120 }} />
            <button className="btn-icon danger" onClick={() => remove(s.id)}><Trash2 size={16} /></button>
          </div>
          <textarea
            rows={2}
            value={s.description?.uz || ''}
            onChange={e => change(s.id, 'description', { uz: e.target.value, en: e.target.value, ru: e.target.value })}
            placeholder="Description"
          />
        </div>
      ))}
      <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}><Save size={16} /> {t('admin.save')}</button>
    </div>
  )
}
function ContactTab({ contact, update }) {
  const { t } = useTranslation()

  const [form, setForm] = useState({ ...contact })

  useEffect(() => {
    setForm({ ...contact })
  }, [contact])

  const save = () => {
    update(form)
    alert('Saved!')
  }

  return (
    <div>
      <h1>{t('admin.contact')}</h1>

      <div className="admin-form">
        {['phone', 'email', 'telegram', 'github', 'linkedin', 'location'].map(key => (
          <div className="form-group" key={key}>
            <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>

            <input
              value={form[key] || ''}
              onChange={e => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}

        <button className="btn btn-primary" onClick={save}>
          <Save size={16} /> {t('admin.save')}
        </button>
      </div>
    </div>
  )
}

function SettingsTab() {
  return (
    <div>
      <h1>Settings</h1>
      <p style={{ color: 'var(--text-secondary)', marginTop: 16 }}>
        To connect Supabase: create a project at supabase.com, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env, then update the services layer.
      </p>
    </div>
  )
}