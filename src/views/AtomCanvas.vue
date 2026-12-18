<script setup lang="ts">
import { computed, ref } from 'vue'
import { atoms, btnSizes, btnVariants, iconBtnSizes } from '@/catalogue/atoms'

const props = defineProps<{ name: string }>()

const atom = computed(() => atoms.find((entry) => entry.name === props.name))

const checked = ref(true)
const mixed = ref(false)
const choice = ref('one')
const turnedOn = ref(true)
const drawerActive = ref('Home')
const drawerOpened = ref<string[]>([])
const tab = ref('one')

const leaveItems = [
  'Leave Form',
  'My Leave Application',
  'My Leave Balance',
  'Subordinate Leave Application',
  'Subordinate Leave Balance',
  'Leave Application On Behalf Form',
  'Leave Application On Behalf',
]

const drawerItems = [
  { title: 'Attendance', icon: 'mdi-clock-outline' },
  { title: 'Roster', icon: 'mdi-calendar-account-outline' },
  { title: 'Claim', icon: 'mdi-cash-multiple' },
]

const formItems = [
  { variant: 'Default', required: true },
  { variant: 'readonly', required: false },
  { variant: 'disabled', required: true },
] as const

const avatarGroupItems = ['primary', 'secondary', 'success', 'info', 'warning', 'error'].map(
  (color, index) => ({
    text: String.fromCharCode(65 + index),
    color,
    style: { borderColor: '#FFFFFF' },
  }),
)
</script>

