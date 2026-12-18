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
    summary: 'Leave days',
  },
  {
    name: 'claim-balance',
    title: 'side_Cards/ClaimBalance',
    summary: 'Claim amount',
  },
  {
    name: 'approval',
    title: 'side_Cards/approval',
    summary: 'Short list and full list',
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

export type ApprovalStep = {
  title: string
  date: string
  message?: string
  initials: string
  color: string
}

export const approvalShort: ApprovalStep[] = [
  {
    title: 'Name Mary has submitted the application',
    date: '2020/12/23   15:23',
    message: '全部Comment',
    initials: 'M',
    color: 'primary',
  },
  {
    title: 'Name Mary has submitted the application',
    date: '2020/12/23   15:23',
    initials: 'M',
    color: 'secondary',
  },
]

export const approvalFull: ApprovalStep[] = [
  {
    title: '未來審批步驟名稱',
    date: 'Description (如有）',
    initials: '未',
    color: 'secondary',
  },
  {
    title: '未來審批步驟名稱',
    date: 'Description (如有）',
    initials: '未',
    color: 'secondary',
  },
  {
    title: '未來審批步驟名稱',
    date: 'Description (如有）',
    initials: '未',
    color: 'secondary',
  },
  {
    title: 'Name Mary has submitted the application',
    date: 'present',
    initials: 'M',
    color: 'primary',
  },
  {
    title: 'Name Mary has submitted the application',
    date: '2020/12/23   15:23',
    message: 'I cannot make the decision.全部Comment 全部 Commen t全部',
    initials: 'M',
    color: 'primary',
  },
  {
    title: 'Name Mary has submitted the application',
    date: '2020/12/23   15:23',
    initials: 'M',
    color: 'secondary',
  },
  {
    title: 'Name Mary has submitted the application',
    date: '2020/12/23   15:23',
    initials: 'M',
    color: 'primary',
  },
]
