import { ref } from 'vue'
import { createLayoutSwitch } from '../room/layout'
import { holidayPreview, setHolidayThemeEnabled, setSnowEnabled, toggleHolidayPreview } from './holiday'
import {
  loadDogChoice,
  loadDogInterval,
  loadSceneChoice,
  saveDogChoice,
  saveDogInterval,
  saveSceneChoice,
  type DogChoice,
  type DogInterval,
  type SceneChoice,
} from './selection'

/** 小设置里的一份偏好，改完立即对页面上的小猫小狗生效。 */
export const { enabled: homeTheaterEnabled, set: setHomeTheaterEnabled } =
  createLayoutSwitch('cat-theater-enabled')
export const sceneChoice = ref<SceneChoice>(loadSceneChoice())
export const { enabled: dogEnabled, set: setDogEnabled } = createLayoutSwitch('dog-visits-enabled')
export const dogChoice = ref<DogChoice>(loadDogChoice())
export const dogInterval = ref<DogInterval>(loadDogInterval())

export function setSceneChoice(choice: SceneChoice) {
  sceneChoice.value = choice
  saveSceneChoice(choice)
}

export function setDogChoice(choice: DogChoice) {
  dogChoice.value = choice
  saveDogChoice(choice)
}

export function setDogInterval(interval: DogInterval) {
  dogInterval.value = interval
  saveDogInterval(interval)
}

export function resetPreferences() {
  setHomeTheaterEnabled(null)
  setSceneChoice('random')
  setDogEnabled(null)
  setDogChoice('random')
  setDogInterval(0)
  setSnowEnabled(null)
  setHolidayThemeEnabled(true)
  if (holidayPreview.value) toggleHolidayPreview(holidayPreview.value)
}

// 只在第一次进入新版时覆盖旧版偏好。以后刷新、切换风格都保留手动选择。
export function initializeSeasidePreferences() {
  const key = 'shiqi-seaside-preferences-initialized'
  try {
    if (localStorage.getItem(key) === '1') return
  } catch {
    // 无法访问存储时，由当前页面的一次性监听保证只初始化一次。
  }
  resetPreferences()
  try {
    localStorage.setItem(key, '1')
  } catch {
    // 本次页面内仍可正常修改设置。
  }
}
