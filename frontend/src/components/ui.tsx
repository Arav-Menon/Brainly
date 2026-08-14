import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

function cx(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const styles = {
    primary:
      'bg-brand-600 text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500 focus-visible:outline-brand-400',
    ghost:
      'border border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10 focus-visible:outline-white/40',
    danger:
      'border border-rose-500/30 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20 focus-visible:outline-rose-400',
  }[variant]

  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        styles,
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  )
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string }

export function Field({ label, className, id, ...props }: FieldProps) {
  const inputId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-1.5 block text-xs font-medium tracking-wide text-slate-400 uppercase">
        {label}
      </span>
      <input
        id={inputId}
        className={cx(
          'w-full rounded-xl border border-white/10 bg-ink-900/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500',
          'transition focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/30 focus:outline-none',
          className,
        )}
        {...props}
      />
    </label>
  )
}

export function Alert({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  const styles =
    tone === 'error'
      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
  return (
    <p role="status" className={cx('rounded-xl border px-3.5 py-2.5 text-sm', styles)}>
      {children}
    </p>
  )
}

export function BrainlyLogo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-fuchsia-500 shadow-lg shadow-brand-600/40">
        <svg viewBox="0 0 24 24" fill="none" className="size-5 text-white" aria-hidden="true">
          <path
            d="M9 4.5A3.5 3.5 0 0 0 5.5 8a3 3 0 0 0-1 5.8V15a3.5 3.5 0 0 0 4.5 3.35V4.5ZM15 4.5A3.5 3.5 0 0 1 18.5 8a3 3 0 0 1 1 5.8V15A3.5 3.5 0 0 1 15 18.35V4.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 4v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-white">Brainly</span>
    </span>
  )
}
