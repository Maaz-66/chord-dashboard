'use client'

import { cn } from '../lib/utils'

const statusStyles: Record<string, string> = {
  active: 'bg-[var(--success)]/15 text-[var(--success)]',
  running: 'bg-primary/15 text-primary-light',
  draft: 'bg-muted text-muted-foreground',
  paused: 'bg-[var(--warning)]/15 text-[var(--warning)]',
  'at-risk': 'bg-[var(--warning)]/15 text-[var(--warning)]',
  inactive: 'bg-[var(--destructive)]/15 text-[var(--destructive)]',
}

export function StatusBadge({
  status,
  className,
}: {
  status: string
  className?: string
}) {
  const dotColor: Record<string, string> = {
    active: 'bg-[var(--success)]',
    running: 'bg-primary',
    draft: 'bg-muted-foreground',
    paused: 'bg-[var(--warning)]',
    'at-risk': 'bg-[var(--warning)]',
    inactive: 'bg-[var(--destructive)]',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
        statusStyles[status] ?? statusStyles.draft,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', dotColor[status] ?? 'bg-muted-foreground')} />
      {status}
    </span>
  )
}

const avatarPalette = [
  '#8B7EE8',
  '#22C55E',
  '#F97316',
  '#C4BDF8',
  '#EF4444',
  '#38BDF8',
]

export function Avatar({
  initials,
  size = 'md',
  className,
}: {
  initials: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-9 w-9 text-sm',
    lg: 'h-11 w-11 text-base',
  }
  // Deterministic color from initials so it stays stable across renders
  const idx =
    initials.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) %
    avatarPalette.length
  const color = avatarPalette[idx]
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white',
        sizes[size],
        className,
      )}
      style={{ backgroundColor: color }}
      aria-hidden
    >
      {initials}
    </span>
  )
}
