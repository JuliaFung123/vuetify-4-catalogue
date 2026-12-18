<script setup lang="ts">
import { computed } from 'vue'
import {
  buttonType,
  chipType,
  createdTokens,
  fontWeights,
  modifiedTokens,
  orderedThemeColors,
  themeEntries,
  tokenRgba,
  tokenText,
  typeScale,
  unchangedTokens,
} from '@/catalogue/theme'

const props = defineProps<{ name: string }>()

const entry = computed(() => themeEntries.find((item) => item.name === props.name))

function ink(hex: string, opacity = 100) {
  if (opacity < 45) return ''
  const value = Number.parseInt(hex.slice(1), 16)
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  return red * 299 + green * 587 + blue * 114 > 160000 ? '' : 'text-white'
}
</script>

<template>
  <v-container class="py-8" style="max-width: 1080px">
    <template v-if="entry">
      <p class="text-headline-small mb-1">{{ entry.title }}</p>
      <p class="text-body-medium text-medium-emphasis mb-8">
        <template v-if="entry.name === 'typography'">
          Vuetify 4 type scale. Each sample uses the class itself.
        </template>
        <template v-else-if="entry.name === 'color'">
          All 70 color tokens from the ESS Web color library, in Theme collection order. Each swatch is the light value, including overlay opacity.
        </template>
        <template v-else>
          Color tokens that were created or had their values changed. The codes are stored on the web color variables. They do not reference the M3 color file.
        </template>
      </p>

      <template v-if="entry.name === 'typography'">
        <div v-for="item in typeScale" :key="item.className" class="mb-6">
          <p :class="item.className" class="mb-1">The quick brown fox</p>
          <p class="text-body-small text-medium-emphasis">
            {{ item.className }} · {{ item.spec }}
            <template v-if="item.alias"> · {{ item.alias }}</template>
          </p>
        </div>

        <p class="text-title-small mt-8 mb-3">Weight</p>
        <div class="d-flex flex-column ga-2">
          <p
            v-for="weight in fontWeights"
            :key="weight.className"
            class="text-body-large mb-0"
            :class="weight.className"
          >
            {{ weight.className }} · {{ weight.label }}
          </p>
        </div>

        <p class="text-title-small mt-10 mb-1">Other than the type scale</p>
        <p class="text-body-medium text-medium-emphasis mb-6">
          Type the component draws. These are examples, not classes to apply.
        </p>

        <p class="text-title-small mb-3">v-btn</p>
        <div class="d-flex flex-wrap align-end ga-4 mb-2">
          <div v-for="item in buttonType" :key="item.size" class="d-flex flex-column align-center ga-1">
            <v-btn :size="item.size" color="primary">{{ item.size }}</v-btn>
            <span class="text-body-small text-medium-emphasis">{{ item.spec }}</span>
          </div>
        </div>
        <p class="text-body-small text-medium-emphasis mb-8">
          Line height is normal. Default is label-large except that line height. The size prop changes only the font size.
        </p>

        <p class="text-title-small mb-3">v-chip</p>
        <div class="d-flex flex-wrap align-end ga-4 mb-2">
          <div v-for="item in chipType" :key="item.size" class="d-flex flex-column align-center ga-1">
            <v-chip :size="item.size" color="primary">{{ item.size }}</v-chip>
            <span class="text-body-small text-medium-emphasis">{{ item.spec }}</span>
          </div>
        </div>
        <p class="text-body-small text-medium-emphasis mb-8">
          Same sizes as v-btn. Weight stays 400. Line height is normal.
        </p>

        <p class="text-title-small mb-3">v-list-item</p>
        <div class="d-flex flex-wrap align-end ga-6 mb-8">
          <div class="d-flex flex-column align-center ga-1">
            <v-list width="220" density="comfortable" class="border" rounded="lg">
              <v-list-item title="List item" />
            </v-list>
            <span class="text-body-small text-medium-emphasis">title 16 / 24 · 400</span>
          </div>
          <div class="d-flex flex-column align-center ga-1">
            <v-list width="220" density="comfortable" class="border" rounded="lg">
              <v-list-item title="List item" subtitle="Subtitle" lines="two" />
            </v-list>
            <span class="text-body-small text-medium-emphasis">subtitle 14 / 16 · 400</span>
          </div>
          <div class="d-flex flex-column align-center ga-1">
            <v-list width="220" density="comfortable" nav class="border" rounded="lg">
              <v-list-item title="List item" />
            </v-list>
            <span class="text-body-small text-medium-emphasis">nav title 13 / 16 · 500</span>
          </div>
        </div>

        <p class="text-title-small mb-3">v-list-subheader</p>
        <div class="d-flex flex-wrap align-end ga-6 mb-8">
          <div class="d-flex flex-column align-center ga-1">
            <v-list width="220" class="border" rounded="lg">
              <v-list-subheader>Theme</v-list-subheader>
            </v-list>
            <span class="text-body-small text-medium-emphasis">14 / 22 · 400</span>
          </div>
          <div class="d-flex flex-column align-center ga-1">
            <v-list width="220" nav class="border" rounded="lg">
              <v-list-subheader>Theme</v-list-subheader>
            </v-list>
            <span class="text-body-small text-medium-emphasis">nav 12 / 22 · 400</span>
          </div>
        </div>

        <p class="text-title-small mb-3">v-toolbar-title</p>
        <div class="d-flex flex-column align-start ga-1 mb-8">
          <v-toolbar flat density="comfortable" width="280" class="border" rounded="lg">
            <v-toolbar-title>Title</v-toolbar-title>
          </v-toolbar>
          <span class="text-body-small text-medium-emphasis">20 / 28 · 400</span>
        </div>

        <p class="text-title-small mb-3">v-label</p>
        <div class="d-flex flex-column align-start ga-1 mb-2">
          <v-checkbox label="Checked" hide-details density="comfortable" />
          <span class="text-body-small text-medium-emphasis">16 / 24 · 400</span>
        </div>
        <p class="text-body-small text-medium-emphasis mb-8">
          Checkbox, radio, and switch share this label. Tracking is 0.15px. body-large tracking is 0.5px.
        </p>

        <p class="text-title-small mb-3">v-tooltip</p>
        <div class="tooltip-preview d-flex flex-column align-start ga-1 mb-8">
          <v-tooltip text="Tooltip" :model-value="true" location="end" :open-on-hover="false">
            <template #activator="{ props: tip }">
              <v-btn v-bind="tip" variant="text">Label</v-btn>
            </template>
          </v-tooltip>
          <span class="text-body-small text-medium-emphasis">14px · line height 1.6</span>
        </div>

        <p class="text-title-small mb-3">v-avatar</p>
        <div class="d-flex flex-column align-start ga-1">
          <v-avatar color="primary">A</v-avatar>
          <span class="text-body-small text-medium-emphasis">16 · 400 · line height normal</span>
        </div>
      </template>

      <template v-else-if="entry.name === 'color'">
        <v-row>
          <v-col v-for="color in orderedThemeColors" :key="color.name" cols="12" sm="6" md="4">
            <v-sheet
              class="pa-4"
              rounded="lg"
              border
              min-height="96"
              :style="{ backgroundColor: tokenRgba(color.light, color.lightOpacity ?? 100) }"
            >
              <p class="text-title-small mb-1" :class="ink(color.light, color.lightOpacity ?? 100)">{{ color.name }}</p>
              <p class="text-body-small mb-0" :class="ink(color.light, color.lightOpacity ?? 100)">
                {{ tokenText(color.light, color.lightOpacity ?? 100) }}
                · dark {{ tokenText(color.dark, color.darkOpacity ?? 100) }}
              </p>
            </v-sheet>
          </v-col>
        </v-row>
      </template>

      <template v-else-if="entry.name === 'other-token'">
        <p class="text-title-small mb-3">Created</p>
        <v-table class="mb-8" density="compact">
          <thead>
            <tr>
              <th>Token</th>
              <th>Light</th>
              <th>Dark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="token in createdTokens" :key="token.name">
              <td>{{ token.name }}</td>
              <td>{{ tokenText(token.light, token.lightOpacity ?? 100) }}</td>
              <td>{{ tokenText(token.dark, token.darkOpacity ?? 100) }}</td>
            </tr>
          </tbody>
        </v-table>

        <p class="text-title-small mb-3">Modified</p>
        <v-table class="mb-4" density="compact">
          <thead>
            <tr>
              <th>Token</th>
              <th>Light</th>
              <th>Dark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="token in modifiedTokens" :key="token.name">
              <td>{{ token.name }}</td>
              <td>{{ tokenText(token.light, token.lightOpacity ?? 100) }}</td>
              <td>{{ tokenText(token.dark, token.darkOpacity ?? 100) }}</td>
            </tr>
          </tbody>
        </v-table>
        <p class="text-body-small text-medium-emphasis mb-8">
          primary-base follows primary in both modes. secondary-base light follows secondary. Dark secondary-base stays #565E71.
        </p>

        <p class="text-title-small mb-3">Already in the library. Values were not changed.</p>
        <v-table class="mb-4" density="compact">
          <thead>
            <tr>
              <th>Token</th>
              <th>Light</th>
              <th>Dark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="token in unchangedTokens" :key="token.name">
              <td>{{ token.name }}</td>
              <td>{{ tokenText(token.light, token.lightOpacity ?? 100) }}</td>
              <td>{{ tokenText(token.dark, token.darkOpacity ?? 100) }}</td>
            </tr>
          </tbody>
        </v-table>
      </template>
    </template>

    <p v-else class="text-body-large">No theme page named {{ name }}.</p>
  </v-container>
</template>

<style scoped>
.tooltip-preview {
  min-height: 48px;
}
</style>
