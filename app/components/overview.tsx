'use client'

import { dashboardData } from '../lib/data'

export function Overview() {
  const { overview } = dashboardData

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Members" value={overview.totalMembers} />
        <StatCard label="Active Members" value={overview.activeMembers} />
        <StatCard label="At Risk" value={overview.atRiskMembers} />
        <StatCard label="Recently Joined" value={overview.recentlyJoined} />
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
    </div>
  )
}
