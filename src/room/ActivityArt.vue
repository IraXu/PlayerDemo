<template>
  <svg viewBox="0 0 72 72" fill="none" stroke="#122646" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" aria-hidden="true">
    <g v-if="kind === 'fortune'" transform="rotate(12 36 36)">
      <path d="m20 33-8-19 6-3 9 18m-1-1-2-21 7-1 2 22m6 1 4-17 7 2-5 16" fill="white"/>
      <path d="m16 19 5-3m5-4 4-1m13 7 4 1" stroke="#f16c45" stroke-width="3"/>
      <path d="M15 27q19-5 40 0l-4 34q-15 5-32 0Z" fill="#80bfe3"/>
      <path d="M15 27q20 5 40 0m-36 29q14 5 31 1"/>
      <path d="m34 35 10 9-10 10-9-10Z" fill="white"/>
      <path d="m34 41 .1 6m-3-3h6" stroke="#0071b9"/>
    </g>
    <g v-else-if="kind === 'weather'">
      <circle cx="44" cy="28" r="14" fill="#fbe345"/>
      <path v-for="i in 10" :key="i" :transform="'rotate('+i*36+' 44 28)'" d="M44 8V4"/>
      <path d="M16 56C1 55 4 35 18 36c1-20 31-18 31 1 18-6 22 20 6 19Z" fill="#fafafa"/>
      <path d="M22 61l-2 5m13-5-2 5m13-5-2 5" stroke="#0071b9" stroke-width="3"/>
    </g>
    <g v-else-if="kind === 'tree'">
      <path d="M25 40h19v21H25Z" fill="white"/>
      <path d="M4 45q-2-28 8-32h35c16 0 18 14 17 32Z" fill="#85c7ec"/>
      <path d="M4 45q-2-36 13-32c9 1 12 14 10 32Z" fill="#122646"/>
      <path d="M44 32V5h15v10H44Z" fill="#eb744a"/>
      <path d="m3 57 4-24 30 4-6 25Z" fill="white"/>
      <path d="m7 34 12 15 17-11M37 61h12"/>
    </g>
    <g v-else>
      <path d="M6 56q7 8 16 2c7-4 1-9-4-5-6 5 6 12 15 9"/>
      <circle cx="40" cy="40" r="23" fill="#85c7ec"/>
      <path d="M19 32q22 3 34 25M22 26q25 4 35 26M27 22q22 3 33 23M21 52q5-10 15-12m-10 17q6-11 16-13m-10 16q5-8 14-12M53 7 17 40m46-23L46 32"/>
      <circle cx="54" cy="7" r="3" fill="#f16c45"/><circle cx="63" cy="17" r="3" fill="#f16c45"/>
    </g>
  </svg>
</template>
<script setup lang="ts">
defineProps<{kind:'fortune'|'tree'|'weather'|'play'}>()
</script>
