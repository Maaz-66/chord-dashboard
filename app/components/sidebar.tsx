'use client'

import Link from 'next/link'
import { navigationItems } from '../lib/nav'

export function Sidebar() {
  return (
    <aside className="w-64 bg-card border-r border-border">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-accent">Chord</h1>
      </div>
      <nav className="space-y-2 p-4">
        {navigationItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block px-4 py-2 rounded-md hover:bg-muted text-foreground transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
