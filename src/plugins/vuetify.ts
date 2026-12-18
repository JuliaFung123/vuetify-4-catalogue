import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { themeColors } from '../catalogue/theme'

const libraryColors = Object.fromEntries(
  themeColors
    .filter((token) => (token.lightOpacity ?? 100) === 100 && /^[a-z0-9-]+$/i.test(token.name))
    .map((token) => [token.name, token.light]),
)

function lightOpacity(name: string) {
  const token = themeColors.find((item) => item.name === name)
  if (!token) throw new Error(`Missing library color ${name}`)
  return (token.lightOpacity ?? 100) / 100
}

const borderColor = themeColors.find((token) => token.name === 'border-color')
if (!borderColor) throw new Error('Missing library color border-color')

/**
 * Opaque tokens go in theme colors (`--v-theme-*`).
 * `border-color` is also a Vuetify variable (`--v-border-color`). Putting it
 * only in colors leaves component borders on the default black.
 * State opacities follow the library overlay tokens.
 */
const libraryVariables = {
  'border-color': borderColor.light,
  'border-opacity': lightOpacity('Theme/divider'),
  'high-emphasis-opacity': lightOpacity('Theme/text--high-emphasis'),
  'medium-emphasis-opacity': lightOpacity('Theme/text--medium-emphasis'),
  'disabled-opacity': lightOpacity('Theme/text--disabled'),
  'hover-opacity': lightOpacity('Theme/hover'),
  'focus-opacity': lightOpacity('Theme/foucs-bg'),
  'selected-opacity': lightOpacity('Theme/active'),
  'activated-opacity': lightOpacity('Theme/active'),
}

/**
 * Light theme swatches from the library. Type scale, sizes, variants,
 * radius, and density stay on Vuetify 4 defaults.
 */
export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  defaults: {
    VBtn: { rounded: 'xl' },
    VIconBtn: { rounded: 'lg' },
    // Library chip radius. Vuetify’s own default is a pill (9999px).
    VChip: { rounded: 8 },
    VCheckbox: { color: 'primary' },
    VRadio: { color: 'primary' },
    VRadioGroup: { color: 'primary' },
    VSwitch: { color: 'primary' },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: libraryColors,
        variables: libraryVariables,
      },
    },
  },
})
