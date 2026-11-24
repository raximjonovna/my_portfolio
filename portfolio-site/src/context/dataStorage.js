
export const STORAGE_KEY = 'my_site_data'

export const defaultContact = {
  phone: '',
  email: '',
  telegram: '',
  github: '',
  linkedin: '',
  location: 'Tashkent, Uzbekistan'
}

export const defaultProfile = {
  fullName: 'Ezoza Raximjonovna',
  role: 'Frontend Developer',
  avatar: '',
  cvUrl: '',
  age: 24,
  startedYear: 2025,
  aboutText: {
    uz: 'Frontend dasturchi...',
    en: 'Frontend developer...',
    ru: 'Фронтенд разработчик...'
  },
  goals: {
    uz: 'Modern va sifatli veb-ilovalar yaratish.',
    en: 'Creating modern and high-quality web applications.',
    ru: 'Создание современных и качественных веб-приложений.'
  },
  future: {
    uz: 'Kengayib, Full-Stack va AI yo‘nalishlariga kirib borish.',
    en: 'Growing into full-stack and AI-focused development.',
    ru: 'Расширение в сторону full-stack и AI-разработки.'
  }
}

export const defaultSkills = [
  {
    id: 1,
    name: 'React',
    icon: 'Atom',
    description: {
      uz: 'Zamonaviy interfeyslar yaratish',
      en: 'Building modern interfaces',
      ru: 'Создание современных интерфейсов'
    },
    level: 90
  },
  {
    id: 2,
    name: 'JavaScript',
    icon: 'Code2',
    description: {
      uz: 'Frontend dasturlash',
      en: 'Frontend programming',
      ru: 'Фронтенд программирование'
    },
    level: 85
  },
  {
    id: 3,
    name: 'CSS / Tailwind',
    icon: 'Palette',
    description: {
      uz: 'Chiroyli va moslashuvchan dizayn',
      en: 'Beautiful and responsive design',
      ru: 'Красивый и адаптивный дизайн'
    },
    level: 88
  },
  {
    id: 4,
    name: 'Vite',
    icon: 'FileCode',
    description: {
      uz: 'Tez build va development',
      en: 'Fast build and development',
      ru: 'Быстрая сборка и разработка'
    },
    level: 80
  }
]

