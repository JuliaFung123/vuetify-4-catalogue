<script setup lang="ts">
import { approvalRings, type ApprovalStep } from '@/catalogue/blocks'

defineProps<{
  steps: ApprovalStep[]
  expanded?: boolean
}>()

function ringSrc(step: ApprovalStep) {
  return step.ring === 'future' ? '' : approvalRings[step.ring]
}

const emit = defineEmits<{ toggle: [] }>()
</script>

<template>
  <v-sheet class="approval-card" color="surface-container" rounded="lg">
    <div class="approval-head">
      <span class="text-title-small font-weight-bold flex-grow-1">Ref. ID: AL-201422822</span>
      <v-chip class="status-chip" size="x-small" variant="outlined" rounded="md">
        <template #prepend>
          <span class="status-bar" />
        </template>
        Under Review
      </v-chip>
    </div>
    <p class="approval-title text-title-medium">ApprovalTimeline</p>
    <div class="approval-list">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="approval-item"
        :class="{ 'approval-item--last': index === steps.length - 1 }"
      >
        <div class="approval-date text-body-small text-medium-emphasis">
          <div>{{ step.date }}</div>
          <div>{{ step.time }}</div>
        </div>
        <div class="approval-rail">
          <span class="approval-line" />
          <img
            v-if="step.ring === 'future'"
            class="approval-mark"
            src="/cards/dot-future.svg"
            width="38"
            height="38"
            alt=""
          />
          <span v-else class="approval-person">
            <img :src="ringSrc(step)" width="38" height="38" alt="" />
            <img class="approval-avatar" src="/cards/avatar.png" width="32" height="32" alt="" />
          </span>
        </div>
        <div class="approval-body">
          <div class="approval-copy" :class="{ 'approval-copy--future': step.ring === 'future' }">
            <p v-if="step.action" class="m3-body-small text-medium-emphasis">{{ step.action }}</p>
            <p class="text-title-small">{{ step.title }}</p>
            <p class="text-body-small text-medium-emphasis">{{ step.subtitle }}</p>
          </div>
          <div v-if="step.comment" class="approval-comment text-body-medium text-high-emphasis">
            {{ step.comment }}
          </div>
        </div>
      </div>
      <v-btn
        class="approval-toggle"
        variant="elevated"
        rounded="pill"
        @click="emit('toggle')"
      >
        <template #prepend>
          <img
            :src="expanded ? '/cards/arrow-up.svg' : '/cards/arrow-down.svg'"
            width="20"
            height="20"
            alt=""
          />
        </template>
        {{ expanded ? 'Show Less' : 'Show All' }}
      </v-btn>
    </div>
  </v-sheet>
</template>

<style scoped>
.approval-card {
  width: 320px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  color: rgb(var(--v-theme-on-surface));
}

.approval-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.status-chip {
  flex: none;
  height: 20px;
  padding-inline: 0 4px;
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
  border-color: rgba(var(--v-theme-on-surface), 0.26);
}

.status-bar {
  width: 6px;
  height: 20px;
  margin-inline-end: 4px;
  border-start-start-radius: 4px;
  border-end-start-radius: 4px;
  background: #ff0000;
}

.approval-title {
  width: 100%;
  margin: 0;
}

.approval-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.approval-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  min-height: 48px;
}

.approval-date {
  width: 72px;
  flex: none;
  min-height: 38px;
  padding-bottom: 16px;
  text-align: right;
}

.approval-rail {
  position: relative;
  display: flex;
  justify-content: center;
  align-self: stretch;
  width: 38px;
  flex: none;
  padding-bottom: 16px;
}

.approval-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: rgba(var(--v-theme-border-color), var(--v-border-opacity));
}

.approval-item--last .approval-line {
  bottom: auto;
  height: 38px;
}

.approval-mark,
.approval-person {
  position: relative;
  z-index: 1;
  width: 38px;
  height: 38px;
}

.approval-person img:first-child {
  display: block;
  width: 38px;
  height: 38px;
}

.approval-avatar {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 32px;
  height: 32px;
  border-radius: 99px;
  object-fit: cover;
}

.approval-body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  padding-bottom: 16px;
}

.approval-copy {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.approval-copy p {
  margin: 0;
}

.approval-copy--future {
  gap: 4px;
}

.m3-body-small {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: 0;
}

.approval-comment {
  width: 100%;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgb(var(--v-theme-surface-container-highest));
}

.approval-toggle {
  height: 36px;
  padding-inline: 16px;
  color: rgb(var(--v-theme-primary));
  background: rgb(var(--v-theme-surface-container-low));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 1px 3px 1px rgba(0, 0, 0, 0.15);
  letter-spacing: 0.1px;
  text-transform: none;
}

.approval-toggle :deep(.v-btn__prepend) {
  margin-inline-end: 8px;
}
</style>
