<template>
  <div class="preferences">
    <section aria-labelledby="companions-label">
      <h3 id="companions-label">互动与陪伴</h3>
      <div class="rows">
        <button
          role="switch"
          aria-label="首页小剧场"
          :aria-checked="homeTheaterEnabled"
          @click="setHomeTheaterEnabled(!homeTheaterEnabled)"
        >
          <span>首页小剧场<small>在首页显示小猫，轻点看表演，长按读信</small></span>
          <i />
        </button>
        <PreferenceChoice
          v-if="homeTheaterEnabled"
          label="默认剧目"
          :options="sceneOptions"
          :value="sceneChoice"
          @select="setSceneChoice"
        />
        <button role="switch" aria-label="狗狗来访" :aria-checked="dogEnabled" @click="setDogEnabled(!dogEnabled)">
          <span>狗狗来访<small>让狗狗来首页探头，轻点和它玩</small></span>
          <i />
        </button>
        <template v-if="dogEnabled">
          <PreferenceChoice label="来访狗狗" :options="dogOptions" :value="dogChoice" @select="setDogChoice" />
          <PreferenceChoice label="来访间隔" :options="intervals" :value="dogInterval" @select="setDogInterval" />
        </template>
      </div>
    </section>
    <section aria-labelledby="season-label">
      <h3 id="season-label">季节与装扮</h3>
      <div class="rows">
        <button role="switch" aria-label="冬日雪景" :aria-checked="showSnow" @click="setSnowEnabled(!showSnow)">
          冬日雪景<i />
        </button>
        <button
          role="switch"
          aria-label="节日限定"
          :aria-checked="holidayThemeEnabled"
          @click="setHolidayThemeEnabled(!holidayThemeEnabled)"
        >
          <span>节日限定<small>节日当天自动换装</small></span
          ><i />
        </button>
        <div v-for="day in holidayOutfits" :key="day.id" class="outfit">
          <span
            >{{ day.label }}限定<small>{{ day.dateLabel }}</small></span
          >
          <button
            v-if="holidayThemeEnabled"
            :aria-pressed="holidayPreview === day.id"
            @click="toggleHolidayPreview(day.id)"
          >
            {{ holidayPreview === day.id ? '收起' : '试穿' }}
          </button>
          <a :href="holidayPageUrl(day)" target="_blank" rel="noopener">看页面 ↗</a>
        </div>
        <div v-if="holidayPreview === 'christmas'" class="outfit-preview">
          <svg viewBox="0 0 100 100" width="96" height="96" role="img" aria-label="圣诞小猫试穿效果">
            <ChristmasCatArtwork />
          </svg>
        </div>
      </div>
    </section>
    <section aria-labelledby="general-label">
      <h3 id="general-label">通用</h3>
      <div class="rows">
        <button class="appearance" @click="$emit('switch')">
          界面风格<span>切换旧版 <RoomIcon name="switch" :size="16" /></span>
        </button>
        <ResetPreferences />
        <button class="open-about" @click="$emit('about')">关于<RoomIcon name="arrow" :size="18" /></button>
      </div>
    </section>
    <section aria-labelledby="player-label">
      <h3 id="player-label">播放器组件</h3>
      <div class="rows">
        <PlayerCacheSetting standalone />
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
import ChristmasCatArtwork from '../components/ChristmasCatArtwork.vue'
import PreferenceChoice from './PreferenceChoice.vue'
import ResetPreferences from './ResetPreferences.vue'
import { dogIntervalOptions, dogOptions, sceneOptions } from '../companion/selection'
import {
  dogChoice,
  dogEnabled,
  dogInterval,
  sceneChoice,
  homeTheaterEnabled,
  setDogChoice,
  setDogEnabled,
  setDogInterval,
  setSceneChoice,
  setHomeTheaterEnabled,
} from '../companion/settings'
import {
  holidayOutfits,
  holidayPageUrl,
  holidayPreview,
  holidayThemeEnabled,
  showSnow,
  setSnowEnabled,
  setHolidayThemeEnabled,
  toggleHolidayPreview,
} from '../companion/holiday'
import RoomIcon from './RoomIcon.vue'
import PlayerCacheSetting from '../components/PlayerCacheSetting.vue'

defineEmits<{ switch: []; about: [] }>()
const intervals = dogIntervalOptions.map(({ value, label }) => ({ id: value, label }))
</script>
<style scoped>
.preferences {
  display: grid;
  gap: 14px;
  text-align: left;
  -webkit-text-size-adjust: 100%;
}
h3 {
  font-size: 13px;
  letter-spacing: 0.075em;
  margin: 0 0 5px 5px;
  color: #486780;
}
.rows {
  padding-inline: 16px;
  background: white;
  border-radius: 18px;
  border: 1px solid #dce8ef;
}
button,
a {
  -webkit-appearance: none;
  appearance: none;
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  text-align: left;
  text-decoration: none;
}
.rows > :deep(button),
.rows > .outfit,
.rows > .outfit-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  min-height: 46px;
  font-size: 16px;
  font-weight: 600;
  gap: 8px;
}
.rows > :deep(* + button),
.rows > .outfit,
.rows > .outfit-preview {
  border-top: 1px solid #e6eff4;
}
.rows > :deep(.choice),
.rows > .outfit {
  padding-left: 16px;
  font-size: 14px;
  font-weight: 450;
  color: #435f78;
  min-height: 45px;
}
.rows > :deep(:is(.choice, .outfit))::before {
  content: '';
  width: 7px;
  height: 7px;
  border: solid #90b3ca;
  border-width: 0 0 1.5px 1.5px;
  margin-left: -15px;
  margin-top: -5px;
}
.outfit button,
.outfit a,
.appearance span {
  margin-left: auto;
  color: #0067aa;
  font-size: 14px;
  font-weight: 500;
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.outfit a {
  margin-left: 5px;
}
.rows > .outfit-preview {
  justify-content: center;
  padding: 6px 0;
}
.outfit span {
  margin-right: auto;
}
span:has(small) {
  padding: 9px 0;
}
small {
  display: block;
  font-size: 12px;
  color: #5b7288;
  font-weight: 400;
  margin-top: 3px;
}
i {
  flex: none;
  padding: 3px;
  width: 44px;
  height: 26px;
  border-radius: 20px;
  background: #bfced9;
  transition: background 0.2s;
}
i::after {
  content: '';
  display: block;
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s;
}
[aria-checked='true'] i {
  background: var(--blue);
}
[aria-checked='true'] i::after {
  transform: translateX(18px);
}
@media (prefers-reduced-motion: reduce) {
  i,
  i::after {
    transition: none;
  }
}
</style>
