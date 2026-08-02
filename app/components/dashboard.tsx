'use client'

import { Overview } from './overview'
import { Sidebar } from './sidebar'
import { Header } from './header'

export function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <Overview />
      </main>
    </div>
  )
}
