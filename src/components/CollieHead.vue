<template>
  <g stroke="#758697" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
    <g class="dog-ear left-ear">
      <path d="M26 39Q17 29 20 16 21 12 25 15L40 28Z" fill="#697888"/>
      <path d="M25 22 27 32 34 29Z" fill="#D8B9B4" stroke="none"/>
    </g>
    <g class="dog-ear right-ear">
      <path d="M60 29Q72 15 79 18L83 31Q78 36 72 30L75 40Z" fill="#697888"/>
      <path d="m70 25 7-2 2 7Z" fill="#D8B9B4" stroke="none"/>
    </g>
    <path d="M24 39C25 28 37 25 50 26S75 28 76 39L80 50 77 54 80 58C75 67 64 73 50 73S25 67 20 58L23 54 20 50Z" fill="#697888"/>
    <!-- One clean white blaze and rounded cheeks: identical detail density to the other dogs. -->
    <path d="M47 27Q50 25 53 27L55 47Q63 51 76 50L75 59Q66 70 50 70 34 70 25 59L24 50Q37 51 45 47Z" fill="#FAF7EF" stroke="none"/>
    <g v-if="!eating" class="dog-eyes" fill="#53697B" stroke="none">
      <ellipse cx="35" cy="46" rx="2.7" ry="3.5"/><ellipse cx="65" cy="46" rx="2.7" ry="3.5"/>
      <circle cx="35.8" cy="44.8" r=".9" fill="#FFF"/><circle cx="65.8" cy="44.8" r=".9" fill="#FFF"/>
    </g>
    <path v-else d="M31 46q4 4 8 0m22 0q4 4 8 0" fill="none" stroke-width="1.4"/>
    <path d="M30 39q4-2 8 0m24 0q4-2 8 0" fill="none" stroke="#BCC6CC" stroke-width="1.7"/>
    <g fill="#DDB9B9" stroke="none" opacity=".65"><ellipse cx="28" cy="54" rx="4.5" ry="2.3"/><ellipse cx="72" cy="54" rx="4.5" ry="2.3"/></g>
    <path d="M37 60C37 54 44 52 50 55 56 52 63 54 63 60Q62 68 50 65 38 68 37 60Z" fill="#FFFCF3" stroke="none"/>
    <path d="M45 54Q50 52 55 54Q56 57 50 59 44 57 45 54Z" fill="#596D7B" stroke="none"/>
    <path d="M50 59v2m-6 0q2 3 6 1 4 2 6-1" fill="none" stroke-width="1.15"/>
    <path v-if="!eating" d="M48 64q3 2 7 0l-1 4q-3 3-5 0Z" fill="#DFA8AE" stroke="#BA9299" stroke-width=".7"/>
  </g>
</template>
<script setup lang="ts">
defineProps<{ eating?: boolean }>()
</script>
