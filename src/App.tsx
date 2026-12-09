import { useCallback, useEffect, useRef, useState } from 'react'
import { PROJECTS, type ProjectId } from './data/portfolio'
import { TopNav } from './components/TopNav'
import { GlassDock, type FlowSection, type ThemeMode } from './components/GlassDock'
import { StoryFlow } from './components/StoryFlow'
import { ProjectDetail } from './components/ProjectDetail'
import { ContactFooter } from './components/ContactFooter'
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox'
import { MatrixRain } from './components/MatrixRain'

const VALID_PROJECT_IDS = new Set<string>(PROJECTS.map((p) => p.id))
const FLOW_SECTIONS: FlowSection[] = ['story', 'projects', 'skills', 'contact']

function parseProjectFromHash(hash: string): ProjectId | null {
  const cleaned = hash.replace(/^#\/?/, '').trim()
  if (cleaned.startsWith('project/')) {
    const id = cleaned.slice('project/'.length)
    if (VALID_PROJECT_IDS.has(id)) return id as ProjectId
  }
  if (cleaned.startsWith('work/')) {
    const id = cleaned.slice('work/'.length)
    if (VALID_PROJECT_IDS.has(id)) return id as ProjectId
  }
  return null
}

function getInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'matrix'
  if (document.documentElement.classList.contains('matrix')) return 'matrix'
  if (document.documentElement.classList.contains('dark')) return 'dark'
  return 'light'
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [rainPaused, setRainPaused] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(() =>
    typeof window === 'undefined' ? null : parseProjectFromHash(window.location.hash)
  )
  const [activeSection, setActiveSection] = useState<FlowSection>('story')
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const [localPhotos, setLocalPhotos] = useState<Record<string, string>>({})
  const objectUrlsRef = useRef<Record<string, string>>({})

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'matrix')
    if (theme === 'dark') {
      root.classList.add('dark')
    } else if (theme === 'matrix') {
      root.classList.add('matrix')
    }
    try {
      localStorage.setItem('yeba-theme-v2', theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  useEffect(() => {
    const syncFromHash = () => {
      const nextProject = parseProjectFromHash(window.location.hash)
      setActiveProjectId(nextProject)
      if (nextProject) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [])

  /* Scroll-reactive transition: TopNav at top of page -> Apple Liquid Glass Dock once scrolled */
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY >= 64)

      if (activeProjectId) return

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActiveSection('contact')
        return
      }

      const threshold = window.scrollY + window.innerHeight * 0.35
      let current: FlowSection = 'story'
      for (const id of FLOW_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= threshold) {
          current = id
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [activeProjectId])

  useEffect(() => {
    return () => {
      Object.values(objectUrlsRef.current).forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const handleOpenProject = useCallback((projectId: ProjectId) => {
    const nextHash = `#project/${projectId}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
    setActiveProjectId(projectId)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleBackToStory = useCallback(() => {
    if (window.location.hash !== '#projects') {
      window.history.pushState(null, '', '#projects')
    }
    setActiveProjectId(null)
    window.requestAnimationFrame(() => {
      const target = document.getElementById('projects')
      if (target) {
        target.scrollIntoView({ behavior: 'instant' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
  }, [])

  const handleJumpSection = useCallback((section: FlowSection) => {
    setActiveSection(section)
    const nextHash = `#${section}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
    if (section === 'story') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(section)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleToggleRain = useCallback(() => {
    setRainPaused((prev) => !prev)
  }, [])

  const handleLocalPhotoChange = useCallback((slotId: string, file: File | null) => {
    const existing = objectUrlsRef.current[slotId]
    if (existing) {
      URL.revokeObjectURL(existing)
      delete objectUrlsRef.current[slotId]
    }

    if (!file) {
      setLocalPhotos((prev) => {
        const next = { ...prev }
        delete next[slotId]
        return next
      })
      return
    }

    const nextUrl = URL.createObjectURL(file)
    objectUrlsRef.current[slotId] = nextUrl
    setLocalPhotos((prev) => ({ ...prev, [slotId]: nextUrl }))
  }, [])

  const handleExpandPhoto = useCallback((url: string, alt: string, caption?: string) => {
    setLightboxImage({ url, alt, caption })
  }, [])

  const handleCloseLightbox = useCallback(() => {
    setLightboxImage(null)
  }, [])

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {theme === 'matrix' ? <MatrixRain paused={rainPaused} /> : null}

      <div className="relative z-10 flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Minimal Top Navbar: visible at rest before scrolling */}
        <TopNav
          activeSection={activeSection}
          inProjectDetail={Boolean(activeProjectId)}
          onJumpSection={handleJumpSection}
          onBackToStory={handleBackToStory}
          theme={theme}
          onSelectTheme={setTheme}
          rainPaused={rainPaused}
          onToggleRain={handleToggleRain}
        />

        <div className="matrix-stage w-full flex-1">
          <main id="main-content">
            {activeProjectId ? (
              <ProjectDetail
                projectId={activeProjectId}
                localPhotos={localPhotos}
                onLocalPhotoChange={handleLocalPhotoChange}
                onBackToStory={handleBackToStory}
                onSelectProject={handleOpenProject}
                onExpandPhoto={handleExpandPhoto}
              />
            ) : (
              <StoryFlow
                localPhotos={localPhotos}
                onLocalPhotoChange={handleLocalPhotoChange}
                onOpenProject={handleOpenProject}
                onExpandPhoto={handleExpandPhoto}
              />
            )}
          </main>

          <ContactFooter />
        </div>
      </div>

      {/* Apple Liquid Glass Floating Bottom Dock: glides in once scrolled */}
      <GlassDock
        visible={isScrolled}
        activeSection={activeSection}
        activeProjectId={activeProjectId}
        onJumpSection={handleJumpSection}
        onBackToStory={handleBackToStory}
        onSelectProject={handleOpenProject}
        theme={theme}
        onSelectTheme={setTheme}
        rainPaused={rainPaused}
        onToggleRain={handleToggleRain}
      />

      <ImageLightbox image={lightboxImage} onClose={handleCloseLightbox} />
    </div>
  )
}
