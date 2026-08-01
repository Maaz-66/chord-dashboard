'use client'

import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Avatar } from '@/components/primitives'
import {
  analyticsMetrics,
  funnelStages,
  activityFeed,
} from '@/lib/data'
import { cn } from '@/lib/utils'

function HealthScore({ score }: { score: number }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-semibold">{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  )
}

export function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsMetrics.map((m) => {
          const Icon =
            m.trend === 'up'
              ? TrendingUp
              : m.trend === 'down'
                ? TrendingDown
                : Minus
          return (
            <div
              key={m.label}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <p className="text-sm text-muted-foreground">{m.label}</p>
              <p className="mt-2 text-2xl font-semibold">{m.value}</p>
              <p
                className={cn(
                  'mt-1 flex items-center gap-1 text-xs font-medium',
                  m.trend === 'up' && 'text-[var(--success)]',
                  m.trend === 'down' && 'text-[var(--destructive)]',
                  m.trend === 'flat' && 'text-muted-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {m.change} this month
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Funnel */}
        <section className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="text-base font-semibold">Onboarding funnel</h2>
          <p className="text-sm text-muted-foreground">
            Where members drop off in their journey
          </p>
          <div className="mt-5 flex flex-col gap-3">
            {funnelStages.map((stage) => (
              <div key={stage.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-foreground">{stage.label}</span>
                  <span className="text-muted-foreground">
                    {stage.value.toLocaleString()} · {stage.pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${stage.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Health score */}
        <section className="flex flex-col items-center rounded-2xl border border-border bg-card p-5">
          <h2 className="self-start text-base font-semibold">Health score</h2>
          <p className="self-start text-sm text-muted-foreground">
            Overall community wellbeing
          </p>
          <div className="my-4">
            <HealthScore score={74} />
          </div>
          <div className="flex w-full items-center justify-between rounded-lg bg-secondary px-3 py-2 text-sm">
            <span className="text-muted-foreground">Trending</span>
            <span className="flex items-center gap-1 font-medium text-[var(--success)]">
              <TrendingUp className="h-4 w-4" />
              Good
            </span>
          </div>
        </section>
      </div>

      {/* Activity feed */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Live activity</h2>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--success)]" />
            Live
          </span>
        </div>
        <ul className="flex flex-col gap-1">
          {activityFeed.map((a, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary/50"
            >
              <Avatar initials={a.initials} size="sm" />
              <p className="flex-1 text-sm">
                <span className="font-medium text-foreground">{a.handle}</span>{' '}
                <span className="text-muted-foreground">{a.action}</span>
              </p>
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: a.color }}
              />
              <span className="w-16 shrink-0 text-right text-xs text-muted-foreground">
                {a.time}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
