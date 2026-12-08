<template>
  <g class="work-punch" :class="{ 'reduced-motion': reduced }" :opacity="frame.opacity">
    <defs>
      <clipPath id="work-cat-behind-desk"><rect x="-12" y="-60" width="232" height="132"/></clipPath>
      <linearGradient id="work-desk-top" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#E8CFB4"/><stop offset="1" stop-color="#D7B696"/></linearGradient>
      <linearGradient id="squish-bear" x1="-18" y1="-40" x2="20" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F7B8DC"/><stop offset=".48" stop-color="#EA87BD"/><stop offset="1" stop-color="#C95E9B"/></linearGradient>
      <radialGradient id="bear-shine" cx="0" cy="0" r="1" gradientTransform="matrix(14 22 -18 11 -8 -35)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF" stop-opacity=".64"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>
      <pattern id="glitter-speckle" width="10" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="#FFF7FC"/><path d="m7 3 .8 1.5 1.5.5-1.5.7L7 7l-.7-1.3L5 5l1.3-.5L7 3Z" fill="#FFE8F6"/></pattern>
      <filter id="prop-shadow" x="-.3" y="-.3" width="1.6" height="1.8"><feGaussianBlur stdDeviation="1.5"/></filter>
    </defs>
    <g clip-path="url(#work-cat-behind-desk)"><CompanionActor animal="cat" :pose="frame.cat" hide-left-paw hide-right-paw/></g>
    <!-- The desk is the scene's only setting: shared props give the cat a clear work pose. -->
    <ellipse cx="81" cy="94" rx="78" ry="5" fill="#81634E" opacity=".12" filter="url(#prop-shadow)"/>
    <path d="M7 72h145v13H7z" fill="url(#work-desk-top)" stroke="#BA997A" stroke-width=".8"/>
    <path d="M7 73q38 1 71 0t74 0" stroke="#FFF4E5" stroke-width="1" opacity=".65"/>
    <path d="M19 85v8m121-8v8" stroke="#C49D79" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 94h8m112 0h8" stroke="#B58F6E" stroke-width="2" stroke-linecap="round"/>
    <!-- Laptop, keyboard and a tiny unfinished coffee make the desk read at a glance. -->
    <g transform="translate(47 70)"><path d="M-19-15q0-2 2-2h34q2 0 2 2V0h-38Z" fill="#9AB3B5" stroke="#718C91" stroke-width="1"/><rect x="-16" y="-14" width="32" height="11" rx="1.5" fill="#A7C1C2"/><path d="M-23 1h46l-4 2h-38Z" fill="#BBC9C3" stroke="#889B99" stroke-width=".6"/><circle cy="-8" r="1.6" fill="#DFEBE6"/></g>
    <g transform="translate(48 69)" fill="#F7EEE4" stroke="#C7B4A2" stroke-width=".45"><rect x="-12" y="-1" width="24" height="3" rx="1"/><path d="M-9 0h2m2 0h2m2 0h2m2 0h2m2 0h2M-7 1h2m2 0h2m2 0h2m2 0h2" stroke="#AF9F90" stroke-width=".6"/></g>
    <path :d="`M${frame.leftShoulder.x} ${frame.leftShoulder.y}Q40 69 ${frame.leftPaw.x} ${frame.leftPaw.y}`" fill="none" stroke="#758697" stroke-width="9" stroke-linecap="round"/>
    <path :d="`M${frame.leftShoulder.x} ${frame.leftShoulder.y}Q40 69 ${frame.leftPaw.x} ${frame.leftPaw.y}`" fill="none" stroke="#F3ECDD" stroke-width="6.5" stroke-linecap="round"/>
    <ellipse :cx="frame.leftPaw.x" :cy="frame.leftPaw.y" rx="4.2" ry="3" fill="#F8F5EC" stroke="#758697" stroke-width=".7"/>
    <g transform="translate(12 63)"><path d="M-4-5h8l-1 7q-3 3-6 0Z" fill="#F9F3EE" stroke="#B8A99C" stroke-width=".7"/><path d="M4-3q4 0 2 3H3" fill="none" stroke="#B8A99C" stroke-width=".8"/><path d="M-2-4q2-1 4 0" stroke="#A98575" stroke-width="1"/></g>
    <path d="M9 58q-3-4 0-7m5 7q3-4 0-7" fill="none" stroke="#D4C1B1" stroke-width=".7" stroke-linecap="round"/>
    <g transform="translate(135 59) rotate(-8)"><rect width="10" height="12" rx="1.5" fill="#F4DDAA"/><path d="M2 3h6M2 6h5" stroke="#BA9A65" stroke-width=".6"/></g>

    <!-- Plush bear rests on the desktop; every layer shares its squash and baseline. -->
    <g class="squeeze-toy" :transform="`translate(${frame.bear.x} ${frame.bear.y}) scale(${frame.bear.width * .7} ${frame.bear.squash * .7})`">
      <ellipse cy=".8" rx="18" ry="2.3" fill="#926F86" opacity=".14"/>
      <path d="M-12-33Q-20-47-25-39Q-29-31-18-24M12-33Q20-47 25-39Q29-31 18-24" fill="url(#squish-bear)" stroke="#B7528C" stroke-width="1.2"/>
      <path d="M-17-37Q-21-42-24-38M17-37Q21-42 24-38" fill="none" stroke="#FFE6F5" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M-18-34Q-23-26-20-13Q-18-2-9-.8H9Q18-2 20-13Q23-26 18-34Q10-40 0-39-10-40-18-34Z" fill="url(#squish-bear)" stroke="#B7528C" stroke-width="1.3"/>
      <path d="M-18-34Q-23-26-20-13Q-18-2-9-.8H9Q18-2 20-13Q23-26 18-34Q10-40 0-39-10-40-18-34Z" fill="url(#glitter-speckle)" opacity=".84"/>
      <path d="M-16-34Q-11-39-4-38 2-37 3-32 0-26-7-26-15-27-16-34Z" fill="url(#bear-shine)"/>
      <ellipse cx="-7" cy="-28" rx="1.55" ry="2.1" fill="#56364A"/><ellipse cx="7" cy="-28" rx="1.55" ry="2.1" fill="#56364A"/>
      <ellipse cy="-19" rx="8.2" ry="5.9" fill="#FCE9F4" stroke="#D985B4" stroke-width=".65"/>
      <path d="M-1.6-20Q0-22 1.6-20L0-18.5Z" fill="#955174"/><path d="M0-18.5v1.4m0 0q-2.5 2.4-4.5 0m4.5 0q2.5 2.4 4.5 0" fill="none" stroke="#955174" stroke-width=".8" stroke-linecap="round"/>
      <path d="M-15-17q-3-1.7-5 .5m35-.5q3-1.7 5 .5" fill="none" stroke="#C8669C" stroke-width=".8" stroke-linecap="round"/>
      <path d="M-16-7Q-12-10-7-7m14 0q5-3 9 0" fill="none" stroke="#D66AA7" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M-14-35q-2 4-2 7m27-8q4 4 4 7M-2-32l1 1m10 5 1 1" stroke="#FFF" stroke-width="1.2" stroke-linecap="round" opacity=".86"/>
    </g>

    <!-- Right arm swings overhead. The wrist/fist lands on the toy's changing top edge. -->
    <path :d="`M${frame.shoulder.x} ${frame.shoulder.y} L${frame.elbow.x} ${frame.elbow.y} L${frame.fist.x} ${frame.fist.y}`" fill="none" stroke="#758697" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path :d="`M${frame.shoulder.x} ${frame.shoulder.y} L${frame.elbow.x} ${frame.elbow.y} L${frame.fist.x} ${frame.fist.y}`" fill="none" stroke="#F3ECDD" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle :cx="frame.fist.x" :cy="frame.fist.y" r="5.5" fill="#758697"/>
    <circle :cx="frame.fist.x" :cy="frame.fist.y - .5" r="4.5" fill="#F3ECDD"/>
    <path :d="`M${frame.fist.x - 2.4} ${frame.fist.y - 1}q2 1 4.5 0`" fill="none" stroke="#D8CDBB" stroke-width=".8" stroke-linecap="round"/>

    <!-- Arms sit in front of the desktop and cat, so neither hand can disappear behind its torso. -->
    <g v-if="frame.impact > .02" :opacity="frame.impact" :transform="`translate(${frame.bear.x} ${frame.bear.top})`" stroke="#D6A75E" stroke-width="1.2" stroke-linecap="round"><path d="m-24-2-5-4m51 4 5-4m-29-3v-6m-10 7-4-4m24 4 4-4"/></g>
    <g v-if="frame.relief > .1" :opacity="frame.relief" fill="#D6B36C"><path d="m82 18 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Zm56 4 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"/></g>
    <g v-if="frame.stress > .1" :opacity="frame.stress" stroke="#C6A282" stroke-width="1.2" stroke-linecap="round"><path d="M65 34v-5m8 7 3-4m-13 3-3-4"/></g>
  </g>
</template>
<script setup lang="ts">
import CompanionActor from './CompanionActor.vue'
import type { WorkPunchFrame } from '../companion/workPunch.ts'
defineProps<{ frame: WorkPunchFrame; reduced: boolean }>()
</script>
<style scoped>
.squeeze-toy{transform-box:view-box;transform-origin:0 0}
</style>
