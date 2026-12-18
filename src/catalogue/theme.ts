export type ThemeEntry = {
  name: string
  title: string
  summary: string
}

export const themeEntries: ThemeEntry[] = [
  { name: 'typography', title: 'Typography', summary: 'Vuetify 4 text classes' },
  { name: 'color', title: 'Color', summary: 'Library light colors' },
  { name: 'other-token', title: 'other token', summary: 'Created and modified color tokens' },
]

/** Vuetify 4 default type scale. Spec lines match the library board. */
export const typeScale: { className: string; spec: string; alias?: string }[] = [
  { className: 'text-display-large', spec: '57 / 64 · 400', alias: 'text-h1' },
  { className: 'text-display-medium', spec: '45 / 52 · 400' },
  { className: 'text-display-small', spec: '36 / 44 · 400', alias: 'text-h2' },
  { className: 'text-headline-large', spec: '32 / 40 · 400' },
  { className: 'text-headline-medium', spec: '28 / 36 · 400', alias: 'text-h3' },
  { className: 'text-headline-small', spec: '24 / 32 · 400', alias: 'text-h4' },
  { className: 'text-title-large', spec: '22 / 28 · 400', alias: 'text-h5' },
  { className: 'text-title-medium', spec: '16 / 24 · 500' },
  { className: 'text-title-small', spec: '14 / 20 · 500' },
  { className: 'text-body-large', spec: '16 / 24 · 400', alias: 'body-1' },
  { className: 'text-body-medium', spec: '14 / 20 · 400', alias: 'body-2' },
  { className: 'text-body-small', spec: '12 / 16 · 400', alias: 'caption' },
  { className: 'text-label-large', spec: '14 / 20 · 500' },
  { className: 'text-label-medium', spec: '12 / 16 · 500', alias: 'caption-500' },
  { className: 'text-label-small', spec: '11 / 16 · 500', alias: 'overline' },
]

export const fontWeights = [
  { className: 'font-weight-regular', label: '400' },
  { className: 'font-weight-medium', label: '500' },
  { className: 'font-weight-bold', label: '700' },
]

/** Type a component draws. These are not type-scale classes. */
export const buttonType = [
  { size: 'x-small', spec: '10 · 500' },
  { size: 'small', spec: '12 · 500' },
  { size: 'default', spec: '14 · 500' },
  { size: 'large', spec: '16 · 500' },
  { size: 'x-large', spec: '18 · 500' },
] as const

export const chipType = [
  { size: 'x-small', spec: '10 · 400' },
  { size: 'small', spec: '12 · 400' },
  { size: 'default', spec: '14 · 400' },
  { size: 'large', spec: '16 · 400' },
  { size: 'x-large', spec: '18 · 400' },
] as const

export type ColorToken = {
  name: string
  light: string
  dark: string
  /** 0–100. Omitted when the library color is opaque. */
  lightOpacity?: number
  darkOpacity?: number
}

/** Values copied from ESS Web Color. Light is the catalogue swatch. */
export const modifiedTokens: ColorToken[] = [
  { name: 'primary', light: '#435E91', dark: '#ACC7FF' },
  { name: 'on-primary', light: '#FFFFFF', dark: '#0F2F60' },
  { name: 'secondary', light: '#565E71', dark: '#BEC6DC' },
  { name: 'on-secondary', light: '#FFFFFF', dark: '#283041' },
  { name: 'error', light: '#BA1A1A', dark: '#FFB4AB' },
  { name: 'on-error', light: '#FFFFFF', dark: '#690005' },
  { name: 'background', light: '#F9F9FF', dark: '#111318' },
  { name: 'surface', light: '#F9F9FF', dark: '#111318' },
  { name: 'surface-bright', light: '#F9F9FF', dark: '#37393E' },
  { name: 'surface-light', light: '#F3F3FA', dark: '#1A1B20' },
  { name: 'surface-variant', light: '#E1E2EC', dark: '#44474F' },
  { name: 'on-surface', light: '#1A1B20', dark: '#E2E2E9' },
  { name: 'on-background', light: '#1A1B20', dark: '#E2E2E9' },
  { name: 'on-surface-variant', light: '#44474F', dark: '#C4C6D0' },
  { name: 'primary-base', light: '#435E91', dark: '#ACC7FF' },
  { name: 'secondary-base', light: '#565E71', dark: '#565E71' },
]

