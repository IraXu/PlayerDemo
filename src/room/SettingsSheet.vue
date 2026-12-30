<template>
  <Teleport to="body">
    <dialog
      ref="sheet"
      class="settings-sheet"
      :aria-label="title"
      @cancel.prevent="emit('close')"
      @click.self="emit('close')"
      @keydown.stop
    >
      <div class="sheet-body">
        <h3>{{ title }}</h3>
        <slot />
      </div>
    </dialog>
  </Teleport>
</template>
<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useBackLayer } from './layout'
defineProps<{ title: string }>()
const emit = defineEmits<{ close: [] }>()
const sheet = ref<HTMLDialogElement>()
useBackLayer(
  () => true,
  () => emit('close'),
  { includeClassic: true },
)
onMounted(() => {
  const dialog = sheet.value!
  dialog.showModal()
  dialog.querySelector<HTMLElement>('[aria-pressed=true]')?.focus()
})
onBeforeUnmount(() => sheet.value?.close())
</script>
<style scoped>
.settings-sheet {
  --sheet-blue: var(--blue, #537892);
  --sheet-ink: var(--ink, #39566b);
  margin: auto;
  padding: 0;
  width: min(400px, calc(100% - 32px));
  max-width: none;
  max-height: calc(100% - 36px);
  max-height: calc(100dvh - 36px - env(safe-area-inset-top));
  border: 0;
  border-radius: 22px;
  background: var(--paper, #fafbf8);
  color: var(--sheet-ink);
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: left;
}
.settings-sheet::backdrop {
  background: #09284b59;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}
.sheet-body {
  padding: 22px;
}
.settings-sheet :deep(button:focus-visible) {
  outline: 2px solid var(--sheet-blue) !important;
  outline-offset: -3px !important;
}
.sheet-body h3 {
  font-size: 20px;
  font-weight: 750;
  margin: 0 0 16px;
  color: inherit;
}
@media (max-width: 760px), (pointer: coarse) and (max-height: 540px) {
  .settings-sheet {
    width: 100%;
    border-radius: 24px 24px 0 0;
    margin: auto 0 0;
  }
  .sheet-body {
    padding: 12px max(20px, env(safe-area-inset-right)) calc(18px + env(safe-area-inset-bottom))
      max(20px, env(safe-area-inset-left));
  }
  .sheet-body::before {
    display: block;
    content: '';
    width: 36px;
    height: 4px;
    border-radius: 3px;
    margin: 0 auto 16px;
    background: #cbdbe4;
  }
  @media (prefers-reduced-motion: no-preference) {
    .settings-sheet[open] {
      animation: rise 0.24s cubic-bezier(0.18, 0.8, 0.25, 1);
    }
    @keyframes rise {
      from {
        translate: 0 25px;
        opacity: 0.5;
      }
    }
  }
}
</style>
