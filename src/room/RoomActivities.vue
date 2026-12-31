<template>
  <section class="activities" aria-labelledby="cafe-heading">
    <h2 id="cafe-heading" tabindex="-1">猫咖小憩 <small>CAT CAFÉ</small></h2>
    <div class="activity-grid">
      <button
        v-for="item in activities"
        :key="item.id"
        class="activity"
        @pointerenter="$emit('warm', item.id)"
        @focus="$emit('warm', item.id)"
        @click="$emit('action', item.id)"
      >
        <ActivityArt :kind="item.id" />
        <span>
          <strong>{{ item.id === 'fortune' ? copy.fortuneTitle : item.title }}</strong>
          <small :class="{ updated: captions[item.id] }">{{ captions[item.id] || item.caption }}</small>
        </span>
        <RoomIcon name="arrow" :size="19" />
      </button>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { copy } from '../theme'
import type { WeatherReport } from '../weather'
import RoomIcon from './RoomIcon.vue'
import ActivityArt from './ActivityArt.vue'
const props = defineProps<{
  now: Date
  fortune?: 'new' | 'read' | 'done'
  weather?: WeatherReport | null
  draft?: boolean
  resume?: boolean
}>()

const captions = computed(() => {
  const report = props.weather
  const current = report?.current
  const valid = report && report.validUntil > props.now.getTime() && current && Number.isFinite(current.temp) && current.text
  return {
    fortune: props.fortune === 'done' ? '今日已打卡' : props.fortune === 'read' ? '已抽签 · 待打卡' : '',
    weather: valid ? `${Math.round(current.temp)}°C · ${current.text}` : '',
    tree: props.draft ? '有一份草稿' : '',
    play: props.resume ? '继续上次的游戏' : '',
  }
})

const activities = [
  { id: 'fortune', title: '今日猫签', caption: '抽一支今日签' },
  { id: 'weather', title: '猫爪气象', caption: '天气与穿搭建议' },
  { id: 'tree', title: '悄悄树洞', caption: '写下你的心事' },
  { id: 'play', title: '和猫玩', caption: '和小猫玩一会儿' },
] as const
type Action = (typeof activities)[number]['id']
defineEmits<{ action: [id: Action]; warm: [id: Action] }>()
</script>

<style scoped>
.activity, .activity span { min-width: 0 }
.activity small { overflow: hidden; text-overflow: ellipsis }
.activity small.updated { color: var(--blue); font-weight: 600 }
</style>
