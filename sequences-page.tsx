'use client'

import { useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  MessageSquare,
  Clock,
  Gift,
  UserPlus,
} from 'lucide-react'
import { StatusBadge } from '@/components/primitives'
import { Modal } from '@/components/modal'
import { useToast } from '@/components/toast'
import { sequences as initialSequences, type Sequence } from '@/lib/data'
import { cn } from '@/lib/utils'

type SequenceRecord = Sequence & {
  welcome: string
  followup24: string
  followup72: string
}

const defaultMessages = {
  welcome: 'Hey {{user}}, welcome to the server! Tap below to get started.',
  followup24: 'Still settling in? Here are a few channels worth checking out.',
  followup72: 'It has been a few days — reply here if you need anything at all.',
}

const seed: SequenceRecord[] = initialSequences.map((s) => ({
  ...s,
  ...defaultMessages,
}))

const emptyDraft = {
  name: '',
  welcome: 'Welcome message',
  followup24: '24hr followup message',
  followup72: '72hr followup message',
}

const builderIcons = [UserPlus, MessageSquare, Clock, Gift, MessageSquare, Gift]

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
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

export function SequencesPage() {
  const toast = useToast()
  const [sequences, setSequences] = useState<SequenceRecord[]>(seed)
  const [createOpen, setCreateOpen] = useState(false)
  const [editing, setEditing] = useState<SequenceRecord | null>(null)
  const [draft, setDraft] = useState(emptyDraft)

  function openCreate() {
    setDraft(emptyDraft)
    setCreateOpen(true)
  }

  function saveNew() {
    if (!draft.name.trim()) {
      toast('Please enter a sequence name.')
      return
    }
    const record: SequenceRecord = {
      id: `seq-${Date.now()}`,
      name: draft.name.trim(),
      description: draft.welcome.slice(0, 80),
      status: 'active',
      steps: 3,
      members: 0,
      dotColors: ['var(--primary)', 'var(--success)', 'var(--primary-light)'],
      welcome: draft.welcome,
      followup24: draft.followup24,
      followup72: draft.followup72,
    }
    setSequences((prev) => [record, ...prev])
    setCreateOpen(false)
    toast(`"${record.name}" sequence created.`)
  }

  function saveEdit() {
    if (!editing) return
    setSequences((prev) =>
      prev.map((s) =>
        s.id === editing.id
          ? { ...editing, description: editing.welcome.slice(0, 80) }
          : s,
      ),
    )
    toast(`"${editing.name}" updated.`)
    setEditing(null)
  }

  function toggleStatus(id: string) {
    setSequences((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s
        const next = s.status === 'paused' ? 'active' : 'paused'
        return { ...s, status: next }
      }),
    )
    const seq = sequences.find((s) => s.id === id)
    if (seq) {
      toast(
        seq.status === 'paused'
          ? `"${seq.name}" activated.`
          : `"${seq.name}" paused.`,
      )
    }
  }

  function remove(id: string) {
    const seq = sequences.find((s) => s.id === id)
    setSequences((prev) => prev.filter((s) => s.id !== id))
    if (seq) toast(`"${seq.name}" deleted.`)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">All sequences</h2>
          <p className="text-sm text-muted-foreground">
            Automate onboarding, re-engagement, and milestones.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Sequence
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {sequences.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No sequences yet. Create your first one to get started.
          </p>
        )}
        {sequences.map((seq, i) => (
          <div
            key={seq.id}
            className={cn(
              'flex flex-wrap items-center gap-4 p-4 transition-colors hover:bg-secondary/50',
              i !== sequences.length - 1 && 'border-b border-border',
            )}
          >
            <div className="flex items-center gap-1.5">
              {seq.dotColors.slice(0, 4).map((c, idx) => (
                <span
                  key={idx}
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-medium">{seq.name}</h3>
                <StatusBadge status={seq.status} />
              </div>
              <p className="truncate text-sm text-muted-foreground">
                {seq.description}
              </p>
            </div>
            <div className="hidden text-center sm:block">
              <p className="text-sm font-semibold">{seq.steps}</p>
              <p className="text-xs text-muted-foreground">steps</p>
            </div>
            <div className="hidden w-20 text-center md:block">
              <p className="text-sm font-semibold">{seq.members}</p>
              <p className="text-xs text-muted-foreground">members</p>
            </div>
            <Toggle
              checked={seq.status !== 'paused' && seq.status !== 'draft'}
              onChange={() => toggleStatus(seq.id)}
              label={`Toggle ${seq.name}`}
            />
            <button
              type="button"
              onClick={() => setEditing(seq)}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Pencil className="h-3.5 w-3.5" />
              View
            </button>
            <button
              type="button"
              onClick={() => remove(seq.id)}
              aria-label={`Delete ${seq.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[var(--destructive)]/40 hover:bg-[var(--destructive)]/10 hover:text-[var(--destructive)]"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Visual builder for the first active sequence */}
      {sequences.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {sequences[0].name}
            </span>
            <span>·</span>
            <span>Builder preview</span>
          </div>
          <ol className="flex flex-col gap-2">
            {[
              { title: 'Trigger: Member joins', detail: 'Starts when a new member joins' },
              { title: 'Send welcome DM', detail: sequences[0].welcome },
              { title: 'Wait 24 hours', detail: 'Delay before the next message' },
              { title: 'Send follow-up', detail: sequences[0].followup24 },
            ].map((step, i) => {
              const Icon = builderIcons[i]
              return (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-light">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                    <span className="rounded-md bg-background px-2 py-0.5 text-xs text-muted-foreground">
                      Step {i + 1}
                    </span>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      )}

      {/* Create modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New sequence"
        description="Set up an automated 3-step message flow."
      >
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Sequence name</span>
            <input
              autoFocus
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="e.g. New member onboarding"
              className="h-10 rounded-lg border border-border bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Step 1 · Welcome message</span>
            <textarea
              rows={2}
              value={draft.welcome}
              onChange={(e) => setDraft({ ...draft, welcome: e.target.value })}
              className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Step 2 · 24hr followup</span>
            <textarea
              rows={2}
              value={draft.followup24}
              onChange={(e) =>
                setDraft({ ...draft, followup24: e.target.value })
              }
              className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Step 3 · 72hr followup</span>
            <textarea
              rows={2}
              value={draft.followup72}
              onChange={(e) =>
                setDraft({ ...draft, followup72: e.target.value })
              }
              className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
            />
          </label>
          <div className="mt-1 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveNew}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Save Sequence
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit modal */}
      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title="Edit sequence"
        description="Update the messages in this flow."
      >
        {editing && (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Sequence name</span>
              <input
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                className="h-10 rounded-lg border border-border bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Step 1 · Welcome message</span>
              <textarea
                rows={2}
                value={editing.welcome}
                onChange={(e) =>
                  setEditing({ ...editing, welcome: e.target.value })
                }
                className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Step 2 · 24hr followup</span>
              <textarea
                rows={2}
                value={editing.followup24}
                onChange={(e) =>
                  setEditing({ ...editing, followup24: e.target.value })
                }
                className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Step 3 · 72hr followup</span>
              <textarea
                rows={2}
                value={editing.followup72}
                onChange={(e) =>
                  setEditing({ ...editing, followup72: e.target.value })
                }
                className="resize-none rounded-lg border border-border bg-secondary/50 p-3 text-sm leading-relaxed focus:border-primary focus:outline-none"
              />
            </label>
            <div className="mt-1 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveEdit}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Save Sequence
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
