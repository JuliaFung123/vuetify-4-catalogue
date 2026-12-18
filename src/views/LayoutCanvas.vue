<script setup lang="ts">
import { computed } from 'vue'
import { layoutEntries } from '@/catalogue/layouts'
import LeavePage from './LeavePage.vue'

const props = defineProps<{ name: string }>()

const entry = computed(() => layoutEntries.find((item) => item.name === props.name))
</script>

<template>
  <LeavePage v-if="entry?.name === 'leave'" />
  <v-container v-else>
    <p class="text-body-large">This layout page is not in the catalogue.</p>
  </v-container>
</template>
