'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Header } from '@/components/header'
import { RightPanel } from '@/components/right-panel'
import { OverviewPage } from '@/components/pages/overview-page'
import { SequencesPage } from '@/components/pages/sequences-page'
import { MembersPage } from '@/components/pages/members-page'
import { AnalyticsPage } from '@/components/pages/analytics-page'
import { SettingsPage } from '@/components/pages/settings-page'
import { RadarPage } from '@/components/pages/radar-page'
import { ThemeProvider } from '@/components/theme-context'
import { ToastProvider } from '@/components/toast'
import { pageTitles, type PageId } from '@/lib/nav'

const pageSubtitles: Record<PageId, string> = {
  overview: 'Track growth, onboarding, and active automations at a glance.',
  sequences: 'Design and manage your automated member journeys.',
  members: 'Browse and segment everyone in your community.',
  analytics: 'Understand retention, funnels, and community health.',
  radar: 'Catch members before they churn.',
  settings: 'Configure Chord for your server.',
}

export function Dashboard() {
  const [page, setPage] = useState<PageId>('overview')
  const [panelOpen, setPanelOpen] = useState(false)

  function renderPage() {
    switch (page) {
      case 'overview':
        return <OverviewPage onNavigate={setPage} />
      case 'sequences':
        return <SequencesPage />
      case 'members':
        return <MembersPage />
      case 'analytics':
        return <AnalyticsPage />
      case 'radar':
        return <RadarPage />
      case 'settings':
        return <SettingsPage />
    }
  }

  return (
    <ThemeProvider>
      <ToastProvider>
      <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
        <Sidebar active={page} onNavigate={setPage} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header onToggleRightPanel={() => setPanelOpen(true)} />

          <div className="flex min-h-0 flex-1">
            <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
              <div className="mb-6">
                <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {pageTitles[page]}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {pageSubtitles[page]}
                </p>
              </div>
              {renderPage()}
            </main>

            <RightPanel
              open={panelOpen}
              onClose={() => setPanelOpen(false)}
            />
          </div>
        </div>
      </div>
      </ToastProvider>
    </ThemeProvider>
  )
}
