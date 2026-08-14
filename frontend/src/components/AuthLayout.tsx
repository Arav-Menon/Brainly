import type { ReactNode } from 'react'
import { BrainlyLogo } from './ui'

const highlights = [
  'Save links, articles and videos in one place',
  'Everything stays searchable in your second brain',
  'Come back to your notes from any device',
]

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <div className="app-backdrop flex min-h-full items-center px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
        <section className="hidden lg:block">
          <BrainlyLogo />
          <h1 className="mt-8 text-4xl font-bold tracking-tight text-white">
            Your second brain,
            <span className="bg-gradient-to-r from-brand-300 to-fuchsia-400 bg-clip-text text-transparent">
              {' '}
              beautifully organised
            </span>
          </h1>
          <p className="mt-4 max-w-md text-slate-400">
            Collect the links worth remembering and find them again in seconds.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="size-3" aria-hidden="true">
                    <path d="M8.1 13.6 4.5 10l1.4-1.4 2.2 2.2 5.9-6 1.4 1.4-7.3 7.4Z" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-panel w-full p-6 shadow-2xl shadow-black/40 sm:p-8">
          <div className="lg:hidden">
            <BrainlyLogo />
          </div>
          <h2 className="mt-6 text-2xl font-semibold text-white lg:mt-0">{title}</h2>
          <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <div className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-400">{footer}</div>
        </section>
      </div>
    </div>
  )
}
