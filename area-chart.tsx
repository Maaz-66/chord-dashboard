'use client'

import { useId, useState } from 'react'
import type { ChartPoint } from '@/lib/data'

const WIDTH = 640
const HEIGHT = 240
const PAD_X = 12
const PAD_TOP = 20
const PAD_BOTTOM = 28

function buildPath(
  values: number[],
  max: number,
  close: boolean,
): string {
  const stepX = (WIDTH - PAD_X * 2) / (values.length - 1)
  const points = values.map((v, i) => {
    const x = PAD_X + i * stepX
    const y =
      PAD_TOP + (1 - v / max) * (HEIGHT - PAD_TOP - PAD_BOTTOM)
    return [x, y] as const
  })

  let d = points
    .map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`))
    .join(' ')

  if (close) {
    const lastX = points[points.length - 1][0]
    const firstX = points[0][0]
    const baseY = HEIGHT - PAD_BOTTOM
    d += ` L ${lastX} ${baseY} L ${firstX} ${baseY} Z`
  }
  return d
}

export function AreaChart({ data }: { data: ChartPoint[] }) {
  const gradientId = useId()
  const [hover, setHover] = useState<number | null>(null)

  const max =
    Math.max(...data.map((d) => Math.max(d.newMembers, d.onboarded))) * 1.15

  const newValues = data.map((d) => d.newMembers)
  const onboardedValues = data.map((d) => d.onboarded)
  const stepX = (WIDTH - PAD_X * 2) / (data.length - 1)

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-56 w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="Chart of new members and onboarded members over the week"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = PAD_TOP + t * (HEIGHT - PAD_TOP - PAD_BOTTOM)
          return (
            <line
              key={t}
              x1={PAD_X}
              x2={WIDTH - PAD_X}
              y1={y}
              y2={y}
              stroke="var(--border)"
              strokeWidth={1}
            />
          )
        })}

        {/* area fill for new members */}
        <path d={buildPath(newValues, max, true)} fill={`url(#${gradientId})`} />

        {/* new members line */}
        <path
          d={buildPath(newValues, max, false)}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* onboarded dashed line */}
        <path
          d={buildPath(onboardedValues, max, false)}
          fill="none"
          stroke="var(--success)"
          strokeWidth={2.5}
          strokeDasharray="6 6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* hover markers + interaction */}
        {data.map((d, i) => {
          const x = PAD_X + i * stepX
          const yNew =
            PAD_TOP + (1 - d.newMembers / max) * (HEIGHT - PAD_TOP - PAD_BOTTOM)
          const yOnb =
            PAD_TOP + (1 - d.onboarded / max) * (HEIGHT - PAD_TOP - PAD_BOTTOM)
          const isActive = hover === i
          return (
            <g key={d.label}>
              {isActive && (
                <line
                  x1={x}
                  x2={x}
                  y1={PAD_TOP}
                  y2={HEIGHT - PAD_BOTTOM}
                  stroke="var(--primary)"
                  strokeWidth={1}
                  strokeOpacity={0.4}
                />
              )}
              <circle
                cx={x}
                cy={yNew}
                r={isActive ? 5 : 3}
                fill="var(--primary)"
                stroke="var(--card)"
                strokeWidth={2}
              />
              <circle
                cx={x}
                cy={yOnb}
                r={isActive ? 5 : 3}
                fill="var(--success)"
                stroke="var(--card)"
                strokeWidth={2}
              />
              <rect
                x={x - stepX / 2}
                y={0}
                width={stepX}
                height={HEIGHT}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
            </g>
          )
        })}
      </svg>

      <div className="mt-2 flex justify-between px-3 text-xs text-muted-foreground">
        {data.map((d, i) => (
          <span
            key={d.label}
            className={hover === i ? 'font-medium text-foreground' : ''}
          >
            {d.label}
          </span>
        ))}
      </div>

      {hover !== null && (
        <div className="mt-3 flex items-center gap-4 rounded-lg border border-border bg-secondary px-3 py-2 text-xs">
          <span className="font-medium text-foreground">{data[hover].label}</span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {data[hover].newMembers} new
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
            {data[hover].onboarded} onboarded
          </span>
        </div>
      )}
    </div>
  )
}
