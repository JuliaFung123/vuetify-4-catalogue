export type BlockEntry = {
  name: string
  title: string
  summary: string
}

export const blocks: BlockEntry[] = [
  {
    name: 'basic',
    title: 'side_Cards/basic',
    summary: 'Applicant, operator, manager',
  },
  {
    name: 'leave-balance',
    title: 'side_Cards/LeaveBalance',
    summary: 'Leave Type Name, balance and pending',
  },
  {
    name: 'claim-balance',
    title: 'side_Cards/ClaimBalance',
    summary: 'Claim Type Name, balance and pending',
  },
  {
    name: 'approval',
    title: 'side_Cards/approval',
    summary: 'Collapsed and expanded approval timeline',
  },
]

export type SidePerson = {
  label: string
  name: string
  role: string
  initials: string
  color: string
}

export const basicPeople: SidePerson[] = [
  {
    label: 'Applicant',
    name: 'Name (ID)',
    role: 'Job title @ Department',
    initials: 'N',
    color: 'primary',
  },
  {
    label: 'Operator',
    name: '如果是申請人就不用啦',
    role: 'Job title @ Department',
    initials: '申',
    color: 'secondary',
  },
]

export const managerAvatars = ['primary', 'secondary', 'warning', 'success'].map((color, index) => ({
  text: String.fromCharCode(65 + index),
  color,
  style: { borderColor: '#FFFFFF' },
}))

export type ApprovalRing = 'future' | 'review' | 'approved' | 'submitted'

export type ApprovalStep = {
  date: string
  time: string
  action?: string
  title: string
  subtitle: string
  comment?: string
  ring: ApprovalRing
}

const forwarded = {
  date: '2026/12/24',
  time: '23:56',
  action: 'was Forwarded by',
  title: 'Name (ID)',
  subtitle: 'Job title @ Department',
}

export const approvalCollapsed: ApprovalStep[] = [
  { ...forwarded, comment: 'comment', ring: 'review' },
  { ...forwarded, comment: 'comment', ring: 'review' },
]

export const approvalExpanded: ApprovalStep[] = [
  {
    date: '2026/12/24',
    time: '23:56',
    title: '未來審批步驟名稱',
    subtitle: 'Description (如有）',
    ring: 'future',
  },
  {
    date: '2026/12/24',
    time: '23:56',
    title: '未來審批步驟名稱',
    subtitle: 'Description (如有）',
    ring: 'future',
  },
  { ...forwarded, comment: 'comment', ring: 'approved' },
  { ...forwarded, ring: 'review' },
  {
    date: '2026/12/24',
    time: '23:56',
    action: 'was reviewed by',
    title: 'Name (ID)',
    subtitle: 'Job title @ Department',
    ring: 'review',
  },
  {
    date: '2026/12/24',
    time: '23:56',
    action: 'was Applied by',
    title: 'Name (ID)',
    subtitle: 'Job title @ Department',
    comment: 'comment',
    ring: 'submitted',
  },
]

export const approvalRings: Record<Exclude<ApprovalRing, 'future'>, string> = {
  review: '/cards/dot.svg',
  approved: '/cards/dot-approved.svg',
  submitted: '/cards/dot-submitted.svg',
}