export const createdTokens: ColorToken[] = [
  { name: 'primary-container', light: '#D8E2FF', dark: '#2A4678' },
  { name: 'on-primary-container', light: '#2A4678', dark: '#D8E2FF' },
  { name: 'tertiary', light: '#715574', dark: '#DEBCDF' },
  { name: 'on-tertiary', light: '#FFFFFF', dark: '#402844' },
  { name: 'surface-container-lowest', light: '#FFFFFF', dark: '#0C0E13' },
  { name: 'surface-container-low', light: '#F3F3FA', dark: '#1A1B20' },
  { name: 'surface-container', light: '#EDEDF4', dark: '#1E2025' },
  { name: 'surface-container-high', light: '#E8E7EE', dark: '#282A2F' },
  { name: 'surface-container-highest', light: '#E2E2E9', dark: '#33353A' },
  { name: 'outline', light: '#74777F', dark: '#8E9099' },
  { name: 'outline-variant', light: '#C4C6D0', dark: '#44474F' },
  { name: 'inverse-surface', light: '#2F3036', dark: '#E2E2E9' },
  { name: 'scrim', light: '#000000', dark: '#000000' },
]

/** Already in the library. These values were not changed. */
export const unchangedTokens: ColorToken[] = [
  { name: 'border-color', light: '#1C2436', dark: '#FFFFFF' },
  { name: 'info', light: '#2196F3', dark: '#2196F3' },
  { name: 'success', light: '#4CAF50', dark: '#4CAF50' },
  { name: 'warning', light: '#FB8C00', dark: '#FB8C00' },
  { name: 'on-info', light: '#FFFFFF', dark: '#FFFFFF' },
  { name: 'on-success', light: '#FFFFFF', dark: '#FFFFFF' },
  { name: 'on-warning', light: '#1C2436', dark: '#1C2436' },
  { name: 'primary-lighten-1', light: '#396FDD', dark: '#396FDD' },
  { name: 'primary-lighten-2', light: '#6899F2', dark: '#6899F2' },
  { name: 'primary-lighten-3', light: '#9CC3FF', dark: '#9CC3FF' },
  { name: 'primary-lighten-4', light: '#C4DBFF', dark: '#C4DBFF' },
  { name: 'primary-lighten-5', light: '#EBF3FF', dark: '#EBF3FF' },
  { name: 'primary-darken-1', light: '#1C3E9D', dark: '#1C3E9D' },
  { name: 'primary-darken-2', light: '#26387D', dark: '#26387D' },
  { name: 'primary-darken-3', light: '#2F325B', dark: '#2F325B' },
  { name: 'primary-darken-4', light: '#312C46', dark: '#312C46' },
  { name: 'secondary-lighten-1', light: '#60B3ED', dark: '#60B3ED' },
  { name: 'secondary-lighten-2', light: '#84C9F6', dark: '#84C9F6' },
  { name: 'secondary-lighten-3', light: '#ADE0FF', dark: '#ADE0FF' },
  { name: 'secondary-lighten-4', light: '#C1E8FF', dark: '#C1E8FF' },
  { name: 'secondary-lighten-5', light: '#D6EFFF', dark: '#D6EFFF' },
  { name: 'secondary-darken-1', light: '#327DB3', dark: '#327DB3' },
  { name: 'secondary-darken-2', light: '#2F5F82', dark: '#2F5F82' },
  { name: 'secondary-darken-3', light: '#294152', dark: '#294152' },
  { name: 'secondary-darken-4', light: '#1B252C', dark: '#1B252C' },
  { name: 'Theme/*button-bg', light: '#F5F5F5', dark: '#202124' },
  { name: 'Theme/header-bg', light: '#FAFAFA', dark: '#26272B' },
  { name: 'Theme/chip', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 6, darkOpacity: 7 },
  { name: 'Theme/icon-active', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 55 },
  { name: 'Theme/icon-inactive', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 30, darkOpacity: 50 },
  { name: 'Theme/divider', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 12, darkOpacity: 20 },
  { name: 'Theme/light-divider', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 6, darkOpacity: 7 },
  { name: 'Theme/input-outline', light: '#1C2436', dark: '#FFFFFF', lightOpacity: 38, darkOpacity: 38 },
  { name: 'Theme/text--high-emphasis', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 87 },
  { name: 'Theme/text--medium-emphasis', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 60, darkOpacity: 70 },
  { name: 'Theme/text--disabled', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 38, darkOpacity: 50 },
  { name: 'Theme/hover', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 4, darkOpacity: 4 },
  { name: 'Theme/active', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 8, darkOpacity: 8 },
  { name: 'Theme/foucs-bg', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 10, darkOpacity: 14 },
  { name: 'Theme/foucs-primary-bg', light: '#435E91', dark: '#ACC7FF', lightOpacity: 10, darkOpacity: 14 },
  { name: 'Theme/input-bg', light: '#1A1B20', dark: '#E2E2E9', lightOpacity: 6, darkOpacity: 6 },
]

