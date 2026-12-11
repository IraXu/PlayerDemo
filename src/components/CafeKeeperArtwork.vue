<template>
  <g class="cafe-keeper" stroke="#4A5260" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <!-- 蓝重点色暹罗：奶油底 + 灰蓝重点色（耳 / 眼周 / 尾 / 爪），亮蓝眼睛；趴在窗台上，下巴垫爪。 -->
    <path d="M24 88c0-11 11-19 26-19s26 8 26 19c0 5-11 9-26 9s-26-4-26-9Z" fill="#F8EFDD"/>
    <ellipse cx="50" cy="88" rx="15" ry="6.5" fill="#FCF5E6" stroke="none"/>
    <g class="keeper-tail">
      <path d="M74 92c14 3 17-9 8-15-4-3-7-1-8 2" fill="none" stroke="#4A5260" stroke-width="7"/>
      <path d="M74 92c14 3 17-9 8-15-4-3-7-1-8 2" fill="none" stroke="#7F8F9C" stroke-width="4"/>
    </g>
    <g class="keeper-ears">
      <path d="M30 42 26 16q0-3 4-1l14 13Z" fill="#7F8F9C"/>
      <path d="M70 42 74 16q0-3-4-1L56 28Z" fill="#7F8F9C"/>
      <path d="M31 38 29 24l9 8Z" fill="#C7A3A8" stroke="none"/>
      <path d="M69 38 71 24l-9 8Z" fill="#C7A3A8" stroke="none"/>
    </g>
    <path d="M50 31c14 0 25 9 25 20 0 6-2 11-6 15-4 5-11 7-19 7s-15-2-19-7c-4-4-6-9-6-15 0-11 11-20 25-20Z" fill="#F8EFDD"/>
    <path d="M34 47q2-13 16-13t16 13q1 8-5 10.6-5 2.6-11 2.6t-11-2.6q-6-2.6-5-10.6Z" fill="#7F8F9C" stroke="none"/>
    <g class="keeper-eyes">
      <ellipse cx="41" cy="48" rx="5.4" ry="5.6" transform="rotate(-8 41 48)" fill="#8FD2EE" stroke-width="1"/>
      <ellipse cx="41" cy="48.4" rx="2.1" ry="3.9" fill="#2C3E49" stroke="none"/>
      <circle cx="39.2" cy="45.6" r="1.6" fill="#FFFFFF" stroke="none"/>
      <circle cx="42.8" cy="50.4" r=".8" fill="#FFFFFF" stroke="none" opacity=".85"/>
      <ellipse cx="59" cy="48" rx="5.4" ry="5.6" transform="rotate(8 59 48)" fill="#8FD2EE" stroke-width="1"/>
      <ellipse cx="59" cy="48.4" rx="2.1" ry="3.9" fill="#2C3E49" stroke="none"/>
      <circle cx="57.2" cy="45.6" r="1.6" fill="#FFFFFF" stroke="none"/>
      <circle cx="60.8" cy="50.4" r=".8" fill="#FFFFFF" stroke="none" opacity=".85"/>
    </g>
    <path d="M47 57Q50 55 53 57 53 59 50 60 47 59 47 57Z" fill="#B7939C" stroke-width="1.1"/>
    <path d="M50 60v2M46 62q2 2.6 4 .6M54 62q-2 2.6-4 .6" stroke="#6F7580" stroke-width="1.2" fill="none"/>
    <path d="M48.6 64.4q1.4 2.4 2.8 0 1.4 2.4-1.4 2.4t-1.4-2.4Z" fill="#E39A9A" stroke="none"/>
    <path d="M29 56 19 54M30 60 20 62M71 56 81 54M70 60 80 62" stroke="#B2A08A" stroke-width="1.2" opacity=".85"/>
    <ellipse cx="32" cy="57" rx="5" ry="2.5" fill="#E8B6A6" stroke="none" opacity=".45"/>
    <ellipse cx="68" cy="57" rx="5" ry="2.5" fill="#E8B6A6" stroke="none" opacity=".45"/>
    <ellipse cx="43" cy="81" rx="8.4" ry="4.4" fill="#7F8F9C"/>
    <ellipse cx="57" cy="82.4" rx="8.4" ry="4.4" fill="#7F8F9C"/>
    <path d="M40 80V82M44 80V82M54 81.4V83.4M60 81.4V83.4" stroke-width=".8" opacity=".55"/>
    <ellipse cx="50" cy="96" rx="31" ry="3" fill="#A58B71" opacity=".14" stroke="none"/>
  </g>
</template>
<style scoped>
.keeper-eyes{transform-box:fill-box;transform-origin:center;animation:keeperBlink 6.5s infinite}
.keeper-tail{transform-box:fill-box;transform-origin:0% 100%;animation:keeperTail 4.6s ease-in-out infinite}
.keeper-ears{transform-box:fill-box;transform-origin:50% 100%;animation:keeperEar 9s ease-in-out infinite}
@keyframes keeperBlink{0%,90%,100%{transform:scaleY(1)}94%,96%{transform:scaleY(.08)}}
@keyframes keeperTail{0%,100%{rotate:-2deg}50%{rotate:3.5deg}}
@keyframes keeperEar{0%,86%,100%{rotate:0deg}90%{rotate:5deg}95%{rotate:-1.5deg}}
@media(prefers-reduced-motion:reduce){.keeper-eyes,.keeper-tail,.keeper-ears{animation:none}}
</style>
