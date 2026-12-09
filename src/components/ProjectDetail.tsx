import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { PROJECTS, type ProjectId } from '../data/portfolio'
import { PhotoFrame } from './PhotoFrame'

interface ProjectDetailProps {
  projectId: ProjectId
  localPhotos: Record<string, string>
  onLocalPhotoChange: (slotId: string, file: File | null) => void
  onBackToStory: () => void
  onSelectProject: (projectId: ProjectId) => void
  onExpandPhoto: (imageUrl: string, alt: string, caption?: string) => void
}

export function ProjectDetail({
  projectId,
  localPhotos,
  onLocalPhotoChange,
  onBackToStory,
  onSelectProject,
  onExpandPhoto,
}: ProjectDetailProps) {
  const currentIndex = PROJECTS.findIndex((p) => p.id === projectId)
  const safeIndex = currentIndex >= 0 ? currentIndex : 0
  const project = PROJECTS[safeIndex]

  const prevProject = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(safeIndex + 1) % PROJECTS.length]
  const [leadPhoto, ...secondaryPhotos] = project.photos

  return (
    <article className="px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-5xl">
        {/* Top Context Row (Inline page control, not a sticky top navbar) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
          <button
            type="button"
            onClick={onBackToStory}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to story</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="tabular-nums mr-2 hidden text-xs font-medium text-[var(--ink-muted)] sm:inline">
              Project {project.index} of {String(PROJECTS.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
              aria-label={`Previous project: ${prevProject.title}`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{prevProject.title}</span>
              <span className="sm:hidden">Prev</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
              aria-label={`Next project: ${nextProject.title}`}
            >
              <span className="hidden sm:inline">{nextProject.title}</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Project Editorial Masthead */}
        <header className="mt-10 max-w-3xl">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={project.logo}
              alt={`${project.title} app icon`}
              width={72}
              height={72}
              className="h-16 w-16 shrink-0 rounded-[22%] border border-[var(--border)] object-cover sm:h-18 sm:w-18"
            />
            <div className="min-w-0">
              <p className="tabular-nums text-sm font-semibold text-[var(--accent)]">
                {project.domain} · {project.period}
              </p>

              <h1 className="font-editorial mt-1.5 text-4xl leading-[1.03] text-[var(--ink)] sm:text-6xl">
                {project.title}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-lg font-medium text-[var(--ink-secondary)] sm:text-xl">
            {project.subtitle}
          </p>

          {project.recognition ? (
            <p className="mt-4 inline-block rounded-[2px] bg-[var(--accent-surface)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
              {project.recognition}
            </p>
          ) : null}

          <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {project.summary}
          </p>
        </header>

        {/* Primary Lead Photo Slot */}
        {leadPhoto ? (
          <div className="mt-10">
            <PhotoFrame
              slotId={leadPhoto.id}
              src={leadPhoto.src}
              fit={leadPhoto.fit}
              localPreviewUrl={localPhotos[leadPhoto.id]}
              onLocalPreviewChange={onLocalPhotoChange}
              slotLabel={`${project.title} · Photo 01 of ${String(project.photos.length).padStart(2, '0')}`}
              shotPrompt={leadPhoto.shotPrompt}
              suggestedFilename={leadPhoto.suggestedFilename}
              caption={leadPhoto.caption}
              alt={leadPhoto.alt}
              width={leadPhoto.width}
              height={leadPhoto.height}
              aspectClass={leadPhoto.fit === 'contain' ? 'aspect-[4/3]' : 'aspect-[16/10]'}
              isHero
              onExpand={onExpandPhoto}
            />
          </div>
        ) : null}

        {/* Asymmetric Spec Ledger + Narrative Breakdown */}
        <div className="mt-12 grid gap-10 border-t border-[var(--border)] pt-10 lg:grid-cols-12 lg:gap-12">
          <dl className="divide-y divide-[var(--border)] border-b border-[var(--border)] lg:col-span-4 lg:border-b-0">
            <div className="pb-4">
              <dt className="text-xs font-semibold text-[var(--ink-muted)]">Timeline</dt>
              <dd className="tabular-nums mt-1 text-sm font-medium text-[var(--ink)]">
                {project.period}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-[var(--ink-muted)]">Domain</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">{project.domain}</dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-semibold text-[var(--ink-muted)]">Stack &amp; tools</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="space-y-8 lg:col-span-8">
            <section>
              <h2 className="font-editorial text-2xl text-[var(--ink)] sm:text-3xl">
                Context &amp; problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.context}
              </p>
            </section>

            <section>
              <h2 className="font-editorial text-2xl text-[var(--ink)] sm:text-3xl">
                Technical implementation
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.technicalNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-base leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[var(--border)] pt-6">
              <h2 className="font-editorial text-2xl text-[var(--ink)] sm:text-3xl">Outcome</h2>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.outcome}
              </p>
            </section>
          </div>
        </div>

        {/* Additional Project Pictures Gallery */}
        {secondaryPhotos.length > 0 ? (
          <section className="mt-14 border-t border-[var(--border)] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-2xl text-[var(--ink)] sm:text-3xl">
                More project pictures
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Save files in <code className="font-semibold text-[var(--ink)]">public/assets/</code>{' '}
                or preview directly below
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {secondaryPhotos.map((slot, idx) => (
                <PhotoFrame
                  key={slot.id}
                  slotId={slot.id}
                  src={slot.src}
                  fit={slot.fit}
                  localPreviewUrl={localPhotos[slot.id]}
                  onLocalPreviewChange={onLocalPhotoChange}
                  slotLabel={`${project.title} · Photo ${String(idx + 2).padStart(2, '0')} of ${String(project.photos.length).padStart(2, '0')}`}
                  shotPrompt={slot.shotPrompt}
                  suggestedFilename={slot.suggestedFilename}
                  caption={slot.caption}
                  alt={slot.alt}
                  width={slot.width}
                  height={slot.height}
                  aspectClass="aspect-[4/3]"
                  onExpand={onExpandPhoto}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Chronological Prev / Next Project Navigation */}
        <nav
          aria-label="Browse other projects"
          className="mt-16 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="flex min-h-[72px] flex-col items-start justify-center rounded-[6px] border border-[var(--border)] bg-[var(--bg-subtle)]/50 px-5 py-4 text-left transition-colors hover:border-[var(--border-ui)] hover:bg-[var(--bg-subtle)]"
          >
            <span className="text-xs font-medium text-[var(--ink-muted)]">Previous project</span>
            <span className="font-editorial mt-1 text-2xl text-[var(--ink)]">
              {prevProject.index} · {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="flex min-h-[72px] flex-col items-end justify-center rounded-[6px] border border-[var(--border)] bg-[var(--bg-subtle)]/50 px-5 py-4 text-right transition-colors hover:border-[var(--border-ui)] hover:bg-[var(--bg-subtle)]"
          >
            <span className="text-xs font-medium text-[var(--ink-muted)]">Next project</span>
            <span className="font-editorial mt-1 text-2xl text-[var(--ink)]">
              {nextProject.index} · {nextProject.title}
            </span>
          </button>
        </nav>
      </div>
    </article>
  )
}
