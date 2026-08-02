export type SequenceStatus = 'active' | 'running' | 'draft' | 'paused'
export type MemberStatus = 'active' | 'at-risk' | 'inactive'

export type Sequence = {
  id: string
  name: string
  description: string
  status: SequenceStatus
  steps: number
  members: number
  dotColors: string[]
}

export type Member = {
  id: string
  username: string
  handle: string
  initials: string
  joined: string
  lastActive: string
  step: string
  status: MemberStatus
}

export type DmMessage = {
  from: 'bot' | 'member'
  text: string
  time: string
}

export function getDmHistory(member: Member): DmMessage[] {
  return [
    {
      from: 'bot',
      text: `Hey ${member.username}, welcome to ${server.name}! Tap below to pick your roles.`,
      time: member.joined,
    },
    {
      from: 'member',
      text: 'Thanks! Just joined, excited to be here.',
      time: member.joined,
    },
    {
      from: 'bot',
      text: `You're on ${member.step.toLowerCase()}. Complete it to unlock the alpha channels.`,
      time: member.lastActive,
    },
  ]
}

export type ChartPoint = {
  label: string
  newMembers: number
  onboarded: number
}

export const server = {
  name: 'Alpha Traders',
  members: 4821,
  active: 1204,
}

export const chartData: ChartPoint[] = [
  { label: 'Mon', newMembers: 42, onboarded: 28 },
  { label: 'Tue', newMembers: 58, onboarded: 39 },
  { label: 'Wed', newMembers: 49, onboarded: 44 },
  { label: 'Thu', newMembers: 73, onboarded: 51 },
  { label: 'Fri', newMembers: 91, onboarded: 62 },
  { label: 'Sat', newMembers: 68, onboarded: 58 },
  { label: 'Sun', newMembers: 84, onboarded: 71 },
]

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const chartRanges: Record<'Days' | 'Weeks' | 'Months', ChartPoint[]> = {
  Days: chartData,
  Weeks: [
    { label: 'W1', newMembers: 312, onboarded: 214 },
    { label: 'W2', newMembers: 289, onboarded: 231 },
    { label: 'W3', newMembers: 401, onboarded: 288 },
    { label: 'W4', newMembers: 465, onboarded: 342 },
    { label: 'W5', newMembers: 428, onboarded: 361 },
    { label: 'W6', newMembers: 512, onboarded: 404 },
  ],
  Months: [
    { label: 'Sep', newMembers: 1120, onboarded: 780 },
    { label: 'Oct', newMembers: 1340, onboarded: 910 },
    { label: 'Nov', newMembers: 1210, onboarded: 1004 },
    { label: 'Dec', newMembers: 1580, onboarded: 1188 },
    { label: 'Jan', newMembers: 1720, onboarded: 1310 },
    { label: 'Feb', newMembers: 1904, onboarded: 1502 },
  ],
}

export const sequences: Sequence[] = [
  {
    id: 'welcome-flow',
    name: 'Welcome flow',
    description: 'Greets new members and guides them through server setup.',
    status: 'active',
    steps: 3,
    members: 201,
    dotColors: ['var(--primary)', 'var(--primary)', 'var(--primary)'],
  },
  {
    id: 're-engagement',
    name: 'Re-engagement',
    description: 'Wins back members who have gone quiet for 7+ days.',
    status: 'running',
    steps: 5,
    members: 63,
    dotColors: [
      'var(--primary)',
      'var(--success)',
      'var(--warning)',
      'var(--primary-light)',
      'var(--destructive)',
    ],
  },
  {
    id: '7-day-milestone',
    name: '7-day milestone',
    description: 'Celebrates members reaching their first week.',
    status: 'draft',
    steps: 4,
    members: 0,
    dotColors: [
      'var(--muted-foreground)',
      'var(--muted-foreground)',
      'var(--muted-foreground)',
      'var(--muted-foreground)',
    ],
  },
  {
    id: 'power-user',
    name: 'Power user rewards',
    description: 'Recognizes highly active members with perks and roles.',
    status: 'active',
    steps: 6,
    members: 148,
    dotColors: [
      'var(--primary)',
      'var(--primary)',
      'var(--success)',
      'var(--primary)',
      'var(--primary-light)',
      'var(--success)',
    ],
  },
]

