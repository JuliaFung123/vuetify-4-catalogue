<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import {
  applicationNotes,
  collapsedApproval,
  expandedApproval,
  leaveTypes,
  navItems,
  pendingRows,
  type LeaveRow,
  type LeaveTypeOption,
} from '@/catalogue/leave'

const section = ref<'leave' | 'leave2'>('leave')
const tab = ref<'pending' | 'complete'>('pending')
const listPage = ref(1)
const pageSize = ref(99)
const dialog = ref(false)
const typeDialog = ref(false)
const leave2Months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
const leave2Events: Record<string, string> = {
  '2026-12-02': '#9C27B0',
  '2026-12-04': '#26C6DA',
  '2026-12-10': 'primary',
  '2026-12-25': 'primary',
}
const dialogPage = ref(1)
const formOpen = ref(false)
const formStep = ref<1 | 2>(1)
const detailOpen = ref(false)
const detailRow = ref<LeaveRow | null>(null)
const showAll = ref(false)
const chosenType = ref<LeaveTypeOption | null>(null)
const transactionType = ref('text')
const leaveReason = ref('Reason Name')
const startDate = ref('2021-03-01')
const startTime = ref('')
const endDate = ref('2021-03-01')
const endTime = ref('09:30 AM')
const message = ref('')
const attachments = ref<string[]>([])

const rows = computed(() => (tab.value === 'pending' ? pendingRows : []))
const approval = computed(() => (showAll.value ? expandedApproval : collapsedApproval))
const adminStart = navItems.findIndex((item) => item.admin)

const balanceCards = [
  { color: '#FF9800' },
  { color: '#9E9D24' },
  { color: '#1565C0' },
  { color: '#673AB7' },
]

const popupTypes = [
  { color: '#FF9800' },
  { color: '#388E3C' },
  { color: '#C62828' },
]

const leave2Rows = [
  { date: '2020/06/26 09:00 - 2020/06/26 09:00', type: 'Sick Leave (CAT. A) Application', chip: '#FF9800', total: '2 Days' },
  { date: '2020/06/26 09:00 - 2020/06/26 09:00', type: 'Sick Leave (CAT. A) Application', chip: '#388E3C', total: '2 Days' },
  { date: '2020/06/26 09:00 - 2020/06/26 09:00', type: 'Sick Leave (CAT. A) Application', chip: '#C62828', total: '2 Days' },
  { date: '2020/06/26 09:00 - 2020/06/26 09:00', type: 'Sick Leave (CAT. A) Application', chip: '#1565C0', total: '2 Days' },
]

function navActive(title: string, active?: boolean) {
  if (title === 'Leave') return section.value === 'leave'
  if (title === 'Leave 2') return section.value === 'leave2'
  return Boolean(active)
}

function onNav(title: string) {
  if (title === 'Leave') section.value = 'leave'
  if (title === 'Leave 2') section.value = 'leave2'
}

function openDialog() {
  dialogPage.value = 1
  dialog.value = true
}

async function applyType(option: LeaveTypeOption) {
  chosenType.value = option
  formStep.value = 1
  message.value = ''
  attachments.value = []
  dialog.value = false
  await nextTick()
  formOpen.value = true
}

function openDetail(row: LeaveRow) {
  detailRow.value = row
  showAll.value = false
  formOpen.value = false
  detailOpen.value = true
}

function closeForm() {
  formOpen.value = false
  formStep.value = 1
}

function submitForm() {
  closeForm()
}

function onBrowse(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? []).map((file) => file.name)
  if (files.length) attachments.value = files
  input.value = ''
}
</script>

