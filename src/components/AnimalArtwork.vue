<template>
  <g stroke="#758697" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="50" cy="93" rx="26" ry="3" fill="#A58B71" opacity=".12" stroke="none" />
    <g v-if="animal !== 'bear'" :class="animal === 'fox' ? 'companion-fox-tail' : 'companion-tail cat-tail'">
      <path v-if="animal === 'fox'" d="M65 84C88 90 99 72 89 53 88 66 72 62 68 73Z" :fill="coat" />
      <path v-if="animal === 'fox'" d="M89 53C88 61 81 63 77 66L88 74C93 68 93 60 89 53Z" fill="#FFF7E8" stroke="none" />
      <path v-if="animal === 'cat'" d="M70 83C91 87 94 65 84 65" fill="none" stroke="#758697" stroke-width="9" />
      <path v-if="animal === 'cat'" d="M70 83C91 87 94 65 84 65" fill="none" :stroke="furTone" stroke-width="5.5" />
    </g>
    <path d="M35 63C26 71 26 82 31 88 37 94 63 94 69 88 74 82 74 71 65 63Z" :fill="coat" />
    <ellipse cx="50" cy="79" rx="12" ry="11" :fill="bellyTone" stroke="none" />
    <path d="M34 74 33 83M66 74 67 83" opacity=".5" />
    <g class="animal-head">
    <g v-if="animal === 'bear'">
      <circle cx="26" cy="28" r="11" :fill="coat" /><circle cx="74" cy="28" r="11" :fill="coat" />
      <circle cx="26" cy="28" r="5.6" fill="#E9BA9B" stroke="none" /><circle cx="74" cy="28" r="5.6" fill="#E9BA9B" stroke="none" />
      <path d="M20 46C20 25 34 22 50 22S80 25 80 46C83 64 69 71 50 71S17 64 20 46Z" :fill="coat" />
      <ellipse cx="50" cy="54" rx="15" ry="11" fill="#F9E7CB" stroke="none" />
    </g>
    <g v-else>
      <path :d="animal === 'fox' ? 'M21 40 19 12Q20 9 24 12L42 25Q50 23 58 25L76 12Q80 9 81 13L79 40 85 49Q76 68 50 72 24 68 15 49Z' : 'M21 39 23 16Q24 12 28 15L42 25Q50 23 58 25L72 15Q76 12 77 16L79 39C88 58 75 70 50 70S12 58 21 39Z'" :fill="coat" />
      <path v-if="tabby" d="M38 54Q50 49 62 54 61 63 50 64 39 63 38 54Z" :fill="bellyTone" stroke="none" />
      <path d="M27 33 28 21 37 28M63 28 72 21 73 33" fill="#E6AF9E" stroke="none" />
      <path v-if="animal === 'fox'" d="M18 46Q30 41 50 53 70 41 82 46 75 65 50 69 25 65 18 46Z" fill="#F8F5EC" stroke="none" />
      <g v-else :fill="furTone" stroke="none">
        <path d="M38 26Q40 40 44 36L46 25ZM49 24Q50 38 54 35L56 25Z" />
        <path d="M20 43 29 46 20 49ZM21 52 29 54 24 58Z" />
      </g>
    </g>
    <g class="companion-eye cat-eye" :fill="eyeTone" stroke="none">
      <ellipse cx="37" cy="46" rx="2.5" ry="3.3" /><ellipse cx="63" cy="46" rx="2.5" ry="3.3" />
      <circle cx="37.7" cy="44.8" r=".8" fill="#FFF" /><circle cx="63.7" cy="44.8" r=".8" fill="#FFF" />
    </g>
    <g fill="#D3B3B7" stroke="none" opacity=".65"><ellipse cx="29" cy="54" rx="5" ry="2.6" /><ellipse cx="71" cy="54" rx="5" ry="2.6" /></g>
    <path d="M47 53Q50 51 53 53 53 55 50 56 47 55 47 53Z" :fill="noseTone" stroke="none" />
    <path v-if="tired" d="M46.5 60Q50 56.8 53.5 60" stroke="#9C7D87" stroke-width="1.1" fill="none" />
    <path v-else d="M50 56V58M45.5 58Q48 61 50 58 52 61 54.5 58" stroke-width="1.3" fill="none" />
    <path v-if="animal === 'cat'" d="M26 53 17 51M26 57 18 58M74 53 83 51M74 57 82 58" stroke-width="1.1" opacity=".55" />
    <slot name="face-details" />
    </g>
    <g v-if="animal === 'cat' && aviatorHat" class="companion-knit-hat" stroke-linecap="round" stroke-linejoin="round">
      <!-- Rounded crown, broad folded rib-knit brow band and cheek-side ear covers. -->
      <path d="M19 36C18 22 30 10 50 10S82 22 81 36L77 41H23Z" fill="#E9C9D5" stroke="#A88F9B" stroke-width="1.5" />
      <path d="M22 32Q50 27 78 32L80 40Q50 35 20 40Z" fill="#F1D9E1" stroke="#A88F9B" stroke-width="1.3" />
      <path d="M22 35 23 40M27 34 28 40M32 33.5 33 39.5M37 33 38 39M42 32.5 43 39M47 32.2 48 39M52 32.2 53 39M57 32.5 58 39M62 33 63 39.5M67 33.5 68 40M72 34 73 40M77 35 78 40" fill="none" stroke="#D3AEBE" stroke-width="1.2" />
      <path d="M21 38C16 42 16 50 19 56Q22 61 29 57L31 43 28 38Z" fill="#E9C9D5" stroke="#A88F9B" stroke-width="1.4" />
      <path d="M79 38C84 42 84 50 81 56Q78 61 71 57L69 43 72 38Z" fill="#E9C9D5" stroke="#A88F9B" stroke-width="1.4" />
      <path d="M19 46Q23 44 28 46M81 46Q77 44 72 46" fill="none" stroke="#F5E4E9" stroke-width="1.1" />
      <path d="M26 18Q35 12 44 12M53 12Q65 12 73 19M24 25Q28 17 33 15M76 25Q72 17 67 15" fill="none" stroke="#F7E8ED" stroke-width="1.2" />
    </g>
    <!-- 按参考图绘制：炭灰毛呢、奶白宽边，宽围领压住斜叠的围巾。 -->
    <g v-if="animal === 'cat'" stroke="none">
      <defs>
        <pattern :id="scarfTextureId" width="2" height="2" patternUnits="userSpaceOnUse">
          <path d="m.2.4.5.6m.5.4.5-.6" fill="none" stroke="#D0D0CA" stroke-width=".16" opacity=".08" />
          <path d="m1.3.1.4.5M.1 1.4l.4.4" fill="none" stroke="#242A30" stroke-width=".18" opacity=".1" />
        </pattern>
      </defs>
      <g class="companion-scarf cat-scarf">
        <!-- 后层垂尾，奶白色沿长边贯穿。 -->
        <path d="M45 75 57 75 63 89Q60 92 51 90Z" fill="#494C50" />
        <path d="M52 76 57 75 63 89Q61 90.5 58 90.7Z" fill="#EAE6D9" />
        <path d="M45 75 57 75 63 89Q60 92 51 90Z" :fill="`url(#${scarfTextureId})`" />
        <!-- 前层宽布面斜向右上收拢，宽奶白条纹顺着下缘转弯。 -->
        <path d="M32 72Q48 77 69 68 66 79 55 84 47 89 37 88 33 83 32 72Z" fill="#4D5258" />
        <path d="M36 82Q48 84 65.8 74.8L62.5 80Q49 90 37 88Z" fill="#EAE6D9" />
        <path d="M32 72Q48 77 69 68 66 79 55 84 47 89 37 88 33 83 32 72Z" :fill="`url(#${scarfTextureId})`" />
      </g>
      <!-- 松厚的横向围领，左侧翻折、右侧略高。 -->
      <path d="M29 65Q47 73 70 64L72 70Q64 78 40 80 31 80 28 74 26 70 29 65Z" fill="#494C50" />
      <path d="M29 65Q47 73 70 64L72 70Q64 78 40 80 31 80 28 74 26 70 29 65Z" :fill="`url(#${scarfTextureId})`" />
      <path d="M29 73Q32 78 41 77.8 58 77 70 69.5" fill="none" stroke="#34393F" stroke-width=".75" opacity=".65" />
      <path d="M30 73Q33 76.5 40 76.7" fill="none" stroke="#73777A" stroke-width=".55" opacity=".55" />
    </g>
    <g v-else>
      <path d="M33 68Q50 74 67 68L65 74Q50 80 35 74Z" :fill="scarfTone" stroke="none" />
      <path class="companion-scarf" d="M38 74 36 85 43 83 46 76" :fill="scarfTone" stroke="none" />
      <circle cx="51" cy="75" r="2.8" fill="#D6CBB4" stroke="#A99D87" stroke-width=".8" />
    </g>
    <g class="animal-paws"><ellipse cx="37" cy="89" rx="9" ry="4.5" :fill="pawTone" /><ellipse cx="63" cy="89" rx="9" ry="4.5" :fill="pawTone" />
    <path d="M35 88V90M39 88V90M61 88V90M65 88V90" stroke-width=".8" opacity=".5" />
    </g>
    <g v-if="animal === 'cat' && aviatorHat" class="companion-knit-hat-ties" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 47C22 58 30 65 41 72S58 84 62 94M78 47C78 58 70 65 59 72S42 84 38 94" stroke="#A88F9B" stroke-width="3.6" />
      <path d="M22 47C22 58 30 65 41 72S58 84 62 94M78 47C78 58 70 65 59 72S42 84 38 94" stroke="#E9C9D5" stroke-width="2.7" />
      <path d="M22 47C22 58 30 65 41 72S58 84 62 94M78 47C78 58 70 65 59 72S42 84 38 94" stroke="#F8E9EE" stroke-width=".7" stroke-dasharray="1.1 1.7" />
      <path d="M60 93q2 2 4 0M36 93q2 2 4 0" stroke="#D3AEBE" stroke-width="1.2" />
    </g>
    <g v-if="speaking" class="companion-waves" fill="none"><path d="M83 39Q90 45 83 51" /><path d="M89 34Q100 45 89 56" /></g>
  </g>
