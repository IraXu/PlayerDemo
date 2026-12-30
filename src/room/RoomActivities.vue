<template>
  <section class="activities" aria-labelledby="cafe-heading">
    <h2 id="cafe-heading" tabindex="-1">猫咖小憩 <small>CAT CAFÉ</small></h2>
    <div class="activity-grid">
      <button v-for="item in activities" :key="item.id" class="activity" @click="$emit('action', item.id)">
        <ActivityArt :kind="item.id" />
        <span>
          <strong>{{ item.id === 'fortune' ? copy.fortuneTitle : item.title }}</strong>
          <small>{{ item.caption }}</small>
        </span>
        <RoomIcon name="arrow" :size="19" />
      </button>
    </div>
  </section>
</template>
<script setup lang="ts">
import { copy } from '../theme'
import RoomIcon from './RoomIcon.vue'
import ActivityArt from './ActivityArt.vue'
const activities = [
  { id: 'fortune', title: '今日猫签', caption: '抽一支今日签' },
  { id: 'weather', title: '猫爪气象', caption: '天气与穿搭建议' },
  { id: 'tree', title: '悄悄树洞', caption: '写下你的心事' },
  { id: 'play', title: '和猫玩', caption: '和小猫玩一会儿' },
] as const
defineEmits<{ action: [id: (typeof activities)[number]['id']] }>()
</script>
