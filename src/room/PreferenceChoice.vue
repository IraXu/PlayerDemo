<template>
  <button type="button" class="choice" aria-haspopup="dialog" :aria-expanded="open" @click="open = true">
    {{ label }}
    <span
      >{{ options.find((item) => item.id === value)?.label }}
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        stroke-linejoin="round"
        stroke-linecap="round"
        stroke-width="1.65"
        aria-hidden="true"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </span>
  </button>
  <SettingsSheet v-if="open" :title="label" @close="open = false">
    <div class="choice-list" role="group" :aria-label="label">
      <button
        type="button"
        v-for="item in options"
        :key="item.id"
        :aria-pressed="value === item.id"
        @click="select(item.id)"
      >
        {{ item.label }}
        <svg
          v-if="value === item.id"
          viewBox="0 0 22 22"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="2.3"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m4 11 5 5 9-10" />
        </svg>
      </button>
    </div>
    <button type="button" class="dismiss" @click="open = false">取消</button>
  </SettingsSheet>
</template>
<script setup lang="ts" generic="T extends string | number">
import { ref } from 'vue'
import SettingsSheet from './SettingsSheet.vue'
defineProps<{ label: string; value: T; options: readonly { id: T; label: string }[] }>()
const emit = defineEmits<{ select: [id: T] }>()
const open = ref(false)
function select(id: T) {
  open.value = false
  emit('select', id)
}
</script>
<style scoped>
button {
  font: inherit;
  border: 0;
  background: none;
  padding: 0;
  color: inherit;
  appearance: none;
  -webkit-appearance: none;
}
.choice span {
  display: flex;
  gap: 5px;
  align-items: center;
  margin-left: auto;
  color: #0067aa;
  font-size: 15px;
  font-weight: 550;
}
.choice-list {
  background: white;
  border: 1px solid #dce8ef;
  border-radius: 16px;
  overflow: hidden;
}
.choice-list button,
.dismiss {
  width: 100%;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  font-size: 16px;
}
.choice-list button + button {
  border-top: 1px solid #e6eff4;
}
.choice-list button[aria-pressed='true'] {
  background: #e4f4ff;
  color: var(--sheet-blue);
  font-weight: 700;
}
.dismiss {
  justify-content: center;
  font-weight: 650;
  margin-top: 12px;
  color: var(--sheet-blue);
}
</style>
