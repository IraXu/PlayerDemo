<template>
  <header class="nested">
    <button ref="back" type="button" aria-label="返回设置" @click="$emit('back')">
      <ChevronLeftIcon :size="23" />
    </button>
    <h2>关于</h2>
  </header>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ChevronLeftIcon } from '../ui/icons'

defineEmits<{ back: [] }>()
const back = ref<HTMLButtonElement>()
onMounted(() => {
  back.value?.closest('.ui-modal')?.scrollTo(0, 0)
  back.value?.focus({ preventScroll: true })
})
</script>
<style scoped>
.nested {
  margin-bottom: 0;
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  padding: 14px 20px 0;
  background: var(--paper, #fafbf8);
}
.room-tab .nested {
  padding: calc(8px + env(safe-area-inset-top)) 0 8px;
}
.nested h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 650;
  line-height: 1.4;
  text-align: center;
  color: var(--ink, #425f76);
}
.nested button {
  display: grid;
  place-items: center;
  padding: 0;
  line-height: 0;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  color: var(--blue, #54798f);
  background: transparent;
  cursor: pointer;
}
.nested button:active {
  background: #e5eff6;
}
@media (hover: hover) {
  .nested button:hover {
    background: #e5eff6;
  }
}
</style>
