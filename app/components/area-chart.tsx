'use client'

import React from 'react'

type Point = { label: string; newMembers: number; onboarded: number }

export function AreaChart({ data }: { data: Point[] }) {
  const width = 680
  const height = 220
  const padding = { top: 12, right: 24, bottom: 28, left: 36 }

  const values = data.flatMap((d) => [d.newMembers, d.onboarded])
  const max = Math.max(1, ...values)
  const innerWidth = width - padding.left - padding.right
  const innerHeight = height - padding.top - padding.bottom
  const stepX = data.length > 1 ? innerWidth / (data.length - 1) : innerWidth

  const x = (i: number) => Math.round(padding.left + i * stepX)
  const y = (v: number) => Math.round(padding.top + innerHeight - (v / max) * innerHeight)

  const buildPath = (accessor: (p: Point) => number) => {
    return data
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(accessor(d))}`)
      .join(' ')
  }

  const buildArea = (accessor: (p: Point) => number) => {
    if (data.length === 0) return ''
    const line = data
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(accessor(d))}`)
      .join(' ')
    const lastX = x(data.length - 1)
    const firstX = x(0)
    const baseline = padding.top + innerHeight
    return `${line} L ${lastX} ${baseline} L ${firstX} ${baseline} Z`
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" role="img" aria-label="New members and onboarded over time" className="w-full">
      {/* X axis labels */}
      {data.map((d, i) => (
        <text key={d.label} x={x(i)} y={height - 6} textAnchor="middle" className="text-xs fill-current text-muted-foreground">
          {d.label}
        </text>
      ))}

      {/* Y axis ticks */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const val = Math.round(max * t)
        const yy = y(val)
        return (
          <g key={t}>
            <line x1={padding.left} x2={width - padding.right} y1={yy} y2={yy} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
            <text x={padding.left - 8} y={yy + 4} textAnchor="end" className="text-xs fill-current text-muted-foreground">
              {val}
            </text>
          </g>
        )
      })}

      {/* Onboarded area */}
      <path d={buildArea((p) => p.onboarded)} fill="rgba(34,197,94,0.12)" stroke="none" />
      {/* New members area */}
      <path d={buildArea((p) => p.newMembers)} fill="rgba(139,92,246,0.10)" stroke="none" />

      {/* Lines */}
      <path d={buildPath((p) => p.onboarded)} fill="none" stroke="var(--success)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={buildPath((p) => p.newMembers)} fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

      {/* Markers */}
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={x(i)} cy={y(d.newMembers)} r={3} fill="var(--primary)" />
          <circle cx={x(i)} cy={y(d.onboarded)} r={3} fill="var(--success)" />
        </g>
      ))}
    </svg>
  )
}

export default AreaChart
