<script setup lang="ts">
import { computed } from 'vue'
import ApprovalCard from '@/views/ApprovalCard.vue'
import {
  approvalCollapsed,
  approvalExpanded,
  basicPeople,
  blocks,
  managerAvatars,
} from '@/catalogue/blocks'

const props = defineProps<{ name: string }>()

const block = computed(() => blocks.find((entry) => entry.name === props.name))
</script>

<template>
  <v-container class="py-8" style="max-width: 1080px">
    <template v-if="block">
      <p class="text-headline-small mb-1">{{ block.title }}</p>
      <p class="text-body-medium text-medium-emphasis mb-1">
        Library block from the Blocks page.
      </p>
      <p class="text-body-small text-medium-emphasis mb-8">
        {{ block.name === 'basic' ? 'Figma page: Blocks' : 'Figma page: Component' }}
      </p>

      <template v-if="block.name === 'basic'">
        <v-sheet class="side-card d-flex flex-column ga-6" color="surface-container" rounded="lg">
          <div class="text-title-small">Ref. ID: AL-201422822</div>
          <div v-for="person in basicPeople" :key="person.label" class="d-flex flex-column ga-2">
            <div class="textfield-label text-medium-emphasis">{{ person.label }}</div>
            <div class="d-flex align-center ga-3">
              <v-avatar :color="person.color" size="default">
                <span class="text-label-large">{{ person.initials }}</span>
              </v-avatar>
              <div>
                <div class="text-title-small">{{ person.name }}</div>
                <div class="text-body-small text-medium-emphasis">{{ person.role }}</div>
              </div>
            </div>
          </div>
          <div class="d-flex flex-column ga-2">
            <div class="textfield-label text-medium-emphasis">Manager</div>
            <v-avatar-group :items="managerAvatars" size="small" gap="-4" border="sm">
              <template #append>
                <span class="text-label-medium text-high-emphasis">+99</span>
              </template>
            </v-avatar-group>
          </div>
        </v-sheet>
      </template>

      <template v-else-if="block.name === 'leave-balance'">
        <v-sheet class="figma-card" color="surface-container" rounded="lg">
          <div class="text-title-medium">Leave Type Name</div>
          <v-chip class="leave-abbr" size="x-small" variant="outlined" rounded="md">LeaveAbbr</v-chip>
          <div class="balance-line">
            <span class="text-body-small text-medium-emphasis">Balance</span>
            <span class="text-title-large font-weight-bold">2</span>
            <span class="text-body-medium text-high-emphasis">Days</span>
          </div>
          <div class="balance-line">
            <span class="text-body-small text-medium-emphasis">Pending</span>
            <span class="text-title-medium text-error">-1</span>
            <span class="text-body-medium text-high-emphasis">Days</span>
          </div>
        </v-sheet>
      </template>

      <template v-else-if="block.name === 'claim-balance'">
        <v-sheet class="figma-card" color="surface-container" rounded="lg">
          <div class="text-title-medium">Claim Type Name</div>
          <div class="balance-line">
            <span class="text-body-small text-medium-emphasis">Balance</span>
            <span class="text-body-medium text-high-emphasis">HKD</span>
            <span class="text-title-large font-weight-bold text-error">-2,124</span>
          </div>
          <div class="balance-line">
            <span class="text-body-small text-medium-emphasis">Pending</span>
            <span class="text-body-medium text-high-emphasis">HKD</span>
            <span class="text-title-medium">123</span>
          </div>
        </v-sheet>
      </template>

      <template v-else-if="block.name === 'approval'">
        <div class="d-flex flex-wrap align-start ga-6">
          <div>
            <p class="text-label-large text-medium-emphasis mb-3">show All=no</p>
            <ApprovalCard :steps="approvalCollapsed" />
          </div>
          <div>
            <p class="text-label-large text-medium-emphasis mb-3">show All=yes</p>
            <ApprovalCard :steps="approvalExpanded" expanded />
          </div>
        </div>
      </template>
    </template>

    <p v-else class="text-body-large">No block named {{ name }}.</p>
  </v-container>
</template>

<style scoped>
.side-card,
.figma-card {
  width: 320px;
  padding: 24px;
}

.figma-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  color: rgb(var(--v-theme-on-surface));
}

.leave-abbr {
  color: #ff9800;
  border-color: #ff9800;
}

.balance-line {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  width: 100%;
}

.balance-line > :first-child {
  flex: 1 1 auto;
  min-width: 0;
}

.textfield-label {
  font-size: 14px;
  font-weight: 400;
  line-height: 14px;
  letter-spacing: 0;
}

.side-card :deep(.v-btn) {
  flex: none;
  align-self: flex-start;
  min-width: 0;
  width: auto;
}
</style>
