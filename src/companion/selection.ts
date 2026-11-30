import type { TheaterScene } from './motion'

export const interactionScenes: readonly TheaterScene[] = ['pet', 'nuzzle', 'bite', 'grape', 'coffee', 'cry']

/** 'random' 保持原来的轮换逻辑，其余值表示只听某一出。 */
export type SceneChoice = 'random' | TheaterScene

export interface SceneOption {
  id: SceneChoice
  label: string
  desc: string
}

export const sceneOptions: readonly SceneOption[] = [
  { id: 'random', label: '随机轮换', desc: '每一出都会演到，不偏袒任何一位主角' },
  { id: 'pet', label: '摸摸', desc: '只给猫猫摸摸，听它打小呼噜' },
  { id: 'nuzzle', label: '狐狸蹭蹭', desc: '小狐狸跑过来，和猫猫贴贴' },
  { id: 'bite', label: '狐狸扑咬', desc: '轻轻咬一口，不疼的' },
  { id: 'grape', label: '葡萄味', desc: '一颗葡萄滚下来，是葡萄味哎' },
  { id: 'coffee', label: '冰咖啡', desc: '狐狸渴了，必须喝口冰的了！' },
  { id: 'cry', label: '抱抱小哭猫', desc: '猫猫抱着狐狸，哭一小会儿' },
]

const SCENE_CHOICE_KEY = 'cat-theater-choice'

/** 设置只保存在本机；读不出来时回到随机。 */
export function loadSceneChoice(): SceneChoice {
  try {
    const saved = localStorage.getItem(SCENE_CHOICE_KEY)
    if (saved === 'random' || interactionScenes.includes(saved as TheaterScene)) {
      return saved as SceneChoice
    }
  } catch {
    /* 隐私模式下按随机处理 */
  }
  return 'random'
}

export function saveSceneChoice(choice: SceneChoice) {
  try {
    localStorage.setItem(SCENE_CHOICE_KEY, choice)
  } catch {
    /* 隐私模式下忽略 */
  }
}

/** Draw uniformly without replacement, then start a fresh round. */
function createRoundPicker<T>(items: readonly T[], random: () => number) {
  let remaining: T[] = []
  return (): T => {
    if (remaining.length === 0) remaining = [...items]
    return remaining.splice(Math.floor(random() * remaining.length), 1)[0]!
  }
}

export function createScenePicker(random: () => number = () => Math.random()) {
  return createRoundPicker(interactionScenes, random)
}

export const dogStyles = ['cream', 'husky', 'stubborn', 'collie', 'wolf'] as const
export type DogStyle = typeof dogStyles[number]
export const dogNames: Record<DogStyle, string> = {
  cream: '奶油垂耳狗', husky: '好像娇娇', stubborn: '犟种柴犬', collie: '西卡船长', wolf: '灰太狼',
}

export type DogChoice = 'random' | DogStyle

export interface DogOption {
  id: DogChoice
  label: string
}

export const dogOptions: readonly DogOption[] = [
  { id: 'random', label: '随机' },
  { id: 'cream', label: dogNames.cream },
  { id: 'husky', label: dogNames.husky },
  { id: 'stubborn', label: dogNames.stubborn },
  { id: 'collie', label: dogNames.collie },
  { id: 'wolf', label: dogNames.wolf },
]

/** 被赶走之后，隔多久再来探头。 */
export const dogIntervalOptions = [
  { value: 0, label: '马上' },
  { value: 30_000, label: '30 秒' },
  { value: 120_000, label: '2 分钟' },
  { value: 300_000, label: '5 分钟' },
] as const
export type DogInterval = typeof dogIntervalOptions[number]['value']

const DOG_CHOICE_KEY = 'dog-choice'
const DOG_INTERVAL_KEY = 'dog-respawn-interval'

export function loadDogChoice(): DogChoice {
  try {
    const saved = localStorage.getItem(DOG_CHOICE_KEY)
    if (saved === 'random' || dogStyles.includes(saved as DogStyle)) return saved as DogChoice
  } catch {
    /* 隐私模式下按随机处理 */
  }
  return 'random'
}

export function saveDogChoice(choice: DogChoice) {
  try {
    localStorage.setItem(DOG_CHOICE_KEY, choice)
  } catch {
    /* 隐私模式下忽略 */
  }
}

export function loadDogInterval(): DogInterval {
  try {
    const saved = Number(localStorage.getItem(DOG_INTERVAL_KEY))
    if (dogIntervalOptions.some((option) => option.value === saved)) return saved as DogInterval
  } catch {
    /* 隐私模式下按“马上”处理 */
  }
  return 0
}

export function saveDogInterval(interval: DogInterval) {
  try {
    localStorage.setItem(DOG_INTERVAL_KEY, String(interval))
  } catch {
    /* 隐私模式下忽略 */
  }
}

/** 一轮之内每只狗只出现一次；指定某只时也会占掉它在本轮的名额。 */
export function createDogRound(random: () => number = () => Math.random()) {
  let remaining: DogStyle[] = []
  let last: DogStyle | null = null
  return (choice: DogChoice = 'random'): DogStyle => {
    if (remaining.length === 0) remaining = [...dogStyles]
    if (choice !== 'random') {
      const index = remaining.indexOf(choice)
      if (index >= 0) remaining.splice(index, 1)
      last = choice
      return choice
    }
    let index = Math.floor(random() * remaining.length)
    // 新一轮开头避开上一只，同时仍然保证每种狗都会出现。
    if (remaining.length > 1 && remaining[index] === last) index = (index + 1) % remaining.length
    const [picked] = remaining.splice(index, 1)
    last = picked!
    return picked!
  }
}
