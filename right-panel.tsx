'use client'

import { X } from 'lucide-react'
import { Avatar } from '@/components/primitives'
import { atRiskMembers, reEngagedMembers } from '@/lib/data'
import { cn } from '@/lib/utils'

const dayBadge: Record<string, string> = {
  warning: 'bg-[var(--warning)]/15 text-[var(--warning)]',
  destructive: 'bg-[var(--destructive)]/15 text-[var(--destructive)]',
  'warning-alt': 'bg-yellow-500/15 text-yellow-500',
}

function PanelContent() {
  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">At-risk today</h2>
          <span className="rounded-full bg-[var(--warning)]/15 px-2 py-0.5 text-xs font-medium text-[var(--warning)]">
            {atRiskMembers.length}
          </span>
        </div>
        <ul className="flex flex-col gap-1">
          {atRiskMembers.map((m) => (
            <li
              key={m.handle}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary"
            >
              <Avatar initials={m.initials} size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                {m.handle}
              </span>
              <span
                className={cn(
                  'rounded-md px-2 py-0.5 text-xs font-medium',
                  dayBadge[m.level],
                )}
              >
                {m.days}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold">Re-engaged today</h2>
        <ul className="flex flex-col gap-1">
          {reEngagedMembers.map((m) => (
            <li
              key={m.handle}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary"
            >
              <Avatar initials={m.initials} size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                {m.handle}
              </span>
              <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-auto rounded-xl bg-primary p-4 text-primary-foreground">
        <div className="flex -space-x-2">
          {['SD', 'NW', 'TJ', 'VG'].map((i) => (
            <Avatar
              key={i}
              initials={i}
              size="xs"
              className="ring-2 ring-primary"
            />
          ))}
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground text-[10px] font-semibold text-primary ring-2 ring-primary">
            +59
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold">+63 members</p>
        <p className="text-sm opacity-80">saved from churn this week</p>
      </div>
    </div>
  )
}

export function RightPanel({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      {/* Desktop: always visible */}
      <div className="hidden w-72 shrink-0 border-l border-border bg-background xl:block">
        <PanelContent />
      </div>

      {/* Mobile / tablet: slide-over */}
      {open && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            aria-hidden
          />
          <div className="absolute right-0 top-0 h-full w-72 border-l border-border bg-background">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-sm font-semibold">Activity</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <PanelContent />
          </div>
        </div>
      )}
    </>
  )
}