export const defaultProjects = [
  {
    id: 'sweet-bakery',
    name: {
      uz: 'Sweet Bakery',
      en: 'Sweet Bakery',
      ru: 'Sweet Bakery'
    },
    shortDesc: {
      uz: 'Qandolat mahsulotlari uchun zamonaviy onlayn va offlayn savdo platformasi.',
      en: 'Modern e-commerce and catalog website for bakery and confectionery products.',
      ru: 'Современный каталог и сайт для кондитерских изделий и выпечки.'
    },
    fullDesc: {
      uz: 'Sweet Bakery loyihasi mahsulotlar katalogi, maxsus takliflar va foydalanuvchi qulayligi yo‘lga qo‘yilgan bo‘lib, premium taqdimotga ega.',
      en: 'Sweet Bakery is a polished storefront project with product catalog, special offers, and a user-friendly shopping experience.',
      ru: 'Sweet Bakery — это современный каталог товаров с акциями, удобным интерфейсом и эстетичным визуальным стилем.'
    },
    image: '',
    status: 'active',
    technologies: ['React', 'Vite', 'CSS'],
    liveUrl: '',
    githubUrl: '',
    createdAt: '2025-01-15',
    launchedAt: '2025-03-20'
  },
  {
    id: 'nexus-7',
    name: {
      uz: 'NEXUS-7',
      en: 'NEXUS-7',
      ru: 'NEXUS-7'
    },
    shortDesc: {
      uz: 'Texnologik mahsulotlar va zamonaviy dizayn asosida yaratilgan landing page.',
      en: 'Technology-focused landing page built around a sleek modern product presentation.',
      ru: 'Технологичная посадочная страница с современным продуктовым дизайном и презентацией.'
    },
    fullDesc: {
      uz: 'NEXUS-7 loyihasi mahsulotning afzalliklarini taqdim etish uchun ishlab chiqilgan: zamonaviy UI, rasmlari va CTA bloklari bilan kuchli brend hissi yaratilgan.',
      en: 'NEXUS-7 was designed as a product landing page with modern UI, standout visuals, and clear conversion-focused sections.',
      ru: 'NEXUS-7 создан как landing page для продвижения продукта с современным интерфейсом, визуальным акцентом и ясной структурой.'
    },
    image: '',
    status: 'active',
    technologies: ['React', 'CSS'],
    liveUrl: '',
    githubUrl: '',
    createdAt: '2025-02-10',
    launchedAt: '2025-03-05'
  },
  {
    id: 'coffee-manager',
    name: {
      uz: 'coffee manager',
      en: 'coffee manager',
      ru: 'coffee manager'
    },
    shortDesc: {
      uz: 'Kofe va bar uchun boshqaruv paneli va mijozlar bilan ishlash tizimi.',
      en: 'Coffee shop management dashboard for orders, inventory and customer flow.',
      ru: 'Панель управления кофейней для заказов, инвентаря и обработки клиентов.'
    },
    fullDesc: {
      uz: 'coffee manager loyihasi ichki menejment va xizmat ko‘rsatuvchi jarayonlarni boshqarish uchun tayyorlangan bo‘lib, foydalanuvchi tajribasi va natijalar monitoringi ustida ishlangan.',
      en: 'coffee manager is a management dashboard for coffee service operations, helping organize orders, inventory and customer flow smoothly.',
      ru: 'coffee manager разработан для управления кофейней, заказами, складом и клиентскими процессами в одном интерфейсе.'
    },
    image: '',
    status: 'active',
    technologies: ['React', 'CSS'],
    liveUrl: '',
    githubUrl: '',
    createdAt: '2025-02-11',
    launchedAt: '2025-04-01'
  },
  {
    id: 'smart-life',
    name: {
      uz: 'smart life',
      en: 'smart life',
      ru: 'smart life'
    },
    shortDesc: {
      uz: 'Smart home va kundalik hayot uchun foydali interfeyslar va xizmatlar platformasi.',
      en: 'Smart lifestyle dashboard with home automation and everyday utility features.',
      ru: 'Платформа для умного дома и повседневных сервисов в одном удобном интерфейсе.'
    },
    fullDesc: {
      uz: 'smart life loyihasi uy-joy, qulaylik va texnologik servislarni birlashtirishga qaratilgan bo‘lib, foydalanuvchi interface va smart kontrollerlar ko‘zda tutilgan.',
      en: 'smart life combines home utilities and daily digital services in a modern interface with smart automation flows.',
      ru: 'smart life объединяет сервисы умного дома и повседневной автоматизации в современном и удобном интерфейсе.'
    },
    image: '',
    status: 'active',
    technologies: ['React'],
    liveUrl: '',
    githubUrl: '',
    createdAt: '2025-03-05',
    launchedAt: '2025-04-18'
  },
  {
    id: 'portfolio-site',
    name: {
      uz: 'Portfolio site',
      en: 'Portfolio site',
      ru: 'Портфолио сайт'
    },
    shortDesc: {
      uz: 'Shaxsiy portfolio va lavha ko‘rsatadigan modern sayti.',
      en: 'Personal portfolio website showcasing projects and experience.',
      ru: 'Личное портфолио с проектами и информацией о профессиональном опыте.'
    },
    fullDesc: {
      uz: 'Portfolio site shaxsiy brend, tajriba va loyihalarini taqdim etish uchun yaratilgan, zamonaviy style va animatsiyalar bilan boyitilgan.',
      en: 'Portfolio site is a clean personal brand website for presenting experience, skills, and project work with modern styling.',
      ru: 'Portfolio site — это современный сайт-портфолио для демонстрации проектов, навыков и опыта с эстетичным дизайном.'
    },
    image: '',
    status: 'active',
    technologies: ['React', 'Vite', 'CSS'],
    liveUrl: '',
    githubUrl: '',
    createdAt: '2025-04-01',
    launchedAt: '2025-05-10'
  }
]

