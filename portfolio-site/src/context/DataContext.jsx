
import { createContext, useContext, useState, useEffect } from 'react'
import {
  STORAGE_KEY,
  defaultContact,
  defaultProfile,
  defaultSkills,
  defaultProjects,
  defaultExperience,
  defaultServices,
  defaultStats,
  normalizeLangObject,
  normalizeProjects,
  readStoredData
} from './dataStorage'

const DataContext = createContext(null)

function loadData() {
  return readStoredData(
    typeof window !== 'undefined' ? window.localStorage : undefined
  )
}

export function DataProvider({ children }) {
  const [initialData] = useState(loadData)

  const [profile, setProfile] = useState(() => ({
    ...defaultProfile,
    ...(initialData.profile || {}),
    aboutText: normalizeLangObject(
      initialData.profile?.aboutText,
      defaultProfile.aboutText
    ),
    goals: normalizeLangObject(
      initialData.profile?.goals,
      defaultProfile.goals
    ),
    future: normalizeLangObject(
      initialData.profile?.future,
      defaultProfile.future
    )
  }))

  const [projects, setProjects] = useState(
    () => normalizeProjects(initialData.projects)
  )

  const [skills, setSkills] = useState(
    () => Array.isArray(initialData.skills)
      ? initialData.skills
      : [...defaultSkills]
  )

  const [experience, setExperience] = useState(
    () => Array.isArray(initialData.experience)
      ? initialData.experience
      : [...defaultExperience]
  )

  const [services, setServices] = useState(
    () => Array.isArray(initialData.services)
      ? initialData.services
      : [...defaultServices]
  )

  const [contact, setContact] = useState(() => ({
    ...defaultContact,
    ...(initialData.contact || {})
  }))

  const [stats, setStats] = useState(() => ({
    ...defaultStats,
    ...(initialData.stats || {})
  }))

  const [isDemo, setIsDemo] = useState(
    () => initialData.isDemo ?? false
  )

  useEffect(() => {
    const data = {
      profile,
      projects,
      skills,
      experience,
      services,
      contact,
      stats,
      isDemo
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Ma’lumotlarni saqlashda xatolik:', error)
    }
  }, [
    profile,
    projects,
    skills,
    experience,
    services,
    contact,
    stats,
    isDemo
  ])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const syncFromStorage = (event) => {
      if (event?.key && event.key !== STORAGE_KEY) return

      const next = loadData()

      setProfile({
        ...defaultProfile,
        ...(next.profile || {}),
        aboutText: normalizeLangObject(
          next.profile?.aboutText,
          defaultProfile.aboutText
        ),
        goals: normalizeLangObject(
          next.profile?.goals,
          defaultProfile.goals
        ),
        future: normalizeLangObject(
          next.profile?.future,
          defaultProfile.future
        )
      })

      setProjects(normalizeProjects(next.projects))
      setSkills(Array.isArray(next.skills) ? next.skills : [...defaultSkills])
      setExperience(Array.isArray(next.experience) ? next.experience : [...defaultExperience])
      setServices(Array.isArray(next.services) ? next.services : [...defaultServices])
      setContact({ ...defaultContact, ...(next.contact || {}) })
      setStats({ ...defaultStats, ...(next.stats || {}) })
      setIsDemo(Boolean(next.isDemo ?? false))
    }

    window.addEventListener('storage', syncFromStorage)

    return () => {
      window.removeEventListener('storage', syncFromStorage)
    }
  }, [])

  const updateProfile = (nextProfile) => {
    setProfile(prev => ({
      ...prev,
      ...nextProfile,
      aboutText: normalizeLangObject({
        ...prev.aboutText,
        ...(nextProfile.aboutText || {})
      }, prev.aboutText || defaultProfile.aboutText),
      goals: normalizeLangObject({
        ...prev.goals,
        ...(nextProfile.goals || {})
      }, prev.goals || defaultProfile.goals),
      future: normalizeLangObject({
        ...prev.future,
        ...(nextProfile.future || {})
      }, prev.future || defaultProfile.future)
    }))
  }

  const updateSkills = (nextSkills) => {
    setSkills(
      Array.isArray(nextSkills) ? nextSkills : [...defaultSkills]
    )
  }

  const updateProjects = (nextProjects) => {
    const safeProjects = normalizeProjects(nextProjects)

    setProjects(safeProjects)

    setStats(prev => ({
      ...prev,
      projects: safeProjects.length,
      active: safeProjects.filter(p => p.status === 'active').length,
      completed: safeProjects.filter(p => p.status === 'completed').length,
      technologies: new Set(
        safeProjects.flatMap(p => p.technologies || [])
      ).size
    }))
  }

  const updateExperience = (nextExperience) => {
    setExperience(
      Array.isArray(nextExperience) ? nextExperience : [...defaultExperience]
    )
  }

  const updateServices = (nextServices) => {
    setServices(
      Array.isArray(nextServices) ? nextServices : [...defaultServices]
    )
  }

  const updateContact = (nextContact) => {
    setContact(prev => ({
      ...prev,
      ...nextContact
    }))
  }

  return (
    <DataContext.Provider
      value={{
        profile,
        setProfile,
        projects,
        setProjects,
        skills,
        setSkills,
        experience,
        setExperience,
        services,
        setServices,
        contact,
        setContact,
        stats,
        setStats,
        isDemo,
        setIsDemo,
        updateProfile,
        updateSkills,
        updateProjects,
        updateExperience,
        updateServices,
        updateContact
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)

  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }

  return context
}
