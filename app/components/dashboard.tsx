'use client'

import { useState } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'

export function Dashboard() {
  const [showRightPanel, setShowRightPanel] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header onToggleRightPanel={() => setShowRightPanel(!showRightPanel)} />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <p className="text-muted-foreground">Welcome to Chord — your Discord retention dashboard.</p>
          </div>
        </main>
      </div>
    </div>
  )
}