<template>
  <div class="leave-page">
    <aside class="leave-nav">
      <div class="pa-3 pb-0">
        <v-btn block variant="tonal" color="primary" to="/theme/typography">Library</v-btn>
      </div>
      <div class="leave-brand text-title-medium">essence</div>
      <nav>
        <template v-for="(item, index) in navItems" :key="`${item.title}-${index}`">
          <div v-if="index === adminStart" class="leave-admin text-label-small">ADMIN ONLY</div>
          <button
            type="button"
            class="leave-nav-item text-label-large"
            :class="{
              'leave-nav-item--active': navActive(item.title, item.active),
              'leave-nav-item--link': item.title === 'Leave' || item.title === 'Leave 2',
            }"
            @click="onNav(item.title)"
          >
            <v-icon :icon="item.icon" size="20" />
            <span>{{ item.title }}</span>
            <v-icon v-if="!item.admin" icon="mdi-chevron-left" size="18" class="ms-auto" />
          </button>
        </template>
      </nav>
    </aside>

    <div class="leave-main">
      <header class="leave-bar">
        <v-btn icon variant="text" aria-label="Menu">
          <v-icon icon="mdi-menu" />
        </v-btn>
        <v-btn icon variant="text" aria-label="Search">
          <v-icon icon="mdi-magnify" />
        </v-btn>
        <div class="text-body-medium leave-crumb">
          <span>Dashboard</span>
          <v-icon icon="mdi-chevron-right" size="16" />
          <span>Link 1</span>
          <v-icon icon="mdi-chevron-right" size="16" />
          <span>Link 2</span>
        </div>
        <v-spacer />
        <v-btn variant="text" class="text-label-large" append-icon="mdi-chevron-down">EN</v-btn>
        <v-btn icon variant="text" aria-label="Language">
          <v-icon icon="mdi-translate" />
        </v-btn>
        <v-badge content="14" color="error" offset-x="6" offset-y="6">
          <v-btn icon variant="text" aria-label="Notifications">
            <v-icon icon="mdi-bell-outline" />
          </v-btn>
        </v-badge>
        <div class="leave-user">
          <v-avatar color="primary" size="36">
            <span class="text-label-medium">UN</span>
          </v-avatar>
          <div>
            <div class="text-label-large">User Name (1234)</div>
            <div class="text-body-small text-medium-emphasis">Job Title</div>
          </div>
        </div>
      </header>

      <section v-if="section === 'leave2'" class="leave-content">
        <div class="leave-heading">
          <h1 class="text-title-large">My Leave Application</h1>
          <v-btn
            class="leave-add"
            color="primary"
            icon
            variant="flat"
            aria-label="Add application"
            @click="typeDialog = true"
          >
            <v-icon icon="mdi-plus" size="24" />
          </v-btn>
        </div>

        <div class="balance-row">
          <article v-for="card in balanceCards" :key="card.color" class="balance-card">
            <span class="balance-tint" :style="{ background: card.color }" />
            <div class="text-title-medium">Leave Type Name</div>
            <v-chip class="align-self-start" :color="card.color" size="x-small" variant="outlined">
              LeaveAbbr
            </v-chip>
            <div class="balance-figures">
              <span class="text-body-medium">Balance</span>
              <span class="text-title-large font-weight-bold">2</span>
              <span class="text-body-medium">Days</span>
            </div>
            <div class="balance-figures">
              <span class="text-body-medium">Pending</span>
              <span class="text-title-large font-weight-bold text-error">-1</span>
              <span class="text-body-medium">Days</span>
            </div>
            <v-btn
              class="balance-apply"
              :color="card.color"
              variant="tonal"
              height="36"
              block
              prepend-icon="mdi-send"
            >
              Apply
            </v-btn>
          </article>
        </div>

        <div class="leave-filter">
          <v-tabs v-model="tab" color="primary" density="comfortable">
            <v-tab value="pending" class="text-label-large">Pending</v-tab>
            <v-tab value="complete" class="text-label-large">Complete</v-tab>
          </v-tabs>
          <v-btn variant="text" height="36" rounded="xl" append-icon="mdi-tune-variant">Filter</v-btn>
        </div>

        <div class="leave2-split">
          <div class="leave2-table">
            <div class="leave2-head text-label-medium">
              <span>Leave date</span>
              <span>Type</span>
              <span>Balance</span>
              <span />
            </div>
            <div v-for="(row, index) in leave2Rows" :key="index" class="leave2-row">
              <span class="text-body-small">{{ row.date }}</span>
              <span>
                <span class="text-title-small d-block">{{ row.type }}</span>
                <v-chip class="mt-1" :color="row.chip" size="x-small" variant="outlined">SL</v-chip>
              </span>
              <span class="text-body-medium">{{ row.total }}</span>
              <v-icon-btn icon="mdi-dots-vertical" size="small" variant="text" />
            </div>
          </div>
          <div class="leave2-calendars">
            <v-date-picker
              v-for="(name, index) in leave2Months"
              :key="name"
              class="leave2-picker"
              :data-current="index === 11 ? '2026-12-02' : undefined"
              color="primary"
              elevation="0"
              first-day-of-week="0"
              hide-header
              readonly
              weeks-in-month="dynamic"
              :events="index === 11 ? leave2Events : {}"
              :month="index"
              :year="2026"
            >
              <template #controls>
                <div class="leave2-picker-title text-body-large">{{ name }}</div>
              </template>
            </v-date-picker>
          </div>
        </div>
      </section>

      <section v-else class="leave-content">
        <div class="leave-heading">
          <h1 class="text-title-large">My Leave Application</h1>
          <v-btn
            class="leave-add"
            color="primary"
            icon
            variant="flat"
            aria-label="Add application"
            @click="openDialog"
          >
            <v-icon icon="mdi-plus" size="24" />
          </v-btn>
        </div>

        <div class="leave-table">
          <div class="leave-filter">
            <v-tabs v-model="tab" color="primary" density="comfortable">
              <v-tab value="pending" class="text-label-large">Pending</v-tab>
              <v-tab value="complete" class="text-label-large">Complete</v-tab>
            </v-tabs>
            <v-btn variant="outlined" color="primary" height="36" rounded="xl" append-icon="mdi-tune-variant">Filter</v-btn>
          </div>
          <div class="leave-thead text-label-medium">
            <span>Application Number</span>
            <span>Leave Type</span>
            <span>Start Date</span>
            <span>End Date</span>
            <span>Total</span>
            <span>Submit Date</span>
            <span>Status</span>
            <v-btn icon variant="text" size="x-small" aria-label="Column settings">
              <v-icon icon="mdi-cog-outline" size="18" />
            </v-btn>
          </div>

          <div v-if="rows.length === 0" class="leave-empty text-body-medium">No records</div>

          <div
            v-for="(row, index) in rows"
            :key="`${row.number}-${index}`"
            class="leave-row"
          >
            <span class="text-body-medium text-primary">{{ row.number }}</span>
            <span>
              <span class="leave-type-line">
                <span class="text-body-medium">{{ row.title }}</span>
                <v-chip :color="row.chip.color" size="x-small" variant="outlined" label>
                  {{ row.chip.label }}
                </v-chip>
              </span>
              <span class="text-body-small text-medium-emphasis d-block">{{ row.subtitle }}</span>
            </span>
            <span>
              <span class="text-body-medium d-block">{{ row.startDate }}</span>
              <span class="text-body-small text-medium-emphasis">{{ row.startTime }}</span>
            </span>
            <span>
              <span class="text-body-medium d-block">{{ row.endDate }}</span>
              <span class="text-body-small text-medium-emphasis">{{ row.endTime }}</span>
            </span>
            <span class="text-body-medium">{{ row.total }} {{ row.unit }}</span>
            <span>
              <span class="text-body-medium d-block">{{ row.submitDate }}</span>
              <span class="text-body-small text-medium-emphasis">{{ row.submitTime }}</span>
            </span>
            <span>
              <v-chip size="x-small" variant="tonal" color="secondary" label>
                <span class="status-dot" />
                {{ row.status }}
              </v-chip>
            </span>
            <v-btn
              icon
              variant="text"
              size="x-small"
              aria-label="Open record details"
              @click.stop="openDetail(row)"
            >
              <v-icon icon="mdi-dots-vertical" size="18" />
            </v-btn>
          </div>

          <footer class="leave-pager">
          <span class="text-body-small text-medium-emphasis">
            {{ rows.length ? `1-${Math.min(10, rows.length)}列 (共1023列)` : '0列 (共0列)' }}
          </span>
          <span class="text-body-small">每頁顯示</span>
          <v-select
            v-model="pageSize"
            :items="[99, 50, 20]"
            density="compact"
            variant="outlined"
            hide-details
            class="leave-page-size"
          />
          <v-spacer />
          <v-pagination
            v-model="listPage"
            :length="rows.length ? 15 : 1"
            :total-visible="7"
            density="compact"
            rounded="lg"
          />
          </footer>
        </div>
        <p class="leave-copy text-body-small">
          © 2021 MRC International Group Limited. All rights reserved. Privacy Policy and Term of Use.
        </p>
      </section>
    </div>

    <v-dialog v-model="typeDialog" width="600">
      <v-sheet class="type-dialog" color="surface" rounded="lg">
        <v-toolbar class="type-toolbar" color="surface" height="72" flat>
          <v-toolbar-title class="text-title-large">New Application</v-toolbar-title>
          <template #append>
            <v-icon-btn icon="mdi-close" variant="text" aria-label="Close" @click="typeDialog = false" />
          </template>
        </v-toolbar>
        <div class="type-dialog-list">
          <div v-for="option in popupTypes" :key="option.color" class="type-option">
            <span class="type-option-tint" :style="{ background: option.color }" />
            <div class="type-option-name">
              <span class="text-title-small">Sick Leave (CAT. A) Application</span>
              <v-chip :color="option.color" size="x-small" variant="outlined">SL</v-chip>
            </div>
            <div class="type-option-stats">
              <div>
                <span class="text-body-small text-medium-emphasis">Balance</span>
                <span class="text-body-medium font-weight-bold">5</span>
                <span class="text-body-medium">days</span>
              </div>
              <div>
                <span class="text-body-small text-medium-emphasis">Pending</span>
                <span class="text-body-medium font-weight-bold text-error">-1</span>
                <span class="text-body-medium">days</span>
              </div>
            </div>
            <v-btn variant="tonal" color="on-surface" height="36" rounded="xl" @click="typeDialog = false">
              Apply
            </v-btn>
          </div>
        </div>
      </v-sheet>
    </v-dialog>

    <v-dialog v-model="dialog" max-width="641">
      <v-card rounded="lg" class="pa-2">
        <v-card-item>
          <v-card-title class="text-headline-small">New Application</v-card-title>
          <template #append>
            <v-btn icon variant="text" aria-label="Close" @click="dialog = false">
              <v-icon icon="mdi-close" />
            </v-btn>
          </template>
        </v-card-item>
        <v-card-text>
          <div class="type-head text-label-medium text-medium-emphasis">
            <span>Leave Type</span>
            <span>Unit</span>
            <span>Pending</span>
            <span>Balance</span>
            <span />
          </div>
          <div v-for="(option, index) in leaveTypes" :key="index" class="type-row">
            <span class="leave-type-line">
              <span class="text-body-medium">{{ option.name }}</span>
              <v-chip :color="option.chip.color" size="x-small" variant="outlined" label>
                {{ option.chip.label }}
              </v-chip>
            </span>
            <span class="text-body-medium">{{ option.unit }}</span>
            <span class="text-body-medium">{{ option.pending }}</span>
            <span class="text-body-medium">{{ option.balance }}</span>
            <v-btn
              variant="text"
              color="primary"
              class="text-label-large"
              @click="applyType(option)"
            >
              Apply
            </v-btn>
          </div>
          <div class="d-flex justify-center pt-2">
            <v-pagination v-model="dialogPage" :length="6" density="compact" rounded="lg" />
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>

    <teleport to="body">
      <div v-if="formOpen" class="leave-scrim" @click.self="closeForm">
      <div class="leave-panel">
        <header class="drawer-head">
          <h2 class="text-title-large">請假申請</h2>
          <v-btn icon variant="text" aria-label="Close" @click="closeForm">
            <v-icon icon="mdi-close" />
          </v-btn>
        </header>

        <div class="stepper">
          <button type="button" class="step" :class="{ 'step--on': formStep === 1 }" @click="formStep = 1">
            <span class="step-index text-label-large">01</span>
            <span class="text-label-large">Application Notes</span>
          </button>
          <span class="step-line" />
          <button type="button" class="step" :class="{ 'step--on': formStep === 2 }" @click="formStep = 2">
            <span class="step-index text-label-large">02</span>
            <span class="text-label-large">Annual Leave Application Form</span>
          </button>
        </div>

        <div class="drawer-body">
          <template v-if="formStep === 1">
            <h3 class="text-title-large mb-4">Application Notes</h3>
            <ul class="notes text-body-medium">
              <li v-for="note in applicationNotes" :key="note">{{ note }}</li>
            </ul>
          </template>

          <template v-else>
            <h3 class="text-title-large mb-4">Annual Leave Application Form</h3>
            <div class="field-block">
              <div class="text-body-small text-medium-emphasis">Leave Type</div>
              <div class="text-title-medium">
                {{ chosenType?.name ?? 'Sick Leave (CAT. A) Application' }}
              </div>
            </div>
            <v-row>
              <v-col cols="12" md="6">
                <div class="field-label text-body-medium"><span class="text-error">*</span> Leave Transaction Type</div>
                <v-select
                  v-model="transactionType"
                  :items="['text', 'Full day', 'Half day']"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                />
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label text-body-medium"><span class="text-error">*</span> Leave Reason</div>
                <v-select
                  v-model="leaveReason"
                  :items="['Reason Name', 'Personal', 'Medical']"
                  variant="outlined"
                  density="comfortable"
                  hide-details
                />
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label text-body-medium"><span class="text-error">*</span> Start Date</div>
                <div class="d-flex ga-3">
                  <v-text-field
                    v-model="startDate"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    prepend-inner-icon="mdi-calendar-blank-outline"
                  />
                  <v-text-field
                    v-model="startTime"
                    placeholder="Time"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    prepend-inner-icon="mdi-clock-outline"
                  />
                </div>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label text-body-medium"><span class="text-error">*</span> End Date</div>
                <div class="d-flex ga-3">
                  <v-text-field
                    v-model="endDate"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    prepend-inner-icon="mdi-calendar-blank-outline"
                  />
                  <v-text-field
                    v-model="endTime"
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    prepend-inner-icon="mdi-clock-outline"
                  />
                </div>
              </v-col>
              <v-col cols="12">
                <div class="text-body-small text-medium-emphasis">Leave Date</div>
                <div class="text-title-medium">YYYY/MM/DD AM - YYYY/MM/DD PM</div>
              </v-col>
              <v-col cols="12">
                <div class="field-label text-body-medium">Attachment</div>
                <div class="dropzone">
                  <v-icon icon="mdi-cloud-upload-outline" size="36" color="secondary" />
                  <div class="text-body-medium text-medium-emphasis">or Drop files to upload</div>
                  <div class="drop-or text-body-small">or</div>
                  <v-btn variant="outlined" color="primary">Browse Files</v-btn>
                  <input class="file-input" type="file" multiple aria-label="Browse files" @change="onBrowse" />
                  <div v-if="attachments.length" class="text-body-small mt-3">
                    {{ attachments.join(', ') }}
                  </div>
                </div>
              </v-col>
              <v-col cols="12">
                <div class="field-label text-body-medium">Message</div>
                <v-textarea v-model="message" variant="outlined" rows="3" hide-details />
              </v-col>
            </v-row>
          </template>
        </div>

        <footer class="drawer-foot">
          <v-btn variant="text" @click="closeForm">Cancel</v-btn>
          <v-btn v-if="formStep === 1" color="primary" @click="formStep = 2">Next</v-btn>
          <v-btn v-else color="primary" @click="submitForm">Submit</v-btn>
        </footer>
      </div>
      </div>
    </teleport>

    <teleport to="body">
      <div v-if="detailOpen && detailRow" class="leave-scrim" @click.self="detailOpen = false">
      <div class="leave-panel leave-panel--detail">
        <header class="drawer-head">
          <h2 class="text-title-large">請假申請詳情</h2>
          <div>
            <v-btn icon color="primary" rounded="lg" aria-label="Delete" class="me-2">
              <v-icon icon="mdi-delete-outline" />
            </v-btn>
            <v-btn icon variant="text" aria-label="Close" @click="detailOpen = false">
              <v-icon icon="mdi-close" />
            </v-btn>
          </div>
        </header>

        <div class="detail-grid">
          <div class="detail-main">
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Leave Type</div>
              <div class="text-title-medium">{{ detailRow.title }}</div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">on behalf of</div>
              <div class="person">
                <v-avatar color="primary" size="40"><span class="text-label-medium">NM</span></v-avatar>
                <div>
                  <div class="text-title-small">Name (ID)</div>
                  <div class="text-body-small text-medium-emphasis">Job title @ Department</div>
                </div>
              </div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Leave Transaction Type</div>
              <div class="text-title-medium">text</div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Leave Reason</div>
              <div class="text-title-medium">text</div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Leave Date</div>
              <div class="text-title-medium">YYYY/MM/DD AM - YYYY/MM/DD PM</div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Attachment</div>
              <div class="file-card">
                <v-icon icon="mdi-file-document-outline" />
                <div>
                  <div class="text-body-medium">report.pdf</div>
                  <div class="text-body-small text-medium-emphasis">application/pdf</div>
                </div>
              </div>
              <div class="file-card">
                <v-avatar size="36" rounded="lg" color="surface-variant">
                  <v-icon icon="mdi-image-outline" size="18" />
                </v-avatar>
                <div>
                  <div class="text-body-medium">photo.png</div>
                  <div class="text-body-small text-medium-emphasis">image/png</div>
                </div>
              </div>
            </div>
            <div class="detail-field">
              <div class="text-body-small text-medium-emphasis">Message</div>
              <div class="text-title-medium">ReasonReasonReason</div>
            </div>
          </div>

          <aside class="detail-side">
            <section class="side-card">
              <div class="text-title-small mb-3">Ref. ID: AL-201422822</div>
              <div class="text-body-small text-medium-emphasis mb-2">Applicant</div>
              <div class="person person--card">
                <v-avatar color="secondary" size="36"><span class="text-label-medium">NM</span></v-avatar>
                <div>
                  <div class="text-title-small">Name (ID)</div>
                  <div class="text-body-small text-medium-emphasis">Job title @ Department</div>
                </div>
              </div>
            </section>

            <section class="side-card">
              <div class="text-title-small mb-2">Leave Type Name</div>
              <v-chip color="warning" size="small" variant="outlined" label class="mb-4">LeaveAbbr</v-chip>
              <div class="balance-row">
                <span class="text-body-medium">Balance</span>
                <span class="text-headline-small">2 Days</span>
              </div>
              <div class="text-body-small text-end text-medium-emphasis">Balance: 1 Days</div>
              <div class="text-body-small text-end">Pending: <span class="text-error">-13</span> Days</div>
            </section>

            <section class="side-card">
              <div class="flow-head">
                <span class="text-title-small">审批流程</span>
                <v-chip size="x-small" variant="tonal" color="warning" label>
                  <span class="status-dot" />
                  Under Review
                </v-chip>
              </div>
              <div class="flow">
                <div
                  v-for="(event, index) in approval"
                  :key="index"
                  class="flow-item"
                  :class="{ 'flow-item--future': event.kind === 'future' }"
                >
                  <span class="flow-mark">
                    <v-avatar v-if="event.kind === 'person'" color="primary" size="28">
                      <span class="text-label-small">M</span>
                    </v-avatar>
                    <span v-else class="future-dot" />
                  </span>
                  <div>
                    <div class="text-body-medium">{{ event.title }}</div>
                    <div v-if="event.when" class="text-body-small text-medium-emphasis">{{ event.when }}</div>
                    <div v-if="event.body" class="text-body-small mt-1">{{ event.body }}</div>
                  </div>
                </div>
              </div>
              <div class="d-flex justify-center mt-4">
                <v-btn color="primary" @click="showAll = !showAll">Show All</v-btn>
              </div>
            </section>
          </aside>
        </div>
      </div>
      </div>
    </teleport>
  </div>
