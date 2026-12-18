export type AtomEntry = {
  name: string
  summary: string
  /** Figma page, when that page is this one component. */
  figmaPage: string | null
}

export const atoms: AtomEntry[] = [
  {
    name: 'v-app-bar',
    summary: 'Web slots, dense 48, prominent 128',
    figmaPage: 'App bars',
  },
  {
    name: 'v-avatar',
    summary: 'Initials and icon',
    figmaPage: 'v-avatar',
  },
  {
    name: 'v-avatar-group',
    summary: '24 and 32, overlap -4',
    figmaPage: null,
  },
  {
    name: 'v-badge',
    summary: 'Count and dot',
    figmaPage: 'v-badge',
  },
  {
    name: 'v-btn',
    summary: 'elevated, flat, tonal, outlined, text, plain',
    figmaPage: null,
  },
  {
    name: 'v-checkbox',
    summary: 'On, off, indeterminate',
    figmaPage: 'v-checkbox',
  },
  {
    name: 'v-chip',
    summary: 'elevated, flat, tonal, outlined, text, plain',
    figmaPage: 'v-chip',
  },
  {
    name: 'v-divider',
    summary: 'Horizontal and vertical',
    figmaPage: null,
  },
  {
    name: 'v-icon',
    summary: 'Glyph sizes',
    figmaPage: 'v-icon',
  },
  {
    name: 'v-icon-btn',
    summary: '16, 24, 40, 48, 56',
    figmaPage: null,
  },
  {
    name: 'v-list-item',
    summary: 'Title, subtitle, prepend, append',
    figmaPage: 'v-list-item',
  },
  {
    name: 'v-navigation-drawer',
    summary: 'Side menu of v-list-item',
    figmaPage: 'v-navigation-drawer',
  },
  {
    name: 'v-progress-circular',
    summary: 'Determinate and indeterminate',
    figmaPage: null,
  },
  {
    name: 'v-progress-linear',
    summary: 'Determinate and indeterminate',
    figmaPage: null,
  },
  {
    name: 'v-radio',
    summary: 'Single choice in v-radio-group',
    figmaPage: 'v-radio',
  },
  {
    name: 'v-switch',
    summary: 'On and off',
    figmaPage: 'v-switch',
  },
  {
    name: 'v-tabs',
    summary: 'Text, icon, badge',
    figmaPage: 'Tabs',
  },
  {
    name: 'v-tooltip',
    summary: 'Hint on hover',
    figmaPage: 'v-tooltip',
  },
  {
    name: 'form_item',
    summary: 'Default, readonly, disabled',
    figmaPage: 'Form item',
  },
]

export const btnVariants = ['elevated', 'flat', 'tonal', 'outlined', 'text', 'plain'] as const
export const btnSizes = ['x-small', 'small', 'default', 'large', 'x-large'] as const

/** Vuetify 4 $icon-btn-sizes / $icon-btn-icon-sizes. */
export const iconBtnSizes: { size: (typeof btnSizes)[number]; box: number; icon: number }[] = [
  { size: 'x-small', box: 16, icon: 10 },
  { size: 'small', box: 24, icon: 16 },
  { size: 'default', box: 40, icon: 24 },
  { size: 'large', box: 48, icon: 28 },
  { size: 'x-large', box: 56, icon: 32 },
]
