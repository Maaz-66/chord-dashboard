'use client'

import { AudioWaveform, Search, Bell, PanelRight } from 'lucide-react'
import { Avatar } from '@/components/primitives'
import { server } from '@/lib/data'

export function Header({
  onToggleRightPanel,
}: {
  onToggleRightPanel?: () => void
}) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-4 md:px-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <AudioWaveform className="h-5 w-5 text-primary" />
          <span className="text-lg font-semibold tracking-tight">chord</span>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
          <span className="text-sm font-medium">{server.name}</span>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground lg:flex">
          <span className="font-medium text-foreground">
            {server.members.toLocaleString()}
          </span>
          members
          <span className="mx-1 h-3 w-px bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="font-medium text-primary-light">
            {server.active.toLocaleString()}
          </span>
          active
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Search className="h-[18px] w-[18px]" />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--destructive)]" />
        </button>
        {onToggleRightPanel && (
          <button
            type="button"
            aria-label="Toggle side panel"
            onClick={onToggleRightPanel}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground xl:hidden"
          >
            <PanelRight className="h-[18px] w-[18px]" />
          </button>
        )}
        <div className="ml-1 flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3">
          <Avatar initials="YO" size="xs" />
          <span className="hidden text-sm font-medium sm:inline">You</span>
        </div>
      </div>
    </header>
  )
}