export const members: Member[] = [
  { id: '1', username: 'Luna', handle: '@luna_nft', initials: 'LN', joined: 'Feb 2', lastActive: '7d ago', step: 'Step 2 of 5', status: 'at-risk' },
  { id: '2', username: 'DeFi Bro', handle: '@defi_bro', initials: 'DB', joined: 'Jan 18', lastActive: '12d ago', step: 'Step 1 of 5', status: 'inactive' },
  { id: '3', username: 'CryptoMax', handle: '@cryptomax', initials: 'CM', joined: 'Jan 29', lastActive: '9d ago', step: 'Step 3 of 5', status: 'at-risk' },
  { id: '4', username: 'Alpha King', handle: '@alpha_king', initials: 'AK', joined: 'Feb 5', lastActive: '8d ago', step: 'Step 2 of 5', status: 'at-risk' },
  { id: '5', username: 'Sarah DeFi', handle: '@sarah_defi', initials: 'SD', joined: 'Feb 11', lastActive: '2h ago', step: 'Completed', status: 'active' },
  { id: '6', username: 'NFT Whale', handle: '@nft_whale', initials: 'NW', joined: 'Feb 9', lastActive: '40m ago', step: 'Completed', status: 'active' },
  { id: '7', username: 'Trader Joe', handle: '@trader_joe', initials: 'TJ', joined: 'Feb 14', lastActive: '5m ago', step: 'Step 3 of 3', status: 'active' },
  { id: '8', username: 'MoonBoy', handle: '@moonboy', initials: 'MB', joined: 'Jan 22', lastActive: '15d ago', step: 'Step 1 of 3', status: 'inactive' },
  { id: '9', username: 'Vega', handle: '@vega_trades', initials: 'VG', joined: 'Feb 12', lastActive: '1h ago', step: 'Step 2 of 3', status: 'active' },
  { id: '10', username: 'ShillMaster', handle: '@shillmaster', initials: 'SM', joined: 'Feb 1', lastActive: '6d ago', step: 'Step 4 of 5', status: 'at-risk' },
]

export const atRiskMembers = [
  { initials: 'LN', handle: '@luna_nft', days: '7d', level: 'warning' as const },
  { initials: 'DB', handle: '@defi_bro', days: '12d', level: 'destructive' as const },
  { initials: 'CM', handle: '@cryptomax', days: '9d', level: 'warning-alt' as const },
  { initials: 'AK', handle: '@alpha_king', days: '8d', level: 'warning' as const },
]

export const reEngagedMembers = [
  { initials: 'SD', handle: '@sarah_defi' },
  { initials: 'NW', handle: '@nft_whale' },
]

export const funnelStages = [
  { label: 'Joined server', value: 4821, pct: 100 },
  { label: 'Started onboarding', value: 3610, pct: 75 },
  { label: 'Completed intro', value: 2489, pct: 52 },
  { label: 'Reached day 7', value: 1642, pct: 34 },
  { label: 'Active at day 30', value: 1204, pct: 25 },
]

export const activityFeed = [
  { initials: 'TJ', handle: '@trader_joe', action: 'completed Welcome flow', time: '2m ago', color: 'var(--success)' },
  { initials: 'SD', handle: '@sarah_defi', action: 'was re-engaged', time: '14m ago', color: 'var(--primary)' },
  { initials: 'VG', handle: '@vega_trades', action: 'reached Step 2', time: '31m ago', color: 'var(--primary-light)' },
  { initials: 'NW', handle: '@nft_whale', action: 'joined Re-engagement', time: '1h ago', color: 'var(--primary)' },
  { initials: 'CM', handle: '@cryptomax', action: 'flagged at-risk', time: '2h ago', color: 'var(--warning)' },
  { initials: 'DB', handle: '@defi_bro', action: 'went inactive', time: '3h ago', color: 'var(--destructive)' },
]

export type Metric = {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'flat'
}

export const analyticsMetrics: Metric[] = [
  { label: 'New Members', value: '465', change: '+12.4%', trend: 'up' },
  { label: 'Retention Rate', value: '68%', change: '+3.1%', trend: 'up' },
  { label: 'Re-engaged', value: '63', change: '+8.7%', trend: 'up' },
  { label: 'Active Sequences', value: '3', change: '0', trend: 'flat' },
]

export const analyticsRanges: Record<'7d' | '30d' | '90d', Metric[]> = {
  '7d': [
    { label: 'New Members', value: '118', change: '+6.2%', trend: 'up' },
    { label: 'Retention Rate', value: '71%', change: '+1.4%', trend: 'up' },
    { label: 'Re-engaged', value: '19', change: '+2.1%', trend: 'up' },
    { label: 'Active Sequences', value: '3', change: '0', trend: 'flat' },
  ],
  '30d': analyticsMetrics,
  '90d': [
    { label: 'New Members', value: '1,412', change: '+18.9%', trend: 'up' },
    { label: 'Retention Rate', value: '64%', change: '-2.3%', trend: 'down' },
    { label: 'Re-engaged', value: '204', change: '+11.5%', trend: 'up' },
    { label: 'Active Sequences', value: '4', change: '+1', trend: 'up' },
  ],
}

export const healthByRange: Record<'7d' | '30d' | '90d', number> = {
  '7d': 81,
  '30d': 74,
  '90d': 69,
}