<template>
  <v-container class="py-8" style="max-width: 1080px">
    <template v-if="atom">
      <p class="text-headline-small mb-1">{{ atom.name }}</p>
      <p class="text-body-medium text-medium-emphasis mb-1">
        <template v-if="atom.name === 'form_item'">
          Library component. This page renders <code>form_item</code> from the Figma master.
        </template>
        <template v-else>
          Vuetify 4 default. This page renders <code>{{ atom.name }}</code> directly.
        </template>
      </p>
      <p v-if="atom.figmaPage" class="text-body-small text-medium-emphasis mb-8">
        Figma page: {{ atom.figmaPage }}
      </p>
      <p v-else class="text-body-small text-medium-emphasis mb-8">
        <template v-if="atom.name === 'v-btn' || atom.name === 'v-icon-btn'">
          Figma page: Buttons. That page holds more than one component, so its name stayed.
        </template>
        <template v-else-if="atom.name === 'v-avatar-group'">
          Figma page: v-avatar. The set on that page is Avator group.
        </template>
        <template v-else>No single Figma page for this component yet.</template>
      </p>

      <template v-if="atom.name === 'v-btn'">
        <p class="text-title-small mb-3">variant</p>
        <div class="btn-master d-flex flex-wrap align-center ga-3 mb-8">
          <v-btn v-for="variant in btnVariants" :key="variant" :variant="variant">
            {{ variant }}
          </v-btn>
        </div>

        <p class="text-title-small mb-3">size</p>
        <div class="btn-master d-flex flex-wrap align-center ga-3 mb-8">
          <v-btn v-for="size in btnSizes" :key="size" :size="size">
            {{ size }}
          </v-btn>
        </div>

        <p class="text-title-small mb-3">prepend icon and disabled</p>
        <div class="btn-master d-flex flex-wrap align-center ga-3">
          <v-btn prepend-icon="mdi-plus">Button</v-btn>
          <v-btn disabled>Disabled</v-btn>
        </div>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-btn</code>. Do not create a new button component.</li>
            <li>Elevated fill is <code>surface-container-low</code>. The label is <code>primary</code>.</li>
            <li>Flat fill is <code>primary</code>. The label is <code>on-primary</code>.</li>
            <li>Tonal fill is <code>primary-container</code>. The label is <code>on-primary-container</code>.</li>
            <li>Outlined uses a <code>primary</code> border and a <code>primary</code> label.</li>
            <li>Text and plain use a <code>primary</code> label. Plain draws that label at 62% opacity.</li>
            <li>Set the library radius once: <code>VBtn: { rounded: 'xl' }</code>. That is 24px, the <code>radius_rounded</code> token. Vuetify’s own default is 4px. Do not add a border-radius on each button.</li>
            <li>Keep the variant prop: elevated, flat, tonal, outlined, text, or plain.</li>
            <li>Keep the size prop: x-small, small, default, large, or x-large. Those names match <code>v-icon-btn</code> and the pixels do not.</li>
            <li>The label starts from <code>text-label-large</code>, 14px at weight 500. The size prop changes only the font size: x-small 10, small 12, default 14, large 16, x-large 18.</li>
            <li>The <code>*v-btn/*</code> styles in Figma are that same scale. Do not set a font size on each button.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-icon-btn'">
        <p class="text-title-small mb-3">variant</p>
        <div class="icon-btn-master d-flex flex-wrap align-center ga-3 mb-8">
          <div v-for="variant in btnVariants" :key="variant" class="d-flex flex-column align-center ga-1">
            <v-icon-btn :variant="variant" icon="mdi-magnify" />
            <span class="text-label-small text-medium-emphasis">{{ variant }}</span>
          </div>
        </div>

        <p class="text-title-small mb-3">size</p>
        <p class="text-body-small text-medium-emphasis mb-3">
          Box size, then the icon size Vuetify draws inside it.
        </p>
        <div class="icon-btn-master d-flex flex-wrap align-end ga-6">
          <div
            v-for="item in iconBtnSizes"
            :key="item.size"
            class="d-flex flex-column align-center ga-1"
          >
            <v-icon-btn :size="item.size" icon="mdi-magnify" variant="text" />
            <span class="text-label-small">{{ item.size }}</span>
            <span class="text-body-small text-medium-emphasis">{{ item.box }} / {{ item.icon }}</span>
          </div>
        </div>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-icon-btn</code> when there is an icon and no label. Do not turn a <code>v-btn</code> into an icon button, and do not create a new component.</li>
            <li>Elevated fill is <code>surface-container-low</code>. The icon is <code>primary</code>.</li>
            <li>Flat fill is <code>primary</code>. The icon is <code>on-primary</code>.</li>
            <li>Tonal fill is <code>primary-container</code>. The icon is <code>on-primary-container</code>.</li>
            <li>Outlined uses a <code>primary</code> border. The icon is <code>Theme/text--medium-emphasis</code>.</li>
            <li>Text and plain use <code>Theme/text--medium-emphasis</code> for the icon.</li>
            <li>Set the library radius once: <code>VIconBtn: { rounded: 'lg' }</code>. That is 8px, the <code>radius_icon</code> token. Vuetify’s own default is a circle. Do not round each icon button by hand.</li>
            <li>Keep the size prop. The boxes are 16, 24, 40, 48, and 56. The icons inside are 10, 16, 24, 28, and 32.</li>
            <li>Do not resize these to the <code>v-btn</code> heights.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-app-bar'">
        <p class="text-title-small mb-3">platform Web, 64</p>
        <v-sheet class="overflow-hidden mb-8" border rounded="lg">
          <v-layout style="height: 64px">
            <v-app-bar flat>
              <template #prepend>
                <v-app-bar-nav-icon />
              </template>
              <v-app-bar-title>Title</v-app-bar-title>
              <template #append>
                <v-icon-btn icon="mdi-dots-vertical" variant="text" />
              </template>
            </v-app-bar>
          </v-layout>
        </v-sheet>

        <p class="text-title-small mb-3">Dense, 48</p>
        <v-sheet class="overflow-hidden mb-8" border rounded="lg">
          <v-layout style="height: 48px">
            <v-app-bar flat density="compact">
              <v-app-bar-title>Title</v-app-bar-title>
            </v-app-bar>
          </v-layout>
        </v-sheet>

        <p class="text-title-small mb-3">Prominent, 128</p>
        <v-sheet class="overflow-hidden mb-8" border rounded="lg">
          <v-layout style="height: 128px">
            <v-app-bar flat prominent>
              <v-app-bar-title>Title</v-app-bar-title>
            </v-app-bar>
          </v-layout>
        </v-sheet>

        <p class="text-title-small mb-3">Color</p>
        <div class="d-flex flex-column ga-4">
          <v-sheet class="overflow-hidden" border rounded="lg">
            <v-layout style="height: 64px">
              <v-app-bar flat color="#F5F5F5">
                <v-app-bar-title>Default</v-app-bar-title>
              </v-app-bar>
            </v-layout>
          </v-sheet>
          <v-sheet class="overflow-hidden" rounded="lg">
            <v-layout style="height: 64px">
              <v-app-bar flat color="info">
                <v-app-bar-title>Blue</v-app-bar-title>
              </v-app-bar>
            </v-layout>
          </v-sheet>
          <v-sheet class="overflow-hidden" rounded="lg">
            <v-layout style="height: 64px">
              <v-app-bar flat color="#FF9800">
                <v-app-bar-title>Orange</v-app-bar-title>
              </v-app-bar>
            </v-layout>
          </v-sheet>
        </div>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-app-bar</code>. The Figma page has two sets with that name.</li>
            <li>The layout bar is the platform set. Web is 1180 by 65. Its slots are prepend, title, default, append, and extension. <code>extended</code> shows the extension slot.</li>
            <li>Keep the title and the icons that are already in the layout. An empty slot on the screen stays empty.</li>
            <li>The other set is Color, Dense, Prominent, and Flat. Default is 64px tall. Dense is 48px, so pass <code>density="compact"</code>. Prominent is 128px. Flat keeps the 64px height and drops the shadow.</li>
            <li>Color on that set is a raw fill. Default is #F5F5F5. Blue is #2196F3, the same hex as info. Orange is #FF9800. Orange is not the warning token.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-tabs'">
        <v-tabs v-model="tab" color="primary">
          <v-tab value="one" class="text-label-large">Item one</v-tab>
          <v-tab value="two" class="text-label-large">
            <v-icon icon="mdi-circle" size="small" start />
            Item two
          </v-tab>
          <v-tab value="three" class="text-label-large">
            Item three
            <v-badge class="ms-2" color="error" content="2" inline />
          </v-tab>
        </v-tabs>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-tabs</code> and <code>v-tab</code>. Do not build a tab row from buttons.</li>
            <li>The Figma <code>v-tab</code> types are Text, icon+Text, text+badge, and the &lt; and &gt; scroll buttons. Selected is yes or no. Style is Default or Vuexy. This page shows Default.</li>
            <li>The label uses <code>text-label-large</code>. The icon is <code>v-icon</code> at <code>size="small"</code>, 20px. Keep the glyph the layout already uses.</li>
            <li>A text+badge tab puts <code>v-badge</code> inline after the label. The &lt; and &gt; variants are the scroll controls. Pass <code>show-arrows</code> when the row overflows. Do not add them as extra tabs.</li>
            <li>A selected Text tab on the master is 90 by 48.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-icon'">
        <div class="d-flex flex-wrap align-end ga-6">
          <div v-for="size in btnSizes" :key="size" class="d-flex flex-column align-center ga-1">
            <v-icon :size="size" icon="mdi-heart" />
            <span class="text-label-small text-medium-emphasis">{{ size }}</span>
          </div>
          <div class="d-flex flex-column align-center ga-1">
            <v-icon color="primary" icon="mdi-heart" />
            <span class="text-label-small text-medium-emphasis">primary</span>
          </div>
        </div>
      </template>

      <template v-else-if="atom.name === 'v-chip'">
        <p class="text-title-small mb-3">variant</p>
        <div class="d-flex flex-wrap align-center ga-3 mb-8">
          <v-chip v-for="variant in btnVariants" :key="variant" :variant="variant">
            {{ variant }}
          </v-chip>
        </div>
        <p class="text-title-small mb-3">size, color primary</p>
        <div class="d-flex flex-wrap align-center ga-3 mb-8">
          <v-chip
            v-for="size in btnSizes"
            :key="size"
            :size="size"
            color="primary"
          >
            {{ size }}
          </v-chip>
        </div>
        <p class="text-title-small mb-3">icon and closable</p>
        <div class="d-flex flex-wrap align-center ga-3 mb-8">
          <v-chip prepend-icon="mdi-tag">Label</v-chip>
          <v-chip
            v-for="size in btnSizes"
            :key="size"
            :size="size"
            closable
          >
            {{ size }}
          </v-chip>
          <v-chip closable color="primary">primary</v-chip>
          <v-chip closable color="#6750A4">purple</v-chip>
        </div>
        <p class="text-title-small mb-3">leading avatar</p>
        <div class="d-flex flex-wrap align-center ga-3">
          <v-chip
            v-for="size in btnSizes"
            :key="size"
            :size="size"
            pill
            rounded="pill"
          >
            <template #prepend>
              <v-avatar start color="primary">A</v-avatar>
            </template>
            {{ size }}
          </v-chip>
        </div>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-chip</code>. Do not create a new chip component.</li>
            <li>Set the library radius once: <code>VChip: &#123; rounded: 8 &#125;</code>. That is 8px on every size. Vuetify’s own default is a pill.</li>
            <li>The outlined stroke is the chip color at 38% opacity. Vuetify’s own outlined stroke is solid <code>currentColor</code>.</li>
            <li>The close icon uses the label size: x-small 10, small 12, default 14, large 16, x-large 18. It is not a fixed 18px.</li>
            <li>The close icon keeps the chip color and uses opacity 0.6. A purple chip stays purple. A disabled chip fades the whole chip, so its close icon stays at full opacity inside that fade.</li>
            <li>A leading <code>v-avatar</code> uses the pill. Pass <code>pill</code> so the avatar height equals the chip height and sits flush on the start edge. Pass <code>rounded="pill"</code> so the 8px library radius does not cut the circle. Chips without an avatar stay at 8px.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-avatar'">
        <div class="d-flex flex-wrap align-end ga-6">
          <div v-for="size in btnSizes" :key="size" class="d-flex flex-column align-center ga-2">
            <v-avatar :size="size" color="primary">
              <span class="text-on-primary">A</span>
            </v-avatar>
            <span class="text-label-small text-medium-emphasis">{{ size }}</span>
          </div>
          <div class="d-flex flex-column align-center ga-2">
            <v-avatar color="surface-variant">
              <v-icon icon="mdi-account" />
            </v-avatar>
            <span class="text-label-small text-medium-emphasis">icon</span>
          </div>
        </div>
      </template>

      <template v-else-if="atom.name === 'v-avatar-group'">
        <p class="text-title-small mb-3">default, 24</p>
        <v-avatar-group
          class="mb-8"
          :items="avatarGroupItems.slice(0, 5)"
          size="x-small"
          gap="-4"
          border="sm"
        >
          <template #append>
            <span class="text-label-medium text-high-emphasis">+99</span>
          </template>
        </v-avatar-group>

        <p class="text-title-small mb-3">large, 32</p>
        <v-avatar-group
          class="mb-8"
          :items="avatarGroupItems.slice(0, 5)"
          size="small"
          gap="-4"
          border="sm"
        >
          <template #append>
            <span class="text-label-medium text-high-emphasis">+99</span>
          </template>
        </v-avatar-group>

        <p class="text-title-small mb-3">limit</p>
        <v-avatar-group
          :items="avatarGroupItems"
          size="x-small"
          gap="-4"
          border="sm"
          limit="4"
        />

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-avatar-group</code>. Do not overlap <code>v-avatar</code> by hand, and do not create another group component.</li>
            <li>Figma Default is <code>size="x-small"</code>, 24px. Figma Large is <code>size="small"</code>, 32px. Those are <code>v-avatar</code> sizes. <code>v-avatar-group</code> default size is 40.</li>
            <li>Pass <code>gap="-4"</code>. That is the Figma overlap. Vuetify’s own gap is -12.</li>
            <li>Pass <code>border="sm"</code>. That is the 1px stroke. Set each avatar’s border color to white. A variable on the group does not work, because the avatar’s theme resets it.</li>
            <li>The Figma <code>+99</code> is a <code>text-label-medium</code> label in the append slot, 12px at weight 500. It is not an avatar.</li>
            <li>Pass <code>limit</code> when the extra count should be an avatar. <code>limit</code> includes that overflow avatar. Do not rebuild the hidden faces 6 to 10 as another component.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-badge'">
        <div class="d-flex flex-wrap align-center ga-10">
          <v-badge color="primary" content="6">
            <v-icon-btn icon="mdi-bell-outline" variant="text" />
          </v-badge>
          <v-badge color="primary" dot>
            <v-icon-btn icon="mdi-message-outline" variant="text" />
          </v-badge>
          <v-badge color="primary" content="12" inline>
            <span class="text-body-medium">Inline</span>
          </v-badge>
        </div>
      </template>

      <template v-else-if="atom.name === 'v-divider'">
        <p class="text-body-medium mb-4">Above</p>
        <v-divider class="mb-4" />
        <p class="text-body-medium mb-6">Below</p>
        <div class="d-flex align-center" style="height: 48px">
          <span class="text-body-medium">Left</span>
          <v-divider class="mx-4" vertical />
          <span class="text-body-medium">Right</span>
        </div>
      </template>

      <template v-else-if="atom.name === 'v-checkbox'">
        <div class="d-flex flex-column align-start">
          <v-checkbox v-model="checked" label="Checked" hide-details />
          <v-checkbox v-model="mixed" indeterminate label="Indeterminate" hide-details />
          <v-checkbox disabled label="Disabled" hide-details />
        </div>
      </template>

      <template v-else-if="atom.name === 'v-radio'">
        <v-radio-group v-model="choice" hide-details>
          <v-radio label="One" value="one" />
          <v-radio label="Two" value="two" />
          <v-radio disabled label="Disabled" value="three" />
        </v-radio-group>
      </template>

      <template v-else-if="atom.name === 'v-switch'">
        <div class="d-flex flex-column align-start">
          <v-switch v-model="turnedOn" color="primary" hide-details label="On" />
          <v-switch color="primary" disabled hide-details label="Disabled" />
        </div>
      </template>

      <template v-else-if="atom.name === 'v-tooltip'">
        <v-tooltip location="top" text="Tooltip">
          <template #activator="{ props: tip }">
            <v-btn v-bind="tip" variant="text">Hover</v-btn>
          </template>
        </v-tooltip>
      </template>

      <template v-else-if="atom.name === 'v-list-item'">
        <p class="text-title-small mb-3">one line and two lines</p>
        <v-list density="comfortable" width="360" class="border mb-8" rounded="lg">
          <v-list-item title="List item" />
          <v-list-item title="List item" subtitle="Subtitle" lines="two" />
        </v-list>

        <p class="text-title-small mb-3">prepend, append, active, disabled</p>
        <v-list density="comfortable" width="360" class="border" rounded="lg">
          <v-list-item title="List item" subtitle="Subtitle" lines="two">
            <template #prepend>
              <v-icon icon="mdi-account-outline" size="small" />
            </template>
            <template #append>
              <v-icon icon="mdi-chevron-right" size="small" />
            </template>
          </v-list-item>
          <v-list-item title="List item" subtitle="Subtitle" lines="two" active color="primary">
            <template #prepend>
              <v-icon icon="mdi-account-outline" size="small" />
            </template>
          </v-list-item>
          <v-list-item title="List item" subtitle="Subtitle" lines="two" disabled>
            <template #prepend>
              <v-icon icon="mdi-account-outline" size="small" />
            </template>
          </v-list-item>
        </v-list>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-list-item</code> inside <code>v-list</code>. Do not draw a menu row as a new component.</li>
            <li>The title uses <code>text-body-large</code>, 16px at weight 400. The subtitle uses <code>text-body-medium</code>, 14px at weight 400.</li>
            <li>Put the icon in the prepend or append slot as <code>v-icon</code> with <code>size="small"</code>. That is 20px. <code>prepend-icon</code> draws the default 24px icon. The gap after the icon is 12px. Vuetify’s spacer is 32px, so set <code>--v-list-prepend-gap: 12px</code> on the item.</li>
            <li>Use <code>density="comfortable"</code>. A one-line row is 44px. Pass <code>lines="two"</code> for a subtitle. That row is 60px, with 16px horizontal padding and 8px vertical padding.</li>
            <li>Pass <code>active</code> and <code>color="primary"</code> for the selected row. The title, subtitle, and icon turn primary. Hover and focus belong to the component.</li>
            <li><code>color</code> also paints the overlay, because the overlay uses the text color. Set the overlay background back to <code>on-surface</code> so the selected fill stays the neutral wash. Disabled stays at Vuetify’s 60% opacity.</li>
            <li>The standard item has no radius. <code>v-list</code> with <code>nav</code> rounds the item. That is the drawer case, not this page.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-navigation-drawer'">
        <v-sheet class="overflow-hidden" border rounded="lg" max-width="560">
          <v-layout style="height: 480px">
            <v-navigation-drawer permanent :mobile="false" width="260">
              <v-list v-model:opened="drawerOpened" density="comfortable" nav>
                <v-list-item
                  title="Home"
                  :active="drawerActive === 'Home'"
                  :color="drawerActive === 'Home' ? 'primary' : undefined"
                  @click="drawerActive = 'Home'"
                >
                  <template #prepend>
                    <v-icon icon="mdi-view-dashboard-outline" size="small" />
                  </template>
                </v-list-item>

                <v-list-group value="Leave" class="drawer-section">
                  <template #activator="{ props: group }">
                    <v-list-item v-bind="group" title="Leave">
                      <template #prepend>
                        <v-icon icon="mdi-calendar-remove-outline" size="small" />
                      </template>
                    </v-list-item>
                  </template>
                  <v-list-item
                    v-for="title in leaveItems"
                    :key="title"
                    :lines="title.length > 28 ? 'two' : undefined"
                    :active="drawerActive === title"
                    :color="drawerActive === title ? 'primary' : undefined"
                    @click="drawerActive = title"
                  >
                    <v-list-item-title :class="{ 'text-wrap': title.length > 28 }">{{ title }}</v-list-item-title>
                  </v-list-item>
                </v-list-group>

                <v-list-item
                  v-for="item in drawerItems"
                  :key="item.title"
                  :title="item.title"
                  :active="drawerActive === item.title"
                  :color="drawerActive === item.title ? 'primary' : undefined"
                  @click="drawerActive = item.title"
                >
                  <template #prepend>
                    <v-icon :icon="item.icon" size="small" />
                  </template>
                </v-list-item>
              </v-list>
            </v-navigation-drawer>
            <v-main />
          </v-layout>
        </v-sheet>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>v-navigation-drawer</code>. The rows inside it are <code>v-list-item</code>. Do not build a separate menu-item component.</li>
            <li>Put the rows in <code>v-list</code> with <code>nav</code> and <code>density="comfortable"</code>. Comfortable makes a one-line row 44px. <code>nav</code> adds the 8px side inset and the 4px gap.</li>
            <li>Vuetify’s width is 256. The Figma frame is 260, so pass <code>width="260"</code> for that frame.</li>
            <li>Leave is a <code>v-list-group</code>. The parent row is a <code>v-list-item</code> in the activator slot, and the children are <code>v-list-item</code>. The chevron is the group expand icon. Do not build a separate Leave component.</li>
            <li>When that group is open, the section radius is 10px and the background is <code>grey-lighten-4</code>, <code>#f5f5f5</code>. The group padding is 0 and the gap between its rows is 0. The collapsed row has no fill.</li>
            <li>Pass <code>active</code> and <code>color="primary"</code> for the selected row. The title and icon turn primary. The overlay stays <code>on-surface</code>, because <code>color</code> would otherwise tint that fill too.</li>
            <li>The standard item has no radius. <code>nav</code> rounds it with the root radius, 4px. The 10px radius in Figma sits on the group frame, not on <code>v-list-item</code>.</li>
          </ul>
        </v-sheet>
      </template>

      <template v-else-if="atom.name === 'v-progress-circular'">
        <div class="d-flex flex-wrap align-center ga-8">
          <v-progress-circular color="primary" indeterminate />
          <v-progress-circular color="primary" model-value="72" />
          <v-progress-circular color="primary" model-value="72" size="64" width="6" />
        </div>
      </template>

      <template v-else-if="atom.name === 'v-progress-linear'">
        <v-progress-linear class="mb-6" color="primary" indeterminate />
        <v-progress-linear color="primary" model-value="48" />
      </template>

      <template v-else-if="atom.name === 'form_item'">
        <div class="d-flex flex-wrap align-start ga-8">
          <div v-for="item in formItems" :key="item.variant">
            <p class="text-title-small mb-3">{{ item.variant }}</p>
            <div class="form-item">
              <div class="form-item-label-row">
                <span v-if="item.required" class="form-item-label text-error">*</span>
                <span class="form-item-label text-high-emphasis">Label</span>
                <v-icon icon="mdi-information-outline" size="20" class="text-medium-emphasis" />
              </div>
              <p class="text-body-medium text-medium-emphasis">Label Descriptions</p>
              <v-text-field
                v-if="item.variant !== 'readonly'"
                class="form-item-field"
                :class="{ 'form-item-field--disabled': item.variant === 'disabled' }"
                variant="outlined"
                density="comfortable"
                hide-details
                single-line
                placeholder="Placeholder"
                :disabled="item.variant === 'disabled'"
                :bg-color="item.variant === 'disabled' ? undefined : 'surface-container-lowest'"
              />
              <div v-else class="form-item-readonly text-body-large">Foo</div>
              <p class="text-body-medium text-medium-emphasis">Input value descriptions</p>
            </div>
          </div>
        </div>

        <v-sheet class="pa-4 mt-8" color="surface" rounded="lg" border>
          <p class="text-title-small mb-2">note</p>
          <ul class="note-list text-body-medium">
            <li>Use <code>form_item</code>. The Figma set is Default, readonly, and disabled. Do not draw a separate field component.</li>
            <li>The booleans are Required, Info, Label Descriptions, and Input value descriptions. Required is the asterisk. Info is the outlined info icon. The two descriptions are the text lines. They are on in this master.</li>
            <li>Slot holds the input. Default and disabled put an outlined <code>v-text-field</code> there. Readonly puts the value text there. The master value is Foo.</li>
            <li>The Default input slot fill is <code>surface-container-lowest</code>, white. It is the same token as the master. <code>surface</code> is the blue tint and is not this fill.</li>
            <li>The disabled input slot fill is Theme/input-bg at 6% of on-surface. The stroke on Default and disabled is Theme/input-outline at 38%.</li>
            <li>The label uses <code>*textfield-label</code>, 14px Regular, line height 100%. The descriptions use <code>text-body-medium</code>. The placeholder and the readonly value use <code>text-body-large</code>.</li>
            <li>The slot is 48px high, so the field uses <code>density="comfortable"</code>. Vuetify’s default outlined height is 56. The corner radius is 10px. The outlined field padding is 12px. Readonly slot padding is 4px.</li>
          </ul>
        </v-sheet>
      </template>

    </template>

    <p v-else class="text-body-large">No atom named {{ name }}.</p>
  </v-container>
</template>

<style scoped>
.note-list {
  margin: 0;
  padding-left: 1.25rem;
}
.note-list li + li {
  margin-top: 8px;
}

.btn-master :deep(.v-btn--variant-elevated:not(.v-btn--disabled)) {
  background: rgb(var(--v-theme-surface-container-low));
  color: rgb(var(--v-theme-primary));
  --v-elevation-overlay: transparent;
}

.btn-master :deep(.v-btn--variant-flat:not(.v-btn--disabled)) {
  background: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
}

.btn-master :deep(.v-btn--variant-tonal:not(.v-btn--disabled)) {
  background: rgb(var(--v-theme-primary-container));
  color: rgb(var(--v-theme-on-primary-container));
}

.btn-master :deep(.v-btn--variant-tonal > .v-btn__underlay) {
  opacity: 0;
}

.btn-master :deep(.v-btn--variant-outlined),
.btn-master :deep(.v-btn--variant-text),
.btn-master :deep(.v-btn--variant-plain) {
  color: rgb(var(--v-theme-primary));
}

.btn-master :deep(.v-btn--variant-outlined) {
  border-color: rgb(var(--v-theme-primary));
}

.icon-btn-master :deep(.v-icon-btn--variant-elevated) {
  background: rgb(var(--v-theme-surface-container-low));
  color: rgb(var(--v-theme-primary));
  --v-elevation-overlay: transparent;
}

.icon-btn-master :deep(.v-icon-btn--variant-flat) {
  background: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
}

.icon-btn-master :deep(.v-icon-btn--variant-tonal) {
  background: rgb(var(--v-theme-primary-container));
  color: rgb(var(--v-theme-on-primary-container));
}

.icon-btn-master :deep(.v-icon-btn--variant-tonal > .v-icon-btn__underlay) {
  opacity: 0;
}

.icon-btn-master :deep(.v-icon-btn--variant-outlined) {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  border-color: rgb(var(--v-theme-primary));
}

.icon-btn-master :deep(.v-icon-btn--variant-text),
.icon-btn-master :deep(.v-icon-btn--variant-plain) {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.icon-btn-master :deep(.v-icon-btn--variant-plain) {
  opacity: 1;
}
.drawer-section.v-list-group--open {
  border-radius: 10px;
  background-color: #f5f5f5;
  overflow: hidden;
}
:deep(.drawer-section .v-list-group__items > .v-list-item) {
  margin-top: 0;
  padding-inline-start: 40px;
}
:deep(.v-list-item--active > .v-list-item__overlay) {
  background-color: rgb(var(--v-theme-on-surface));
}
:deep(.v-list-item) {
  --v-list-prepend-gap: 12px;
}
.form-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 320px;
}
.form-item-label-row {
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 20px;
}
.form-item-label {
  font-size: 14px;
  font-weight: 400;
  line-height: 14px;
  letter-spacing: 0;
}
.form-item-readonly {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding-inline: 4px;
}
.form-item-field :deep(.v-field) {
  border-radius: 10px;
  --v-field-border-radius: 10px;
  background-color: rgb(var(--v-theme-surface-container-lowest));
  --v-field-padding-start: 12px;
  --v-field-padding-end: 12px;
}
.form-item-field--disabled :deep(.v-field) {
  background-color: rgba(var(--v-theme-on-surface), 0.06);
}
</style>
