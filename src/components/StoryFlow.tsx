import { useMemo, useState } from 'react'
import { ChevronRight, Download } from 'lucide-react'
import {
  CV_FACTS,
  PROFILE,
  PROJECTS,
  SKILL_ROWS,
  STORY_CHAPTERS,
  type ProjectId,
  type ProjectItem,
} from '../data/portfolio'
import { PhotoFrame } from './PhotoFrame'
import { InteractivePortrait } from './InteractivePortrait'

type TimelineOrder = 'newest' | 'oldest'

interface StoryFlowProps {
  localPhotos: Record<string, string>
  onLocalPhotoChange: (slotId: string, file: File | null) => void
  onOpenProject: (projectId: ProjectId) => void
  onExpandPhoto: (imageUrl: string, alt: string, caption?: string) => void
}

const PROJECT_MAP = new Map<ProjectId, ProjectItem>(PROJECTS.map((p) => [p.id, p]))

interface ProjectMenuListProps {
  projectIds: ProjectId[]
  localPhotos: Record<string, string>
  onLocalPhotoChange: (slotId: string, file: File | null) => void
  onOpenProject: (projectId: ProjectId) => void
  onExpandPhoto: (imageUrl: string, alt: string, caption?: string) => void
}

function EmbeddedProjectMenu({
  projectIds,
  localPhotos,
  onLocalPhotoChange,
  onOpenProject,
  onExpandPhoto,
}: ProjectMenuListProps) {
  const items = projectIds
    .map((id) => PROJECT_MAP.get(id))
    .filter((item): item is ProjectItem => Boolean(item))

  const [highlightedId, setHighlightedId] = useState<ProjectId>(items[0].id)
  const highlighted = items.find((p) => p.id === highlightedId) ?? items[0]
  const coverPhoto = highlighted.photos[0]
  const hasRealCover = Boolean(localPhotos[coverPhoto.id] || coverPhoto.src)

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
      <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
        {items.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              onMouseEnter={() => setHighlightedId(project.id)}
              onFocus={() => setHighlightedId(project.id)}
              className="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-4 text-left transition-colors hover:bg-[var(--bg-subtle)] focus-visible:bg-[var(--bg-subtle)] sm:px-4 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                <img
                  src={project.logo}
                  alt={`${project.title} app icon`}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-[22%] border border-[var(--border)] object-cover"
                />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-editorial text-2xl leading-none text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] group-focus-visible:text-[var(--accent)] sm:text-3xl">
                      {project.title}
                    </span>
                    <span className="tabular-nums text-xs text-[var(--ink-muted)]">
                      {project.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">{project.subtitle}</p>

                  {project.recognition ? (
                    <p className="mt-2 inline-block rounded-[2px] bg-[var(--accent-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                      {project.recognition}
                    </p>
                  ) : null}
                </div>
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] group-focus-visible:border-[var(--ink)] group-focus-visible:bg-[var(--ink)] group-focus-visible:text-[var(--bg)]"
              >
                <ChevronRight className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="hidden min-w-0 lg:col-span-5 lg:block">
        {hasRealCover ? (
          <PhotoFrame
            slotId={coverPhoto.id}
            src={coverPhoto.src}
            fit={coverPhoto.fit}
            localPreviewUrl={localPhotos[coverPhoto.id]}
            onLocalPreviewChange={onLocalPhotoChange}
            slotLabel={highlighted.title}
            shotPrompt={coverPhoto.shotPrompt}
            suggestedFilename={coverPhoto.suggestedFilename}
            alt={coverPhoto.alt}
            width={coverPhoto.width}
            height={coverPhoto.height}
            aspectClass="aspect-[4/3]"
            onExpand={onExpandPhoto}
          />
        ) : (
          <div className="flex aspect-[4/3] flex-col items-center justify-between rounded-[6px] border border-[var(--border)] bg-[var(--bg-subtle)] p-6 text-center">
            <span className="tabular-nums text-xs font-medium text-[var(--ink-muted)]">
              {highlighted.domain}
            </span>

            <img
              src={highlighted.logo}
              alt={`${highlighted.title} app logo`}
              width={160}
              height={160}
              loading="lazy"
              className="h-32 w-32 rounded-[22%] border border-[var(--border)] object-cover shadow-sm transition-transform duration-200"
            />

            <button
              type="button"
              onClick={() => onOpenProject(highlighted.id)}
              className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
            >
              Open {highlighted.title}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function StoryFlow({
  localPhotos,
  onLocalPhotoChange,
  onOpenProject,
  onExpandPhoto,
}: StoryFlowProps) {
  const [timelineOrder, setTimelineOrder] = useState<TimelineOrder>('newest')

  const orderedChapters = useMemo(
    () => (timelineOrder === 'newest' ? [...STORY_CHAPTERS].reverse() : STORY_CHAPTERS),
    [timelineOrder]
  )

  const firstProjectChapterIndex = orderedChapters.find((ch) => Boolean(ch.projects?.length))?.index

  return (
    <div>
      {/* 1. Simplified Hero */}
      <section id="story" className="px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-sm font-medium text-[var(--ink-muted)]">
                <span className="font-semibold text-[var(--accent)]">{PROFILE.role}</span>
                {' · '}
                Jakarta
              </p>

              <h1 className="font-editorial mt-3 text-5xl leading-[1.03] text-[var(--ink)] sm:text-6xl lg:text-[4.25rem]">
                {PROFILE.fullName}
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {PROFILE.leadStatement}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.cvDownloadHref}
                  download={PROFILE.cvFilename}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  View projects
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <InteractivePortrait
                assets={PROFILE.portraitGaze}
                fullName={PROFILE.fullName}
                location={PROFILE.location}
                onExpand={onExpandPhoto}
              />
            </div>
          </div>

          {/* Minimal 4-Fact Strip */}
          <dl className="mt-14 grid grid-cols-2 border-y border-[var(--border)] lg:grid-cols-4">
            {CV_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`py-4 sm:px-5 first:sm:pl-0 ${
                  idx >= 2 ? 'border-t border-[var(--border)] lg:border-t-0' : ''
                } ${idx % 2 === 1 ? 'border-l border-[var(--border)] pl-4' : 'pr-4'} ${
                  idx > 0 ? 'lg:border-l border-[var(--border)]' : ''
                }`}
              >
                <dd className="font-editorial tabular-nums text-2xl text-[var(--ink)] sm:text-[1.75rem]">
                  {fact.value}
                </dd>
                <dt className="mt-1 text-xs text-[var(--ink-muted)]">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Continuous Timeline Flow */}
      <section aria-label="2019 to 2026 timeline" className="px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-editorial tabular-nums text-3xl text-[var(--ink)] sm:text-4xl">
              {timelineOrder === 'newest' ? '2026 to 2019' : '2019 to 2026'}
            </h2>

            <div
              role="group"
              aria-label="Timeline sort order"
              className="inline-flex rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={timelineOrder === 'newest'}
                onClick={() => setTimelineOrder('newest')}
                className={`inline-flex min-h-[44px] items-center rounded-[4px] px-3 text-xs font-semibold transition-colors ${
                  timelineOrder === 'newest'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                Recent first
              </button>
              <button
                type="button"
                aria-pressed={timelineOrder === 'oldest'}
                onClick={() => setTimelineOrder('oldest')}
                className={`inline-flex min-h-[44px] items-center rounded-[4px] px-3 text-xs font-semibold transition-colors ${
                  timelineOrder === 'oldest'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                Oldest first
              </button>
            </div>
          </div>

          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {orderedChapters.map((chapter) => {
              const chapterProjects = chapter.projects
                ? timelineOrder === 'newest'
                  ? [...chapter.projects].reverse()
                  : chapter.projects
                : undefined
              const liId =
                chapter.index === firstProjectChapterIndex
                  ? 'projects'
                  : `chapter-${chapter.index}`

              return (
                <li key={chapter.index} id={liId} className="scroll-mt-8 py-9 sm:py-11">
                  <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="min-w-0 lg:col-span-3">
                      <p className="tabular-nums text-sm font-semibold text-[var(--accent)]">
                        {chapter.period}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">{chapter.organization}</p>
                    </div>

                    <div className="min-w-0 lg:col-span-9">
                      <h3 className="font-editorial text-2xl leading-snug text-[var(--ink)] sm:text-3xl">
                        {chapter.title}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                        {chapter.narrative}
                      </p>

                      {chapterProjects ? (
                        <EmbeddedProjectMenu
                          key={`${chapter.index}-${timelineOrder}`}
                          projectIds={chapterProjects}
                          localPhotos={localPhotos}
                          onLocalPhotoChange={onLocalPhotoChange}
                          onOpenProject={onOpenProject}
                          onExpandPhoto={onExpandPhoto}
                        />
                      ) : null}
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* 3. Minimal Skills Index */}
      <section
        id="skills"
        className="scroll-mt-8 border-t border-[var(--border)] px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="font-editorial text-3xl text-[var(--ink)] sm:text-4xl">Skills</h2>

          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SKILL_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid gap-3 py-5 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <h3 className="text-sm font-semibold text-[var(--ink)] lg:col-span-3">
                  {row.category}
                </h3>

                <ul className="flex flex-wrap gap-2 lg:col-span-9">
                  {row.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
