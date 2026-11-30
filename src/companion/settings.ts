import { ref } from 'vue'
import {
  loadDogChoice,
  loadDogEnabled,
  loadDogInterval,
  loadSceneChoice,
  loadTheaterEnabled,
  saveDogChoice,
  saveDogEnabled,
  saveDogInterval,
  saveSceneChoice,
  saveTheaterEnabled,
  type DogChoice,
  type DogInterval,
  type SceneChoice,
} from './selection'

/** 小设置里的一份偏好，改完立即对页面上的小猫小狗生效。 */
export const theaterEnabled = ref(loadTheaterEnabled())
export const sceneChoice = ref<SceneChoice>(loadSceneChoice())
export const dogEnabled = ref(loadDogEnabled())
export const dogChoice = ref<DogChoice>(loadDogChoice())
export const dogInterval = ref<DogInterval>(loadDogInterval())

export function setTheaterEnabled(enabled: boolean) {
  theaterEnabled.value = enabled
  saveTheaterEnabled(enabled)
}

export function setSceneChoice(choice: SceneChoice) {
  sceneChoice.value = choice
  saveSceneChoice(choice)
}

export function setDogEnabled(enabled: boolean) {
  dogEnabled.value = enabled
  saveDogEnabled(enabled)
}

export function setDogChoice(choice: DogChoice) {
  dogChoice.value = choice
  saveDogChoice(choice)
}

export function setDogInterval(interval: DogInterval) {
  dogInterval.value = interval
  saveDogInterval(interval)
}