export const defaultExperience = [
  {
    id: 1,
    year: '2025 - Hozir',
    title: {
      uz: 'Frontend Developer',
      en: 'Frontend Developer',
      ru: 'Frontend Developer'
    },
    description: {
      uz: 'Interfeyslar va foydalanuvchi tajribasini ishlab chiqish.',
      en: 'Designing interfaces and improving user experience.',
      ru: 'Разработка интерфейсов и улучшение пользовательского опыта.'
    }
  }
]

export const defaultServices = [
  {
    id: 1,
    icon: 'Monitor',
    title: {
      uz: 'Veb-saytlar',
      en: 'Websites',
      ru: 'Веб-сайты'
    },
    description: {
      uz: 'Responsive va zamonaviy veb-saytlar ishlab chiqish.',
      en: 'Development of responsive and modern websites.',
      ru: 'Разработка адаптивных и современных веб-сайтов.'
    }
  }
]

export const defaultStats = {
  projects: 5,
  technologies: 12,
  completed: 3,
  active: 2,
  years: 1
}

export const normalizeLangObject = (value, fallback = {}) => {
  if (typeof value === 'string') {
    return {
      uz: value,
      en: value,
      ru: value
    }
  }

  if (!value || typeof value !== 'object') {
    return {
      uz: typeof fallback.uz === 'string' ? fallback.uz : '',
      en: typeof fallback.en === 'string' ? fallback.en : '',
      ru: typeof fallback.ru === 'string' ? fallback.ru : ''
    }
  }

  return {
    uz: typeof value.uz === 'string' ? value.uz : fallback.uz ?? '',
    en: typeof value.en === 'string' ? value.en : fallback.en ?? '',
    ru: typeof value.ru === 'string' ? value.ru : fallback.ru ?? ''
  }
}

const defaultProjectMap = Object.fromEntries(
  defaultProjects.map(project => [String(project.id), project])
)

const sanitizeDemoValue = value => {
  if (typeof value !== 'string') return ''

  const cleaned = value.trim()
  if (!cleaned) return ''

  const placeholderPatterns = [
    /^https?:\/\/(localhost|127\.0\.0\.1|example\.(com|net)|demo\.|your[-_]?site\.|yourdomain\.)/i,
    /example\.com/i,
    /placeholder/i,
    /demo\s*project/i,
    /your[-_]?site/i
  ]

  if (placeholderPatterns.some(pattern => pattern.test(cleaned))) {
    return ''
  }

  return cleaned
}

const hasMeaningfulProjectData = project => {
  if (!project || typeof project !== 'object') return false

  const values = [
    project?.name,
    project?.shortDesc,
    project?.fullDesc,
    project?.technologies,
    sanitizeDemoValue(project?.liveUrl),
    sanitizeDemoValue(project?.githubUrl),
    project?.createdAt,
    project?.launchedAt
  ]

  return values.some(value => {
    if (Array.isArray(value)) return value.length > 0

    if (value && typeof value === 'object') {
      return Object.values(value).some(
        entry => typeof entry === 'string' && entry.trim().length > 0
      )
    }

    return typeof value === 'string' && value.trim().length > 0
  })
}

