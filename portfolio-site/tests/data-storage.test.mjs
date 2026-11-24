import test from 'node:test'
import assert from 'node:assert/strict'

import { readStoredData, normalizeProjects } from '../src/context/dataStorage.js'

test('normalizeProjects keeps valid project entries intact and does not erase other saved projects', () => {
  const projects = normalizeProjects([
    {
      id: 'p-1',
      name: { uz: 'Loyiha', en: 'Project', ru: 'Проект' },
      shortDesc: { uz: 'Qisqa', en: 'Short', ru: 'Коротко' },
      fullDesc: { uz: 'Batafsil', en: 'Details', ru: 'Детали' },
      image: '',
      status: 'active',
      technologies: ['React', 'Vite'],
      liveUrl: 'https://demo.example',
      githubUrl: 'https://github.com/example',
      createdAt: '2025-01-01',
      launchedAt: '2025-02-01'
    }
  ])

  assert.ok(projects.length >= 1)
  const matched = projects.find((project) => project.id === 'p-1')
  assert.ok(matched)
  assert.equal(matched.name.uz, 'Loyiha')
  assert.deepEqual(matched.technologies, ['React', 'Vite'])
})

test('readStoredData restores saved projects and keeps default values when data is partial', () => {
  const storage = {
    getItem: () => JSON.stringify({
      profile: { fullName: 'Ali Vali' },
      projects: [{
        id: 'saved-1',
        name: { uz: 'Yangi loyiha', en: 'New Project', ru: 'Новый проект' },
        status: 'completed',
        technologies: ['React'],
        createdAt: '2025-03-01',
        launchedAt: '2025-04-01'
      }]
    })
  }

  const saved = readStoredData(storage)

  assert.equal(saved.profile.fullName, 'Ali Vali')
  assert.ok(saved.projects.length >= 1)
  const matched = saved.projects.find((project) => project.id === 'saved-1')
  assert.ok(matched)
  assert.equal(matched.name.uz, 'Yangi loyiha')
  assert.equal(matched.status, 'completed')
  assert.ok(Array.isArray(saved.skills))
})

test('normalizeProjects accepts a single saved project object and keeps the project visible', () => {
  const projects = normalizeProjects({
    id: 'rentify-1',
    name: 'Rentify',
    status: 'active',
    technologies: ['React', 'Node'],
    shortDesc: 'Rental platform',
    fullDesc: 'Rental platform details',
    githubUrl: 'https://github.com/example/rentify'
  })

  assert.equal(projects.length, 1)
  assert.equal(projects[0].name.en, 'Rentify')
  assert.equal(projects[0].status, 'active')
  assert.equal(projects[0].technologies[0], 'React')
})

test('normalizeProjects strips placeholder demo URLs and keeps the project visible without a broken live button', () => {
  const projects = normalizeProjects([
    {
      id: 'placeholder-url-project',
      name: { uz: 'Demo loyihasi', en: 'Demo project', ru: 'Демо проект' },
      shortDesc: { uz: 'Qisqa', en: 'Short', ru: 'Коротко' },
      fullDesc: { uz: 'Batafsil', en: 'Details', ru: 'Детали' },
      status: 'active',
      technologies: ['React'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/demo',
      createdAt: '2025-01-01',
      launchedAt: '2025-02-01'
    }
  ])

  const project = projects.find((item) => item.id === 'placeholder-url-project')
  assert.ok(project)
  assert.equal(project.liveUrl, '')
  assert.equal(project.githubUrl, 'https://github.com/example/demo')
})

test('normalizeProjects falls back to default projects when the saved list is empty', () => {
  const projects = normalizeProjects([])

  assert.ok(Array.isArray(projects))
  assert.ok(projects.length > 0)
  assert.equal(projects[0].name.en, 'Sweet Bakery')
})