export const themeColors: ColorToken[] = [
  ...modifiedTokens,
  ...createdTokens,
  ...unchangedTokens,
]

/** Theme collection order. The color page follows this, not the created/modified groups. */
export const libraryColorOrder = [
  'primary',
  'on-primary',
  'secondary',
  'on-secondary',
  'border-color',
  'background',
  'surface',
  'Theme/header-bg',
  'Theme/*button-bg',
  'on-surface',
  'Theme/text--high-emphasis',
  'Theme/text--medium-emphasis',
  'Theme/text--disabled',
  'Theme/divider',
  'Theme/light-divider',
  'Theme/chip',
  'Theme/icon-active',
  'Theme/icon-inactive',
  'Theme/foucs-primary-bg',
  'Theme/foucs-bg',
  'Theme/active',
  'Theme/hover',
  'Theme/input-outline',
  'Theme/input-bg',
  'primary-lighten-5',
  'primary-lighten-4',
  'primary-lighten-3',
  'primary-lighten-2',
  'primary-lighten-1',
  'primary-base',
  'primary-darken-1',
  'primary-darken-2',
  'primary-darken-3',
  'primary-darken-4',
  'secondary-lighten-5',
  'secondary-lighten-4',
  'secondary-lighten-3',
  'secondary-lighten-2',
  'secondary-lighten-1',
  'secondary-base',
  'secondary-darken-1',
  'secondary-darken-2',
  'secondary-darken-3',
  'secondary-darken-4',
  'surface-bright',
  'surface-light',
  'surface-variant',
  'on-surface-variant',
  'error',
  'info',
  'success',
  'warning',
  'on-error',
  'on-info',
  'on-success',
  'on-warning',
  'on-background',
  'primary-container',
  'on-primary-container',
  'tertiary',
  'on-tertiary',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'outline',
  'outline-variant',
  'inverse-surface',
  'scrim',
] as const

const themeColorByName = new Map(themeColors.map((token) => [token.name, token]))

export const orderedThemeColors: ColorToken[] = libraryColorOrder.map((name) => {
  const token = themeColorByName.get(name)
  if (!token) throw new Error(`Missing library color ${name}`)
  return token
})

export function tokenText(hex: string, opacity = 100) {
  return opacity === 100 ? hex : `${hex} ${opacity}%`
}

export function tokenRgba(hex: string, opacity = 100) {
  const value = Number.parseInt(hex.slice(1), 16)
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  const alpha = opacity / 100
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}