</template>
<script setup lang="ts">
import { computed, useId } from 'vue'
const scarfTextureId = `cat-scarf-wool-${useId()}`
const props = withDefaults(defineProps<{ animal?: 'cat' | 'bear' | 'fox'; speaking?: boolean; pink?: boolean; tired?: boolean; aviatorHat?: boolean; variant?: 'cream' | 'tabby' }>(), { animal: 'cat', speaking: false, pink: false, tired: false, aviatorHat: false, variant: 'cream' })
/** 狸花猫：给躲猫猫的猫猫一套不同于其他猫的灰色虎斑、白口鼻和琥珀眼睛 */
const tabby = computed(() => props.animal === 'cat' && props.variant === 'tabby')
const coat = computed(() => ({
  cat: tabby.value ? '#9BA8B1' : props.pink ? '#E2CCD3' : '#F3ECDD',
  bear: '#CCC1AF',
  fox: '#DFAD89',
})[props.animal])
const furTone = computed(() => tabby.value ? '#6E7D88' : props.pink ? '#C2A6B2' : '#C8BDAA')
const bellyTone = computed(() => tabby.value ? '#F4F0E3' : '#F8F5EC')
const pawTone = computed(() => props.animal === 'bear' ? '#F9E7CB' : tabby.value ? '#F4F0E3' : '#F8F5EC')
const eyeTone = computed(() => tabby.value ? '#B58A4F' : '#596F80')
const noseTone = computed(() => tabby.value ? '#B0827F' : props.animal === 'cat' ? '#B995A1' : '#667E8F')
const scarfTone = computed(() => tabby.value ? '#D9B36C' : props.animal === 'fox' ? '#9DB5C6' : '#9BB9CD')
</script>
