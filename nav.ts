export type PageId =
  | 'overview'
  | 'sequences'
  | 'members'
  | 'analytics'
  | 'radar'
  | 'settings'

export const pageTitles: Record<PageId, string> = {
  overview: 'Overview',
  sequences: 'Sequences',
  members: 'Members',
  analytics: 'Analytics',
  radar: 'Radar',
  settings: 'Settings',
}
