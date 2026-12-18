<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { atoms } from '@/catalogue/atoms'
import { blocks } from '@/catalogue/blocks'
import { themeEntries } from '@/catalogue/theme'

const route = useRoute()
const router = useRouter()
const isLayout = computed(() => route.path.startsWith('/layout'))

function openLayout() {
  router.push('/layout/leave')
}
</script>

<template>
  <v-app>
    <template v-if="isLayout">
      <v-main class="layout-stage">
        <router-view />
      </v-main>
    </template>

    <template v-else>
      <v-navigation-drawer permanent width="300" color="surface">
        <div class="pa-3 pb-1">
          <v-btn block variant="flat" color="primary" @click="openLayout">Layout</v-btn>
        </div>
        <v-list nav density="comfortable">
          <v-list-subheader>Theme</v-list-subheader>
          <v-list-item
            v-for="item in themeEntries"
            :key="item.name"
            :to="`/theme/${item.name}`"
            :title="item.title"
            :subtitle="item.summary"
            rounded="lg"
          />

          <v-list-subheader>Atom</v-list-subheader>
          <v-list-item
            v-for="atom in atoms"
            :key="atom.name"
            :to="`/atom/${atom.name}`"
            :title="atom.name"
            :subtitle="atom.summary"
            rounded="lg"
          />

          <v-list-subheader>Block</v-list-subheader>
          <v-list-item
            v-for="block in blocks"
            :key="block.name"
            :to="`/block/${block.name}`"
            :title="block.title"
            :subtitle="block.summary"
            rounded="lg"
          />
        </v-list>
      </v-navigation-drawer>

      <v-app-bar flat border="b" height="64" color="surface">
        <v-app-bar-title>Vuetify 4 catalogue</v-app-bar-title>
      </v-app-bar>

      <v-main>
        <router-view />
      </v-main>
    </template>
  </v-app>
</template>

<style scoped>
.layout-stage {
  padding: 0;
}
</style>
