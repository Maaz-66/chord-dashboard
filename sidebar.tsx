'use client'

import {
  LayoutDashboard,
  Workflow,
  Users,
  BarChart3,
  Radar,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/primitives'
import type { PageId } from '@/lib/nav'

const navItems: { id: PageId; label: string; icon: typeof LayoutDashboard; dot?: boolean }[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'sequences', label: 'Sequences', icon: Workflow },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'radar', label: 'Radar', icon: Radar, dot: true },
]

export function Sidebar({
  active,
  onNavigate,
}: {
  active: PageId
  onNavigate: (id: PageId) => void
}) {
  return (
    <aside className="flex w-14 shrink-0 flex-col items-center justify-between border-r border-border bg-sidebar py-4">
      <nav className="flex flex-col items-center gap-1">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
            <path
              d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-12 5-12 2.5 6 5 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
                isActive
                  ? 'bg-primary/15 text-primary-light'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
              )}
            >
              <Icon className="h-5 w-5" />
              {item.dot && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--destructive)] ring-2 ring-sidebar" />
              )}
            </button>
          )
        })}
      </nav>

      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          title="Settings"
          aria-label="Settings"
          aria-current={active === 'settings' ? 'page' : undefined}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
            active === 'settings'
              ? 'bg-primary/15 text-primary-light'
              : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
          )}
        >
          <Settings className="h-5 w-5" />
        </button>
        <Avatar initials="YO" size="sm" />
      </div>
    </aside>
  )
}
