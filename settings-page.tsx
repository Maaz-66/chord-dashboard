'use client'

import { useState } from 'react'
import { Moon, Sun, Server, Hash, Bell, Check } from 'lucide-react'
import { useTheme } from '@/components/theme-context'
import { server } from '@/lib/data'
import { cn } from '@/lib/utils'

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 shrink-0 rounded-full transition-colors',
        checked ? 'bg-primary' : 'bg-secondary',
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

export function SettingsPage() {
  const { theme, toggleTheme } = useTheme()
  const [botName, setBotName] = useState('Chord')
  const [welcome, setWelcome] = useState(
    'Hey {{user}}, welcome to Alpha Traders! Tap the button below to pick your roles and get started.',
  )
  const [notifyAtRisk, setNotifyAtRisk] = useState(true)
  const [autoReengage, setAutoReengage] = useState(true)
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      {/* Bot config */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-base font-semibold">Bot configuration</h2>
        <p className="text-sm text-muted-foreground">
          Customize how Chord appears in your server.
        </p>
        <div className="mt-4 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Bot name</span>
            <input
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              className="h-10 rounded-lg border border-border bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none"
            />
          </label>
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Notify me about at-risk members</span>
            </div>
            <Toggle
              checked={notifyAtRisk}
              onChange={setNotifyAtRisk}
              label="Notify about at-risk members"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Auto-run re-engagement sequences</span>
            </div>
            <Toggle
              checked={autoReengage}
              onChange={setAutoReengage}
              label="Auto-run re-engagement"
            />
          </div>
        </div>
      </section>

      {/* Welcome message */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-base font-semibold">Welcome message</h2>
        <p className="text-sm text-muted-foreground">
          Sent as a DM when a member joins. Use {'{{user}}'} for their name.
        </p>
        <textarea
          value={welcome}
          onChange={(e) => setWelcome(e.target.value)}
          rows={4}
          className="mt-4 w-full resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
        />
      </section>

      {/* Server info */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-base font-semibold">Server info</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-light">
              <Server className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Server</p>
              <p className="text-sm font-medium">{server.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-light">
              <Hash className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Members</p>
              <p className="text-sm font-medium">
                {server.members.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-base font-semibold">Appearance</h2>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-secondary/50 p-3">
          <div className="flex items-center gap-2">
            {theme === 'dark' ? (
              <Moon className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Sun className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="text-sm capitalize">{theme} mode</span>
          </div>
          <Toggle
            checked={theme === 'dark'}
            onChange={toggleTheme}
            label="Toggle dark mode"
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          {saved ? <Check className="h-4 w-4" /> : null}
          {saved ? 'Saved' : 'Save changes'}
        </button>
      </div>
    </div>
  )
}