</template>

<style scoped>
.leave-page {
  display: flex;
  min-height: 100vh;
  background: rgb(var(--v-theme-background));
  color: rgb(var(--v-theme-on-surface));
}

.leave-nav {
  width: 260px;
  flex: none;
  background: rgb(var(--v-theme-surface));
  border-right: 1px solid rgba(var(--v-theme-border-color), var(--v-border-opacity));
  overflow: auto;
}

.leave-brand {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  color: rgb(var(--v-theme-primary));
}

.leave-admin {
  padding: 16px 20px 4px;
  color: rgb(var(--v-theme-outline));
  letter-spacing: 0.08em;
}

.leave-nav nav {
  padding: 0 8px;
}

.leave-nav-item {
  width: 100%;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 0;
  background: transparent;
  color: rgb(var(--v-theme-on-surface));
  text-align: left;
  cursor: default;
}

.leave-nav-item--active {
  background: rgb(var(--v-theme-primary-container));
  color: rgb(var(--v-theme-primary));
}

.leave-nav-item--link {
  cursor: pointer;
}

.leave-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.leave-bar {
  box-sizing: border-box;
  height: 65px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 24px;
  background: rgb(var(--v-theme-surface));
  border-bottom: 1px solid rgba(var(--v-theme-border-color), var(--v-border-opacity));
}

