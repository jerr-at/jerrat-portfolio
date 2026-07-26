const tones = {
  neutral: 'bg-surface-raised text-ink-muted border-border',
  accent: 'bg-accent-dim text-accent border-accent/30',
  signal: 'bg-signal/10 text-signal border-signal/30',
  muted: 'bg-transparent text-ink-faint border-border',
}

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-2xs font-medium uppercase mono-tag ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

const statusTone = {
  Completed: 'signal',
  'In development': 'accent',
  'In progress': 'accent',
}

export function StatusBadge({ status }) {
  return <Badge tone={statusTone[status] || 'neutral'}>{status}</Badge>
}
