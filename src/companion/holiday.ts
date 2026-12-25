import { computed, ref } from 'vue'

/**
 * 节日限定装扮：只在节日当天换装，不做本地记忆。
 * 关闭「节日主题限定」后，小猫一直保持日常装扮。
 */
export type HolidayId = 'christmas'

export interface HolidayOutfit {
  id: HolidayId
  label: string
  /** 装扮上的印章字 */
  seal: string
  dateLabel: string
  month: number
  day: number
  /** 装扮持续的最后一天（含当天） */
  endMonth: number
  endDay: number
  /** public 目录下的独立页面，打开时按部署 base 拼接 */
  page: string
  /** 小猫气泡里的提示 */
  bubble: string
  aria: string
}

export const holidayOutfits: readonly HolidayOutfit[] = [
  {
    id: 'christmas',
    label: '圣诞',
    seal: '诞',
    dateLabel: '12 月 24 日 - 25 日',
    month: 12,
    day: 24,
    endMonth: 12,
    endDay: 25,
    page: 'christmas.html',
    bubble: ' 17 圣诞快乐呀～点我看🎄～',
    aria: '圣诞小猫，点开去看星愿圣诞树',
  },
]

const SNOW_SCENE_KEY = 'winter-snow-enabled'

/** 雪景开关默认开启；只有明确存过 '0' 才算关闭。 */
function loadSnowEnabled() {
  try {
    return localStorage.getItem(SNOW_SCENE_KEY) !== '0'
  } catch {
    return true
  }
}

/** 冬日雪景：和节日装扮互不影响，单独控制画面上的下雪与堆雪人效果。 */
export const snowEnabled = ref(loadSnowEnabled())

export function setSnowEnabled(enabled: boolean) {
  snowEnabled.value = enabled
  try {
    localStorage.setItem(SNOW_SCENE_KEY, enabled ? '1' : '0')
  } catch {
    /* 隐私模式下忽略 */
  }
}

const HOLIDAY_THEME_KEY = 'holiday-theme-enabled'

/** 开关默认开启；只有明确存过 '0' 才算关闭。 */
function loadHolidayThemeEnabled() {
  try {
    return localStorage.getItem(HOLIDAY_THEME_KEY) !== '0'
  } catch {
    return true
  }
}

export const holidayThemeEnabled = ref(loadHolidayThemeEnabled())

const HOLIDAY_PREVIEW_KEY = 'holiday-outfit-preview'

function loadHolidayPreview(): HolidayId | null {
  try {
    const saved = sessionStorage.getItem(HOLIDAY_PREVIEW_KEY)
    return holidayOutfits.some((outfit) => outfit.id === saved) ? saved as HolidayId : null
  } catch {
    /* 隐私模式下不做试穿记忆 */
  }
  return null
}

function persistHolidayPreview(id: HolidayId | null) {
  try {
    if (id) sessionStorage.setItem(HOLIDAY_PREVIEW_KEY, id)
    else sessionStorage.removeItem(HOLIDAY_PREVIEW_KEY)
  } catch {
    /* 隐私模式下忽略 */
  }
}

/** 设置里试穿用：只在本次会话生效，方便节日前提早看看装扮。 */
export const holidayPreview = ref<HolidayId | null>(loadHolidayPreview())

export function setHolidayThemeEnabled(enabled: boolean) {
  holidayThemeEnabled.value = enabled
  if (!enabled) {
    holidayPreview.value = null
    persistHolidayPreview(null)
  }
  try {
    localStorage.setItem(HOLIDAY_THEME_KEY, enabled ? '1' : '0')
  } catch {
    /* 隐私模式下忽略 */
  }
}

export function toggleHolidayPreview(id: HolidayId) {
  holidayPreview.value = holidayPreview.value === id ? null : id
  persistHolidayPreview(holidayPreview.value)
}

function isInHolidayRange(outfit: HolidayOutfit, month: number, day: number) {
  const current = month * 100 + day
  const start = outfit.month * 100 + outfit.day
  const end = outfit.endMonth * 100 + outfit.endDay
  if (start <= end) return current >= start && current <= end
  // 跨年的节日（如 12 月 30 日 - 1 月 2 日）
  return current >= start || current <= end
}

function matchHoliday(date = new Date()) {
  const month = date.getMonth() + 1
  const day = date.getDate()
  return holidayOutfits.find((outfit) => isInHolidayRange(outfit, month, day)) ?? null
}

const todayHoliday = ref<HolidayOutfit | null>(matchHoliday())

// 页面常被长时间挂着：跨过零点时也自动换装
if (typeof window !== 'undefined') {
  window.setInterval(() => {
    todayHoliday.value = matchHoliday()
  }, 60_000)
}

/** 当前生效的节日装扮：关闭开关后一律为 null（显示默认小猫）。 */
export const holidayOutfit = computed<HolidayOutfit | null>(() => {
  if (!holidayThemeEnabled.value) return null
  if (holidayPreview.value) {
    return holidayOutfits.find((outfit) => outfit.id === holidayPreview.value) ?? null
  }
  return todayHoliday.value
})

export function isHolidayToday(outfit: HolidayOutfit) {
  return todayHoliday.value?.id === outfit.id
}

export function holidayPageUrl(outfit: HolidayOutfit) {
  return `${import.meta.env.BASE_URL}${outfit.page}`
}

/** 距离这个节日还有几天，设置里做提示用。 */
export function daysUntilHoliday(outfit: HolidayOutfit, now = new Date()) {
  const target = new Date(now.getFullYear(), outfit.month - 1, outfit.day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (target.getTime() < today.getTime()) target.setFullYear(target.getFullYear() + 1)
  return Math.round((target.getTime() - today.getTime()) / 86_400_000)
}
