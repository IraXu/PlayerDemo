import { onBeforeUnmount, ref, watch, type Ref } from 'vue'
import { theme } from '../theme'
import { readCachedWeather } from '../weatherCache'

export const DRAFT_KEY = 'office-tree-draft'
export type FortuneProgress = 'new' | 'read' | 'done'

export function noteKeys(date: Date) {
  const id = `${theme.value}:${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  return { note: `office-fortune:${id}`, todo: `office-fortune-todo:${id}` }
}

function readProgress(date: Date): FortuneProgress {
  const keys = noteKeys(date)
  try {
    if (localStorage.getItem(keys.note) === 'read') {
      return localStorage.getItem(keys.todo) === 'done' ? 'done' : 'read'
    }
  } catch {
    /* 本机存储不可用时，保留当前页面的打卡状态。 */
  }
  return 'new'
}

// 首页只读取本机摘要。打开弹窗后通过 v-model 同步，存储不可用时也保留本页状态。
export function useActivityStatus(today: Ref<Date>) {
  const progress = ref<FortuneProgress>('new')
  const report = ref(readCachedWeather())
  const hasDraft = ref(false)

  function refreshProgress() {
    progress.value = readProgress(today.value)
  }
  function readDraftStatus() {
    try {
      hasDraft.value = !!localStorage.getItem(DRAFT_KEY)?.trim()
    } catch {
      hasDraft.value = false
    }
  }
  function sync(event: StorageEvent) {
    if (!event.key || event.key === DRAFT_KEY) readDraftStatus()
    const keys = noteKeys(today.value)
    if (!event.key || event.key === keys.note || event.key === keys.todo) refreshProgress()
  }
  watch(() => noteKeys(today.value).note, refreshProgress, { immediate: true })
  readDraftStatus()
  window.addEventListener('storage', sync)
  onBeforeUnmount(() => window.removeEventListener('storage', sync))
  return { progress, report, hasDraft }
}
