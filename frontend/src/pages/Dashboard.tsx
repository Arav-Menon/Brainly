import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ContentCard } from '../components/ContentCard'
import { Alert, BrainlyLogo, Button, Field } from '../components/ui'
import { createContent, deleteContent, listContent } from '../lib/api'
import type { Content } from '../lib/api'
import { useAuth } from '../lib/auth-context'

export function Dashboard() {
  const navigate = useNavigate()
  const { signedOut } = useAuth()
  const [items, setItems] = useState<Content[]>([])
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [link, setLink] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)

  const refresh = useCallback(async () => {
    setError('')
    try {
      setItems(await listContent())
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not load your content')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const handleSignOut = () => {
    signedOut()
    navigate('/signin', { replace: true })
  }

  const handleCreate = async (event: FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await createContent({ title, link })
      setTitle('')
      setLink('')
      setFormOpen(false)
      await refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save this item')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (content: Content) => {
    setDeletingId(content._id)
    setError('')
    try {
      await deleteContent({ title: content.title ?? '', link: content.link ?? '' })
      await refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not delete this item')
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) =>
      `${item.title ?? ''} ${item.link ?? ''}`.toLowerCase().includes(needle),
    )
  }, [items, query])

  return (
    <div className="app-backdrop min-h-full">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <BrainlyLogo />
          <Button variant="ghost" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Your collection
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              {items.length} {items.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title or link"
              aria-label="Search content"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-900/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/30 focus:outline-none sm:w-64"
            />
            <Button onClick={() => setFormOpen((open) => !open)}>
              {formOpen ? 'Close' : 'Add content'}
            </Button>
          </div>
        </div>

        {formOpen && (
          <form onSubmit={handleCreate} className="glass-panel mt-6 grid gap-4 p-5 sm:grid-cols-2">
            <Field
              label="Title"
              placeholder="Designing better dashboards"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
            <Field
              label="Link"
              type="url"
              placeholder="https://example.com/article"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              required
            />
            <div className="sm:col-span-2">
              <Button type="submit" loading={saving}>
                Save to Brainly
              </Button>
            </div>
          </form>
        )}

        {error && (
          <div className="mt-6">
            <Alert tone="error">{error}</Alert>
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((key) => (
              <div key={key} className="glass-panel h-36 animate-pulse bg-white/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-panel mt-8 px-6 py-16 text-center">
            <p className="text-lg font-semibold text-white">
              {items.length === 0 ? 'Nothing saved yet' : 'No matches'}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
              {items.length === 0
                ? 'Add your first link and it will show up here.'
                : 'Try a different search term.'}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ContentCard
                key={item._id}
                content={item}
                onDelete={handleDelete}
                deleting={deletingId === item._id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