.leave-bar :deep(.v-btn--icon) {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 8px;
}

.leave-crumb {
  display: flex;
  align-items: center;
  gap: 4px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.leave-user {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 8px;
}

.leave-content {
  padding: 0 24px;
}

.leave-heading,
.leave-filter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.leave-heading {
  height: 72px;
  padding: 20px 8px;
}

.leave-add.v-btn {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 8px;
  border-width: 0;
}

.leave-filter {
  height: 64px;
  padding: 8px 0;
  gap: 8px;
}

.leave-table {
  background: rgb(var(--v-theme-surface));
  border-radius: 10px;
  overflow: hidden;
}

.leave-thead,
.leave-row {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 120px minmax(180px, 1.6fr) 100px 100px 80px 100px 128px 36px;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
}

.leave-thead {
  height: 48px;
  padding: 8px 16px;
  background: rgb(var(--v-theme-surface-container-low));
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
}

.leave-row {
  min-height: 64px;
  border-bottom: 1px solid rgb(var(--v-theme-outline-variant));
}

.leave-type-line {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.leave-empty {
  padding: 32px 16px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.status-dot {
  width: 6px;
  height: 6px;
  margin-right: 6px;
  border-radius: 50%;
  background: rgb(var(--v-theme-warning));
  display: inline-block;
}

.leave-pager {
  display: flex;
  align-items: center;
  gap: 16px;
  box-sizing: border-box;
  height: 44px;
  padding: 0 16px;
  background: rgb(var(--v-theme-surface-container-low));
  border-radius: 6px;
}

.leave-page-size {
  max-width: 88px;
}

.leave-copy {
  text-align: center;
  color: rgb(var(--v-theme-on-surface-variant));
}

.type-head,
.type-row {
  display: grid;
  grid-template-columns: 1.6fr 72px 72px 72px 72px;
  align-items: center;
  gap: 8px;
}

.type-head {
  padding: 8px 0;
}

.type-row {
  min-height: 56px;
  border-top: 1px solid rgb(var(--v-theme-outline-variant));
}

.leave-scrim {
  position: fixed;
  inset: 0;
  z-index: 2400;
  display: flex;
  justify-content: flex-end;
  background: rgb(0 0 0 / 32%);
}

.leave-panel {
  width: min(900px, 100%);
  height: 100%;
  display: flex;
  flex-direction: column;
  background: rgb(var(--v-theme-background));
  box-shadow: 0 8px 24px rgb(0 0 0 / 18%);
}

.leave-panel--detail {
  width: min(960px, 100%);
}

.drawer-head,
.drawer-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: rgb(var(--v-theme-surface-container-low));
}

.drawer-foot {
  justify-content: flex-end;
  gap: 8px;
  border-top: 1px solid rgb(var(--v-theme-outline-variant));
}

.stepper {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 24px 8px;
}

.step {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: rgb(var(--v-theme-on-surface-variant));
  cursor: pointer;
}

.step-index {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 1px solid rgb(var(--v-theme-outline-variant));
}

.step--on {
  color: rgb(var(--v-theme-primary));
}

.step--on .step-index {
  background: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
  border-color: transparent;
}

.step-line {
  flex: 1;
  height: 1px;
  background: rgb(var(--v-theme-outline-variant));
}

.drawer-body {
  flex: 1;
  overflow: auto;
  padding: 16px 28px 24px;
}

.notes {
  display: grid;
  gap: 16px;
  margin: 0;
  padding-left: 18px;
}

.field-block,
.field-label {
  margin-bottom: 8px;
}

.field-block {
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid rgb(var(--v-theme-outline-variant));
}

.dropzone {
  position: relative;
  min-height: 180px;
  border: 1px dashed rgb(var(--v-theme-outline));
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px;
}

.drop-or {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.drop-or::before,
.drop-or::after {
  content: '';
  width: 48px;
  height: 1px;
  background: rgb(var(--v-theme-outline-variant));
}

.file-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.detail-grid {
  flex: 1;
  overflow: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 16px;
  padding: 8px 20px 24px;
}

.detail-field {
  padding: 12px 0;
  border-bottom: 1px solid rgb(var(--v-theme-outline-variant));
}

.person {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.person--card {
  margin-top: 0;
  padding: 8px;
  border-radius: 8px;
  background: rgb(var(--v-theme-surface-container-lowest));
}

.file-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgb(var(--v-theme-surface-container-low));
}

.side-card {
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 16px;
  background: rgb(var(--v-theme-surface-container-low));
}

.balance-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.flow-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.flow-item {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 10px;
  position: relative;
  padding-bottom: 14px;
}

.flow-item:not(:last-child) .flow-mark::after {
  content: '';
  position: absolute;
  top: 28px;
  bottom: 0;
  left: 13px;
  width: 1px;
  background: rgb(var(--v-theme-outline-variant));
}

.flow-mark {
  position: relative;
}

.future-dot {
  width: 12px;
  height: 12px;
  margin: 6px auto 0;
  display: block;
  border-radius: 50%;
  border: 2px solid rgb(var(--v-theme-outline));
}

.flow-item--future .text-body-medium {
  color: rgb(var(--v-theme-on-surface-variant));
}

.balance-row {
  display: flex;
  gap: 16px;
}

.balance-card {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 16px 20px 8px;
  border-radius: 8px;
  background: rgb(var(--v-theme-surface-container-lowest));
  overflow: hidden;
}

.balance-tint,
.type-option-tint {
  position: absolute;
  inset: 0;
  opacity: 0.1;
  pointer-events: none;
}

.balance-figures {
  display: flex;
  align-items: center;
  gap: 8px;
}

.balance-figures span:first-child {
  flex: 1;
}

.balance-apply {
  margin-top: 4px;
  border-radius: 6px;
}

.leave2-split {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}

.leave2-table {
  flex: 1 1 520px;
  min-width: 320px;
  background: rgb(var(--v-theme-surface));
  border-radius: 10px;
  overflow: hidden;
}

.leave2-head,
.leave2-row {
  display: grid;
  grid-template-columns: 140px 1fr 72px 24px;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
}

.leave2-head {
  height: 48px;
  background: rgb(var(--v-theme-surface-container-low));
}

.leave2-row {
  min-height: 64px;
  border-bottom: 1px solid rgb(var(--v-theme-outline-variant));
}

.leave2-calendars {
  --cal-min: 240px;
  --cal-gap: 8px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--cal-min), 1fr));
  align-items: start;
  gap: var(--cal-gap);
  flex: 0 1 calc(var(--cal-min) * 3 + var(--cal-gap) * 2);
  width: calc(var(--cal-min) * 3 + var(--cal-gap) * 2);
  max-width: 100%;
  min-width: var(--cal-min);
}

