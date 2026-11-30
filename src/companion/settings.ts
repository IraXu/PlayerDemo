import { ref } from 'vue'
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
export const sceneChoice = ref<SceneChoice>(loadSceneChoice())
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
