import type { Content } from '../lib/api'
import { Button } from './ui'

function hostOf(link?: string): string {
  if (!link) return 'no link'
  try {
    return new URL(link).hostname.replace(/^www\./, '')
  } catch {
    return link
  }
}

export function ContentCard({
  content,
  onDelete,
  deleting,
}: {
  content: Content
  onDelete: (content: Content) => void
  deleting: boolean
}) {
  const host = hostOf(content.link)
  const isUrl = Boolean(content.link && /^https?:\/\//.test(content.link))

  return (
    <article className="glass-panel group flex flex-col gap-4 p-5 transition hover:border-brand-400/40 hover:bg-white/10">
      <header className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 text-sm font-bold text-brand-200 uppercase">
          {(content.title ?? host).slice(0, 2)}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-white" title={content.title}>
            {content.title || 'Untitled'}
          </h3>
          <p className="truncate text-xs text-slate-400">{host}</p>
        </div>
      </header>

      <footer className="mt-auto flex items-center justify-between gap-3">
        {isUrl ? (
          <a
            href={content.link}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-brand-300 hover:text-brand-200"
          >
            Open link →
          </a>
        ) : (
          <span className="text-sm text-slate-500">No valid link</span>
        )}
        <Button
          variant="danger"
          className="px-3 py-1.5 text-xs opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100"
          loading={deleting}
          onClick={() => onDelete(content)}
          aria-label={`Delete ${content.title ?? 'content'}`}
        >
          Delete
        </Button>
      </footer>
    </article>
  )
}
