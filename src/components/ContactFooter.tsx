import { useState } from 'react'
import { Check, Copy, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    }
  }

  return (
    <footer
      id="contact"
      style={{ paddingBottom: 'calc(7.5rem + env(safe-area-inset-bottom, 0px))' }}
      className="scroll-mt-8 border-t border-[var(--border)] px-5 pt-14 sm:px-8 sm:pt-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-editorial text-4xl leading-[1.06] text-[var(--ink)] sm:text-5xl">
              Get in touch
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvDownloadHref}
                download={PROFILE.cvFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-ui)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              {copied ? `Copied ${PROFILE.email} to clipboard.` : ''}
            </p>
          </div>

          <ul className="min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5">
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-h-[50px] items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:text-[var(--accent)]"
              >
                <span className="font-semibold text-[var(--ink)]">Email</span>
                <span className="truncate text-[var(--ink-secondary)]">{PROFILE.email}</span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[50px] items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:text-[var(--accent)]"
              >
                <span className="font-semibold text-[var(--ink)]">LinkedIn</span>
                <span className="truncate text-[var(--ink-secondary)]">
                  linkedin.com/in/yebateo
                </span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[50px] items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:text-[var(--accent)]"
              >
                <span className="font-semibold text-[var(--ink)]">GitHub</span>
                <span className="truncate text-[var(--ink-secondary)]">github.com/yebateo</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  )
}