const normalizeProjectItem = (project, index) => {
  const template = typeof project?.id === 'string'
    ? defaultProjectMap[String(project.id)]
    : undefined

  const base = template
    ? { ...template, ...project }
    : { ...(project || {}) }

  if (!hasMeaningfulProjectData(base) && !template) {
    return null
  }

  return {
    id: base?.id ?? template?.id ?? `${Date.now()}-${index}`,
    name: normalizeLangObject(base?.name ?? template?.name, {
      uz: 'Yangi loyiha',
      en: 'New Project',
      ru: 'Новый проект'
    }),
    shortDesc: normalizeLangObject(base?.shortDesc ?? template?.shortDesc, {
      uz: 'Qisqa tavsif',
      en: 'Short description',
      ru: 'Краткое описание'
    }),
    fullDesc: normalizeLangObject(base?.fullDesc ?? template?.fullDesc, {
      uz: 'To‘liq tavsif shu yerda yoziladi...',
      en: 'Full description goes here...',
      ru: 'Полное описание здесь...'
    }),
    image: typeof base?.image === 'string' ? base.image : '',
    status: typeof base?.status === 'string' ? base.status : 'active',
    technologies: Array.isArray(base?.technologies)
      ? base.technologies.filter(tech => typeof tech === 'string')
      : Array.isArray(template?.technologies)
        ? template.technologies.filter(tech => typeof tech === 'string')
        : [],
    liveUrl: sanitizeDemoValue(base?.liveUrl ?? template?.liveUrl),
    githubUrl: sanitizeDemoValue(base?.githubUrl ?? template?.githubUrl),
    createdAt: typeof base?.createdAt === 'string'
      ? base.createdAt
      : template?.createdAt || '',
    launchedAt: typeof base?.launchedAt === 'string'
      ? base.launchedAt
      : template?.launchedAt || ''
  }
}

const dedupeProjects = (projects = []) => {
  const seen = new Set()
  const result = []

  for (const [index, project] of projects.entries()) {
    const item = normalizeProjectItem(project, index)

    if (!item) continue

    const key = String(item.id)

    if (seen.has(key)) continue

    seen.add(key)
    result.push(item)
  }

  return result
}

export const normalizeProjects = value => {
  if (!Array.isArray(value)) {
    return [...defaultProjects]
  }

  return dedupeProjects(value)
}

const normalizeLegacyData = (parsed = {}) => {
  const migratedProfile = {
    ...defaultProfile,
    ...(parsed.profile || {}),
    aboutText: normalizeLangObject(
      parsed.profile?.aboutText,
      defaultProfile.aboutText
    ),
    goals: normalizeLangObject(
      parsed.profile?.goals,
      defaultProfile.goals
    ),
    future: normalizeLangObject(
      parsed.profile?.future,
      defaultProfile.future
    )
  }

  const migratedExperience = Array.isArray(parsed.experience)
    ? parsed.experience
    : [...defaultExperience]

  const safeContact = {
    ...defaultContact,
    ...(parsed.contact || {})
  }

  ;['phone', 'email', 'telegram', 'github', 'linkedin'].forEach(field => {
    safeContact[field] = sanitizeDemoValue(safeContact[field])
  })

  return {
    profile: migratedProfile,
    experience: migratedExperience,
    skills: Array.isArray(parsed.skills)
      ? parsed.skills
      : [...defaultSkills],
    services: Array.isArray(parsed.services)
      ? parsed.services
      : [...defaultServices],
    contact: safeContact,
    stats: {
      ...defaultStats,
      ...(parsed.stats || {})
    },
    isDemo: Boolean(parsed.isDemo ?? false)
  }
}

export function readStoredData(storage = globalThis.localStorage) {
  const fallback = {
    profile: {
      ...defaultProfile,
      aboutText: { ...defaultProfile.aboutText },
      goals: { ...defaultProfile.goals },
      future: { ...defaultProfile.future }
    },
    projects: [...defaultProjects],
    skills: [...defaultSkills],
    experience: [...defaultExperience],
    services: [...defaultServices],
    contact: { ...defaultContact },
    stats: { ...defaultStats },
    isDemo: false
  }

  if (!storage || typeof storage.getItem !== 'function') {
    return fallback
  }

  try {
    const saved = storage.getItem(STORAGE_KEY)

    if (!saved) {
      return fallback
    }

    const parsed = JSON.parse(saved)

    if (!parsed || typeof parsed !== 'object') {
      return fallback
    }

    const migrated = normalizeLegacyData(parsed)

    return {
      profile: migrated.profile,
      projects: normalizeProjects(parsed.projects),
      skills: migrated.skills,
      experience: migrated.experience,
      services: migrated.services,
      contact: migrated.contact,
      stats: migrated.stats,
      isDemo: migrated.isDemo
    }
  } catch (error) {
    console.error('Ma’lumotlarni yuklashda xatolik:', error)
    return fallback
  }
}
