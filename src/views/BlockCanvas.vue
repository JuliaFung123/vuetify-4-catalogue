<script setup lang="ts">
import { computed } from 'vue'
import {
  approvalFull,
  approvalShort,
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
      <p class="text-body-small text-medium-emphasis mb-8">Figma page: Blocks</p>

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
        <v-sheet class="side-card d-flex flex-column ga-4" color="surface-container" rounded="lg">
          <div class="d-flex flex-column ga-2">
            <div class="text-title-small">Sick Leave (CAT. A) Application</div>
            <v-chip class="align-self-start" size="x-small" variant="outlined" color="warning">
              LeaveAbbr
            </v-chip>
          </div>
          <v-chip class="status-label align-self-start" size="x-small" variant="text">
            <template #prepend>
              <span class="status-label-bar" />
            </template>
            Under Review
          </v-chip>
          <div class="d-flex flex-column ga-1">
            <div class="d-flex align-center ga-2">
              <span class="text-title-small flex-grow-1">Balance</span>
              <span class="text-headline-small">2</span>
              <span class="text-body-large">Days</span>
            </div>
            <div class="text-body-small text-medium-emphasis">Balance: 1 Days</div>
            <div class="text-body-small text-medium-emphasis">Pending: -13 Days</div>
          </div>
        </v-sheet>
      </template>

      <template v-else-if="block.name === 'claim-balance'">
        <v-sheet class="side-card d-flex flex-column ga-2" color="surface-container" rounded="lg">
          <div class="text-title-small">Balance</div>
          <div class="d-flex flex-column ga-1">
            <div class="d-flex align-center ga-2">
              <span class="text-body-large">HKD</span>
              <span class="text-headline-small">-2,124</span>
            </div>
            <div class="text-body-small text-medium-emphasis">Balance: HKD -9,999</div>
            <div class="text-body-small text-medium-emphasis">Pending: HKD 9,999</div>
          </div>
        </v-sheet>
      </template>

      <template v-else-if="block.name === 'approval'">
        <div class="d-flex flex-wrap align-start ga-6">
          <div>
            <p class="text-label-large text-medium-emphasis mb-3">show All=no</p>
            <v-sheet class="side-card d-flex flex-column ga-6" color="surface-container" rounded="lg">
              <div class="d-flex align-center justify-space-between">
                <span class="text-title-small">审批流程</span>
                <v-chip size="x-small" variant="tonal" color="warning">Under Review</v-chip>
              </div>
              <div class="d-flex flex-column ga-2 align-start">
                <div v-for="(step, index) in approvalShort" :key="index" class="approval-step">
                  <div class="approval-rail">
                    <v-avatar :color="step.color" size="small">
                      <span class="text-label-medium">{{ step.initials }}</span>
                    </v-avatar>
                    <span v-if="index < approvalShort.length - 1" class="approval-line" />
                  </div>
                  <div class="approval-copy d-flex flex-column ga-1">
                    <div class="text-body-medium">{{ step.title }}</div>
                    <div class="text-body-small text-medium-emphasis">{{ step.date }}</div>
                    <div v-if="step.message" class="text-body-medium">{{ step.message }}</div>
                  </div>
                </div>
                <v-btn class="align-self-start" variant="tonal" color="primary">Show All</v-btn>
              </div>
            </v-sheet>
          </div>

          <div>
            <p class="text-label-large text-medium-emphasis mb-3">show All=yes</p>
            <v-sheet class="side-card d-flex flex-column ga-6" color="surface-container" rounded="lg">
              <div class="d-flex align-center justify-space-between">
                <span class="text-title-small">审批流程</span>
                <v-chip size="x-small" variant="tonal" color="warning">Under Review</v-chip>
              </div>
              <div class="d-flex flex-column ga-2 align-start">
                <div v-for="(step, index) in approvalFull" :key="index" class="approval-step">
                  <div class="approval-rail">
                    <v-avatar :color="step.color" size="small">
                      <span class="text-label-medium">{{ step.initials }}</span>
                    </v-avatar>
                    <span v-if="index < approvalFull.length - 1" class="approval-line" />
                  </div>
                  <div class="approval-copy d-flex flex-column ga-1">
                    <div class="text-body-medium">{{ step.title }}</div>
                    <div class="text-body-small text-medium-emphasis">{{ step.date }}</div>
                    <div v-if="step.message" class="text-body-medium">{{ step.message }}</div>
                  </div>
                </div>
                <v-btn class="align-self-start" variant="tonal" color="primary">Show All</v-btn>
              </div>
            </v-sheet>
          </div>
        </div>
      </template>
    </template>

    <p v-else class="text-body-large">No block named {{ name }}.</p>
  </v-container>
</template>

<style scoped>
.side-card {
  width: 320px;
  padding: 24px;
}

.textfield-label {
  font-size: 14px;
  font-weight: 400;
  line-height: 14px;
  letter-spacing: 0;
}

.status-label.v-chip {
  height: 16px;
  padding-inline: 0;
}

.status-label-bar {
  width: 8px;
  height: 16px;
  background: rgb(var(--v-theme-warning));
}

.approval-step {
  display: flex;
  gap: 12px;
  width: 100%;
}

.approval-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 32px;
  flex: none;
}

.approval-line {
  width: 2px;
  flex: 1;
  min-height: 16px;
  margin-top: 4px;
  background: rgba(var(--v-theme-on-surface), 0.12);
}

.approval-copy {
  min-width: 0;
  flex: 1;
}

.side-card :deep(.v-btn) {
  flex: none;
  align-self: flex-start;
  min-width: 0;
  width: auto;
}
</style>
