<template>
  <svg class="outfit-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <template v-if="kind === 'top'">
      <path d="M11 6h10l4.6 3.2-2 4-2.6-1.4V26H9.9V11.8L7.3 13.2l-2-4Z" fill="#E7D3AC" stroke="#C1A57A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M13.4 6c.5 1.3 1.4 2 2.6 2s2.1-.7 2.6-2" fill="none" stroke="#C1A57A" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M10.4 24.4h11.2" stroke="#C1A57A" stroke-width="1.2" stroke-linecap="round"/>
    </template>

    <template v-else-if="kind === 'coat'">
      <path d="M12 5.6 16 9l4-3.4 4.4 2.8-1.9 4.2-2.3-1.2v14.4H10.2V11.4l-2.3 1.2-1.9-4.2Z" fill="#C08A6A" stroke="#9C6B4F" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M13.4 5.6 16 10.6l2.6-5-2.6-2.2Z" fill="#D3A181" stroke="#9C6B4F" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M16 10.6V26" stroke="#9C6B4F" stroke-width="1.1"/>
      <circle cx="18.5" cy="16.4" r=".9" fill="#8C5B42"/>
      <circle cx="18.5" cy="19.8" r=".9" fill="#8C5B42"/>
    </template>

    <template v-else-if="kind === 'pants'">
      <path d="M10.6 5h10.8l1.2 7.6L21.4 27h-3.8l-1.6-9.4-1.6 9.4h-3.8L8.6 12.6Z" fill="#8C9C78" stroke="#6C7C5A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M10.2 9.4h11.6" stroke="#6C7C5A" stroke-width="1.1"/>
    </template>

    <template v-else-if="kind === 'skirt'">
      <path d="M12 5.8h8l.9 5.2H11.1Z" fill="#D3A39B" stroke="#AF7F76" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M11.1 11h9.8L24 24.6c-5 2.4-11 2.4-16 0Z" fill="#D3A39B" stroke="#AF7F76" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M16 12.4v11.2" stroke="#C08D85" stroke-width="1"/>
    </template>

    <template v-else-if="kind === 'shoe'">
      <path d="M6.6 21.4v-5.6c0-1.5 1-2.5 2.6-2.5 1.6 0 2.6.8 3.4 1.9.8 1.1 1.7 1.7 3 1.9l6.1.9c2.3.3 3.9 1.3 3.9 3.5v.6H8.2a1.6 1.6 0 0 1-1.6-1.6Z" fill="#B3946F" stroke="#8E7250" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M6.2 24.4h21.2" stroke="#8E7250" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M12.4 14.8l2.2 2.6M15.2 14.2l2.2 2.6" stroke="#9C8261" stroke-width="1"/>
    </template>

    <template v-else-if="kind === 'scarf'">
      <path d="M7.2 9.2c0-1 .8-1.8 1.8-1.8h14c1 0 1.8.8 1.8 1.8v1.6c0 1-.8 1.8-1.8 1.8H9c-1 0-1.8-.8-1.8-1.8Z" fill="#C0725F" stroke="#97503F" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M11 12.6h4.4v10.6l-2.2 2.4-2.2-2.4Z" fill="#C0725F" stroke="#97503F" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M16.6 12.6h4.2v8.4l-2.1 2.2-2.1-2.2Z" fill="#C0725F" stroke="#97503F" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M11.9 15h2.4M17.6 15h2.2" stroke="#D08D7B" stroke-width="1.1" stroke-linecap="round"/>
    </template>

    <template v-else-if="kind === 'beanie'">
      <path d="M8.4 20.6c0-4.9 3.4-8.6 7.6-8.6s7.6 3.7 7.6 8.6Z" fill="#7E93A6" stroke="#5C7286" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="7.4" y="20.2" width="17.2" height="4.4" rx="2.2" fill="#8FA4B5" stroke="#5C7286" stroke-width="1.2"/>
      <circle cx="16" cy="9.6" r="2.3" fill="#DCCBA8" stroke="#5C7286" stroke-width="1.1"/>
    </template>

    <template v-else>
      <path d="M13.2 10.4a2.5 2.5 0 0 1 5 0v1.2a2.5 2.5 0 0 1 5 0v6.8c0 3.6-2.6 6-6.4 6h-1.4c-2.9 0-4.8-1.9-4.8-4.8v-3l-2-2.3c-.9-1 .3-2.5 1.6-2.1l3 1Z" fill="#B48E6B" stroke="#8B694A" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="12.6" y="22.2" width="11.4" height="3.6" rx="1.2" fill="#C6A483" stroke="#8B694A" stroke-width="1.1"/>
      <path d="M15.8 12.6v4.8M20.4 13v4.4" stroke="#A07E5D" stroke-width="1"/>
    </template>
  </svg>
</template>

<script lang="ts">
export type OutfitIconKind =
  | 'top'
  | 'coat'
  | 'pants'
  | 'skirt'
  | 'shoe'
  | 'scarf'
  | 'beanie'
  | 'gloves'
</script>

<script setup lang="ts">
defineProps<{ kind: OutfitIconKind }>()
</script>

<style scoped>
.outfit-icon{display:block;width:32px;height:32px}
</style>
