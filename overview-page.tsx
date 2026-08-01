'use client'

import { useState } from 'react'
import { Sparkles, Pause } from 'lucide-react'
import { AreaChart } from '@/components/area-chart'
import { StatusBadge } from '@/components/primitives'
import { chartData, sequences, weekDays } from '@/lib/data'
import { cn } from '@/lib/utils'

const ranges = ['Days', 'Weeks', 'Months'] as const

export function OverviewPage() {
  const [range, setRange] = useState<(typeof ranges)[number]>('Days')
  const [activeDay, setActiveDay] = useState(4) // Fri highlighted

  const activeSequences = sequences.filter((s) => s.status !== 'draft').slice(0, 2)
  const displaySequences = [activeSequences[0], activeSequences[1], sequences.find((s) => s.status === 'draft')!]

  return (
    <div className="flex flex-col gap-6">
      {/* Statistics */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">Statistics</h2>
            <p className="text-sm text-muted-foreground">
              Growth and onboarding over time
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
            {ranges.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  range === r
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Date row */}
        <div className="mt-4 flex gap-2">
          {weekDays.map((d, i) => (
            <button
              key={d}
              type="button"
              onClick={() => setActiveDay(i)}
              className={cn(
                'flex-1 rounded-lg py-2 text-center text-sm font-medium transition-colors',
                activeDay === i
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground',
              )}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-5 flex items-center gap-5 text-xs">
          <span className="flex items-center gap-2 text-muted-foreground">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            New members
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <span className="inline-block h-0.5 w-4 rounded-full bg-[var(--success)]" />
            Onboarded
          </span>
        </div>

        <div className="mt-2">
          <AreaChart data={chartData} />
        </div>
      </section>

      {/* Active sequences */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Active sequences</h2>
          <span className="text-sm text-muted-foreground">
            {sequences.filter((s) => s.status !== 'draft').length} running
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {displaySequences.map((seq) => (
            <div
              key={seq.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-medium">{seq.name}</h3>
                <StatusBadge status={seq.status} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {seq.description}
              </p>

              <div className="mt-4 flex items-center gap-1.5">
                {seq.dotColors.map((c, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span className="ml-1 text-xs text-muted-foreground">
                  {seq.steps} steps
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                {seq.status === 'draft' ? (
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Pause className="h-4 w-4" />
                    Paused
                  </span>
                ) : (
                  <span className="text-sm">
                    <span className="font-semibold text-foreground">
                      {seq.members}
                    </span>{' '}
                    <span className="text-muted-foreground">members</span>
                  </span>
                )}
                <button
                  type="button"
                  className="text-sm font-medium text-primary-light hover:underline"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upgrade bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary-light">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="font-medium">You&apos;re on the Free plan</p>
            <p className="text-sm text-muted-foreground">
              Unlock unlimited sequences, advanced analytics, and priority support.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Upgrade to Pro
        </button>
      </div>
    </div>
  )
}