.leave2-picker {
  width: 100%;
  min-width: 240px;
  max-width: none;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(var(--v-theme-border-color), var(--v-border-opacity));
  border-radius: 8px;
}


.leave2-picker :deep(.v-date-picker-controls) {
  justify-content: center;
  width: 100%;
  padding-inline: 0;
}

.leave2-picker-title {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 auto;
  width: 100%;
  max-width: 100%;
  height: 56px;
  text-align: center;
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
}

.leave2-picker :deep(.v-date-picker-month__weekday) {
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0.25px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.leave2-picker :deep(.v-date-picker-month__day) {
  min-width: 0;
}

.leave2-picker :deep(.v-date-picker-month__day-btn) {
  pointer-events: none;
  width: calc(100% - 4px);
  max-width: 36px;
  height: auto;
  aspect-ratio: 1;
  min-width: 0;
  --v-btn-height: auto;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.1px;
}

.leave2-picker[data-current='2026-12-02'] :deep([data-v-date='2026-12-02']) {
  background: rgb(var(--v-theme-surface-container-highest));
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
}

.leave2-picker :deep(.v-date-picker-month__day-btn.v-btn--variant-outlined) {
  border-color: transparent;
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
}

.leave2-picker :deep(.v-date-picker-month__events .v-badge__badge) {
  width: 6px;
  height: 6px;
  min-width: 6px;
  border-radius: 50%;
}

.type-dialog {
  width: 600px;
  max-width: calc(100vw - 48px);
}

.type-dialog-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
}

.type-option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 68px;
  padding: 12px 16px;
  border-radius: 6px;
  background: rgb(var(--v-theme-surface-container-lowest));
  overflow: hidden;
}

.type-option-name .text-title-small,
.type-option-stats,
.type-option-stats div {
  white-space: nowrap;
}

.type-option :deep(.v-btn) {
  flex: none;
}

.type-option-name {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
}

.type-option-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.type-option-stats div {
  display: flex;
  align-items: center;
  gap: 4px;
}

.type-option-stats .text-body-small {
  width: 50px;
}
</style>
