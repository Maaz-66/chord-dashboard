'use client'

import { Radar, TrendingDown, Clock } from 'lucide-react'
import { Avatar, StatusBadge } from '@/components/primitives'
import { members } from '@/lib/data'

export function RadarPage() {
  const atRisk = members.filter((m) => m.status === 'at-risk')
  const inactive = members.filter((m) => m.status === 'inactive')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--warning)]/30 bg-[var(--warning)]/10 p-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--warning)]/20 text-[var(--warning)]">
          <Radar className="h-5 w-5" />
        </span>
        <div>
          <p className="font-medium">
            {atRisk.length + inactive.length} members need attention
          </p>
          <p className="text-sm text-muted-foreground">
            Chord flagged these members based on drop in activity.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[var(--warning)]" />
            <h2 className="text-base font-semibold">At-risk</h2>
            <span className="rounded-full bg-[var(--warning)]/15 px-2 py-0.5 text-xs font-medium text-[var(--warning)]">
              {atRisk.length}
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {atRisk.map((m) => (
              <li
                key={m.id}
                className="flex items-center gap-3 rounded-xl bg-secondary/50 p-3"
              >
                <Avatar initials={m.initials} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{m.username}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Last active {m.lastActive}
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
                >
                  Re-engage
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-[var(--destructive)]" />
            <h2 className="text-base font-semibold">Inactive</h2>
            <span className="rounded-full bg-[var(--destructive)]/15 px-2 py-0.5 text-xs font-medium text-[var(--destructive)]">
              {inactive.length}
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {inactive.map((m) => (
              <li
                key={m.id}
                className="flex items-center gap-3 rounded-xl bg-secondary/50 p-3"
              >
                <Avatar initials={m.initials} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{m.username}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Last active {m.lastActive}
                  </p>
                </div>
                <StatusBadge status={m.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
