import { useEffect, useRef, useState } from 'react'
import { Download, Pause, Play, SlidersHorizontal, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import type { FlowSection, ThemeMode } from './GlassDock'

interface TopNavProps {
  activeSection: FlowSection
  inProjectDetail: boolean
  onJumpSection: (section: FlowSection) => void
  onBackToStory: () => void
  theme: ThemeMode
  onSelectTheme: (theme: ThemeMode) => void
  rainPaused: boolean
  onToggleRain: () => void
}

const SECTION_LINKS: { id: FlowSection; label: string }[] = [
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

export function TopNav({
  activeSection,
  inProjectDetail,
  onJumpSection,
  onBackToStory,
  theme,
  onSelectTheme,
  rainPaused,
  onToggleRain,
}: TopNavProps) {
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false)
  const mobileWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mobileControlsOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileControlsOpen(false)
    }
    const onOutside = (event: MouseEvent) => {
      if (mobileWrapRef.current && !mobileWrapRef.current.contains(event.target as Node)) {
        setMobileControlsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onOutside)
    }
  }, [mobileControlsOpen])

  return (
    <header className="relative z-30 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <a
          href="#story"
          onClick={(event) => {
            event.preventDefault()
            if (inProjectDetail) {
              onBackToStory()
            } else {
              onJumpSection('story')
            }
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="font-editorial text-xl font-medium leading-none tracking-tight sm:text-2xl">
            {PROFILE.displayName}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Top navigation">
          {SECTION_LINKS.map((item) => {
            const active = !inProjectDetail && activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  if (inProjectDetail) {
                    onBackToStory()
                    if (item.id !== 'projects') {
                      window.setTimeout(() => onJumpSection(item.id), 40)
                    }
                  } else {
                    onJumpSection(item.id)
                  }
                }}
                aria-current={active ? 'location' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-[6px] px-3 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--bg-subtle)] font-semibold text-[var(--ink)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop Theme Comparison Switcher */}
          <div
            role="group"
            aria-label="Theme switcher"
            className="hidden items-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] p-0.5 sm:inline-flex"
          >
            {THEME_OPTIONS.map((option) => {
              const active = theme === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTheme(option.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-[4px] px-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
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
              aria-label={rainPaused ? 'Resume Matrix background rain' : 'Pause Matrix background rain'}
              title={rainPaused ? 'Resume rain' : 'Pause rain'}
              className="hidden h-11 w-11 items-center justify-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] text-[var(--accent)] transition-colors hover:bg-[var(--bg-subtle)] sm:inline-flex"
            >
              {rainPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : null}

          <a
            href={PROFILE.cvDownloadHref}
            download={PROFILE.cvFilename}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] bg-[var(--ink)] px-3.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>

          {/* Mobile compact theme popover button */}
          <div ref={mobileWrapRef} className="relative sm:hidden">
            <button
              type="button"
              onClick={() => setMobileControlsOpen((prev) => !prev)}
              aria-expanded={mobileControlsOpen}
              aria-label="Theme options"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] text-[var(--ink)]"
            >
              {mobileControlsOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {mobileControlsOpen ? (
              <div
                role="dialog"
                aria-label="Theme options"
                className="dialog-elevation absolute right-0 top-13 z-50 w-56 rounded-[8px] border border-[var(--border-ui)] bg-[var(--surface)] p-3"
              >
                <div className="grid grid-cols-3 gap-1.5">
                  {THEME_OPTIONS.map((option) => {
                    const active = theme === option.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelectTheme(option.id)}
                        className={`inline-flex min-h-[44px] items-center justify-center rounded-[6px] border text-xs font-semibold ${
                          active
                            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                            : 'border-[var(--border-ui)] bg-[var(--bg)] text-[var(--ink)]'
                        }`}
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
                    className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[6px] border border-[var(--border-ui)] text-xs font-semibold text-[var(--accent)]"
                  >
                    {rainPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Resume rain</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause rain</span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
