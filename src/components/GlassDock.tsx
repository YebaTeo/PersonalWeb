import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { PROFILE, PROJECTS, type ProjectId } from '../data/portfolio'

export type FlowSection = 'story' | 'projects' | 'skills' | 'contact'
export type ThemeMode = 'light' | 'dark' | 'matrix'

interface GlassDockProps {
  visible: boolean
  activeSection: FlowSection
  activeProjectId: ProjectId | null
  onJumpSection: (section: FlowSection) => void
  onBackToStory: () => void
  onSelectProject: (projectId: ProjectId) => void
  theme: ThemeMode
  onSelectTheme: (theme: ThemeMode) => void
  rainPaused: boolean
  onToggleRain: () => void
}

const SECTION_TABS: { id: FlowSection; label: string }[] = [
  { id: 'story', label: 'Story' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const THEME_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'matrix', label: 'Matrix' },
]

export function GlassDock({
  visible,
  activeSection,
  activeProjectId,
  onJumpSection,
  onBackToStory,
  onSelectProject,
  theme,
  onSelectTheme,
  rainPaused,
  onToggleRain,
}: GlassDockProps) {
  const [controlsOpen, setControlsOpen] = useState(false)
  const dockRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible && controlsOpen) {
      setControlsOpen(false)
    }
  }, [visible, controlsOpen])

  useEffect(() => {
    if (!controlsOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setControlsOpen(false)
    }
    const onPointerDown = (event: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setControlsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mousedown', onPointerDown)
    }
  }, [controlsOpen])

  const projectIdx = activeProjectId
    ? PROJECTS.findIndex((p) => p.id === activeProjectId)
    : -1
  const currentProject = projectIdx >= 0 ? PROJECTS[projectIdx] : null
  const prevProject =
    projectIdx >= 0 ? PROJECTS[(projectIdx - 1 + PROJECTS.length) % PROJECTS.length] : null
  const nextProject =
    projectIdx >= 0 ? PROJECTS[(projectIdx + 1) % PROJECTS.length] : null

  return (
    <div
      ref={dockRef}
      aria-hidden={!visible}
      data-dock-visible={visible ? 'true' : 'false'}
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
      className={`pointer-events-none fixed inset-x-0 z-40 flex flex-col items-center px-3 transition-all duration-300 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      {/* Upward Apple Liquid Glass Controls Popover */}
      {visible && controlsOpen ? (
        <div
          id="glass-controls-popover"
          role="dialog"
          aria-label="Theme and CV download"
          className="apple-glass pointer-events-auto mb-3 w-full max-w-xs rounded-[24px] p-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3">
            <span className="text-xs font-semibold text-[var(--ink)]">Appearance &amp; CV</span>
            <button
              type="button"
              onClick={() => setControlsOpen(false)}
              aria-label="Close appearance controls"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div role="group" aria-label="Select theme" className="grid grid-cols-3 gap-1.5">
            {THEME_OPTIONS.map((option) => {
              const active = theme === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTheme(option.id)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full text-xs font-semibold transition-colors"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--glass-active-bg)',
                          color: 'var(--glass-active-ink)',
                        }
                      : {
                          border: '1px solid var(--border-ui)',
                          color: 'var(--ink)',
                        }
                  }
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          {theme === 'matrix' ? (
            <button
              type="button"
              onClick={onToggleRain}
              aria-pressed={rainPaused}
              className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-ui)] px-4 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              {rainPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume Matrix rain</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Matrix rain</span>
                </>
              )}
            </button>
          ) : null}

          <a
            href={PROFILE.cvDownloadHref}
            download={PROFILE.cvFilename}
            onClick={() => setControlsOpen(false)}
            className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      ) : null}

      {/* Floating Bottom Liquid Glass Bar + Detached Glass Action Orb */}
      <div
        className={`flex max-w-full items-center gap-2 ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <nav
          aria-label="Floating navigation"
          className="apple-glass flex items-center gap-0.5 rounded-full p-1.5"
        >
          {currentProject && prevProject && nextProject ? (
            <>
              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => {
                  setControlsOpen(false)
                  onBackToStory()
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--glass-active-bg)',
                  color: 'var(--glass-active-ink)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Story</span>
              </button>

              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => onSelectProject(prevProject.id)}
                aria-label={`Previous project: ${prevProject.title}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]/70"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="tabular-nums px-2 text-xs font-semibold text-[var(--ink)]">
                {currentProject.index} / {String(PROJECTS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => onSelectProject(nextProject.id)}
                aria-label={`Next project: ${nextProject.title}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]/70"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            SECTION_TABS.map((tab) => {
              const active = activeSection === tab.id
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  tabIndex={visible ? 0 : -1}
                  onClick={(event) => {
                    event.preventDefault()
                    setControlsOpen(false)
                    onJumpSection(tab.id)
                  }}
                  aria-current={active ? 'location' : undefined}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors sm:px-4 sm:text-sm"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--glass-active-bg)',
                          color: 'var(--glass-active-ink)',
                        }
                      : {
                          color: 'var(--ink)',
                        }
                  }
                >
                  {tab.label}
                </a>
              )
            })
          )}
        </nav>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() => setControlsOpen((prev) => !prev)}
          aria-expanded={controlsOpen}
          aria-controls="glass-controls-popover"
          aria-label="Open theme and CV controls"
          title="Theme & CV"
          className="apple-glass inline-flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full text-[var(--ink)] transition-transform active:scale-[0.96]"
        >
          {controlsOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
