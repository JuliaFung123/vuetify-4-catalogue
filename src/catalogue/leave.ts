export type LeaveChip = {
  label: string
  color: string
}

export type LeaveRow = {
  number: string
  title: string
  chip: LeaveChip
  subtitle: string
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  total: string
  unit: string
  submitDate: string
  submitTime: string
  status: string
}

export type LeaveTypeOption = {
  name: string
  chip: LeaveChip
  unit: string
  pending: string
  balance: string
}

export type ApprovalEvent = {
  kind: 'future' | 'person'
  title: string
  when?: string
  body?: string
}

const review = 'Under Review'

export const pendingRows: LeaveRow[] = [
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'SL', color: 'warning' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'Marriage', color: 'info' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Appli...', chip: { label: 'compensation', color: 'error' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave Application', chip: { label: 'Sick', color: 'success' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave', chip: { label: 'Sickleave 2', color: 'primary' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'SL', color: 'warning' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '00:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'Marriage', color: 'info' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Appli...', chip: { label: 'compensation', color: 'error' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'SL', color: 'warning' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
  { number: 'A13890-38109', title: 'Sick Leave (CAT. A) Application', chip: { label: 'SL', color: 'warning' }, subtitle: 'Leave Transaction Type', startDate: '2020/06/26', startTime: '09:00', endDate: '2020/06/27', endTime: '18:00', total: '2', unit: 'day', submitDate: '2020/05/31', submitTime: '18:00', status: review },
]

export const leaveTypes: LeaveTypeOption[] = Array.from({ length: 5 }, () => ({
  name: 'Sick Leave (CAT. A) Application',
  chip: { label: 'SL', color: 'warning' },
  unit: 'Day',
  pending: '0',
  balance: '5',
}))

export const applicationNotes = [
  'Employees are the most valuable assets of an organisation. Harmonious labour relations can be strengthened through employers’ efforts in implementing enlightened human resource management practices, thereby building a stable working environment.',
  'The Employment Ordinance (EO) provides the minimum standards on employment rights and benefits.',
  'Employees are entitled to paid sick leave to guard against loss of earnings due to illness under stipulated conditions. As a matter of fact, many enlightened employers are offering sick leave benefits which are more generous than those provided under the EO in order to enhance staff commitment. The purpose of this guide is to provide some useful guidelines on human resource management practices relating to sick leave.',
  'Whilst ensuring that employees are given their proper entitlements under the law and their contracts, it is equally important for employers to implement good human resource management practices relating to sick leave. Adopting such practices can help an organisation enhance staff morale and operational efficiency.',
]

export const collapsedApproval: ApprovalEvent[] = [
  {
    kind: 'person',
    title: 'Name Mary has submitted the application',
    when: '2020/12/23  15:23',
    body: 'comment',
  },
  {
    kind: 'person',
    title: 'Name Mary has submitted the application',
    when: '2020/12/23  15:23',
  },
]

export const expandedApproval: ApprovalEvent[] = [
  { kind: 'future', title: '未來審批步驟名稱', body: 'Description (如有)' },
  { kind: 'future', title: '未來審批步驟名稱', body: 'Description (如有)' },
  { kind: 'future', title: '未來審批步驟名稱', body: 'Description (如有)' },
  { kind: 'person', title: 'Name Mary has submitted the application', when: 'present' },
  {
    kind: 'person',
    title: 'Name Mary has submitted the application',
    when: '2020/12/23  15:23',
    body: 'I cannot make the decision. By indicating my acceptance of this statement, I certify that I have read the Company’s Personal Information Collection Statement and agree to its terms and conditions. I further certify that the information provided is true and complete to the best of my knowledge. (Click to read the statement)',
  },
  {
    kind: 'person',
    title: 'Name Mary has submitted the application',
    when: '2020/12/23  15:23',
  },
  {
    kind: 'person',
    title: 'Name Mary has submitted the application',
    when: '2020/12/23  15:23',
  },
]

export const navItems: { title: string; icon: string; active?: boolean; admin?: boolean }[] = [
  { title: 'Home', icon: 'mdi-home-outline' },
  { title: 'Calendar', icon: 'mdi-calendar-blank-outline' },
  { title: 'Leave', icon: 'mdi-calendar-remove-outline', active: true },
  { title: 'Leave 2', icon: 'mdi-calendar-plus-outline' },
  { title: 'Attendance', icon: 'mdi-map-marker-outline' },
  { title: 'Roster', icon: 'mdi-calendar-account-outline' },
  { title: 'Claim', icon: 'mdi-cash-multiple' },
  { title: 'My Application', icon: 'mdi-file-document-outline' },
  { title: 'Approval', icon: 'mdi-stamper' },
  { title: 'KPI', icon: 'mdi-chart-bar' },
  { title: 'Personal Center', icon: 'mdi-account-outline' },
  { title: 'Company Centre', icon: 'mdi-domain' },
  { title: 'Recruitment', icon: 'mdi-account-multiple-outline' },
  { title: 'Administration Panel', icon: 'mdi-tune' },
  { title: 'System Configuration', icon: 'mdi-cog-outline', admin: true },
  { title: 'Approval', icon: 'mdi-chevron-right', admin: true },
  { title: 'Attendance', icon: 'mdi-chevron-right', admin: true },
  { title: 'Claim', icon: 'mdi-chevron-right', admin: true },
  { title: 'Company Centre', icon: 'mdi-chevron-right', admin: true },
]
