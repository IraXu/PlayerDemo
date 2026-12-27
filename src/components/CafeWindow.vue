<template>
  <div class="window" aria-hidden="true">
    <svg viewBox="0 0 300 230" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="cafe-haze" x2="0" y2="1">
          <stop stop-color="#789789"/>
          <stop offset="1" stop-color="#e7edcc" stop-opacity=".2"/>
        </linearGradient>
        <linearGradient id="cafe-leaf" x2=".3" y2="1">
          <stop stop-color="#a8b562"/>
          <stop offset="1" stop-color="#486341"/>
        </linearGradient>
        <g id="cafe-sprig">
          <path stroke="#706742" stroke-width=".8" d="M0 0Q-25 16-70 11m41-1-12 11M-16 7l-21-9"/>
          <path fill="url(#cafe-leaf)" d="M-51 12Q-75 7-89 21q24-2 38-9m14 0q-17 3-25 25 21-14 25-25m-3 8q-8 9-4 26 10-17 4-26m9-17q-18-17-35-10 21 9 35 10m7 6q14 1 11 27-9-17-11-27Z"/>
          <path fill="#92a758" d="M-16 7q-17 8-13 30 12-17 13-30M-48 12Q-60-1-83 5q16 8 35 7m7-15q-10-11-32-14 23 14 32 14Z"/>
        </g>
        <linearGradient id="cafe-celadon">
          <stop stop-color="#546a57"/>
          <stop offset=".18" stop-color="#88a08a"/>
          <stop offset=".61" stop-color="#cddec1"/>
          <stop offset=".84" stop-color="#f8f6dd"/>
          <stop offset="1" stop-color="#b3bf9e"/>
        </linearGradient>
      </defs>

      <!-- 窗外的山脊与水面 -->
      <circle cx="97" cy="68" r="20" fill="#fffdf3"/>
      <g class="hills">
        <path fill="#d6e0d3" d="M0 94q30-8 43-1t17 5l19 11q26-15 52-3l43 20q58-1 75-24l51-11v70H0Z"/>
        <path fill="url(#cafe-haze)" opacity=".7" d="M0 93q25 4 46 20t34 4q16-10 43 9t53 6l45 13 79-23v41H0Z"/>
        <path fill="url(#cafe-haze)" d="M300 107q-27-1-55 12l-12-1-23 9q-15 1-41 19l-26 8-27 4 184 4Z"/>
        <path fill="#94ac88" d="M0 121q22 5 38 14l21 3 35 15 42 10H0Z"/>
      </g>
      <path fill="#fbf8dc" d="M0 163h177l-81 4 175 2-202 4 110 3L0 180Z"/>
      <path stroke="#ffffea" stroke-width="1.6" d="M64 181h67m18 0h19m-66 6h32m8 4h65m16 0h4m-127 8h64m-49 14h77"/>
      <path fill="url(#cafe-leaf)" opacity=".46" d="M300 171q-16-5-27 8-15-2-29 12-10-1-18 7l-24 2q-15-3-31 13l-48 17h177ZM0 164q16-10 24 6 16-5 28 11 18 2 32 27l28 22H0Z"/>

      <!-- 上方的枝叶与远处飞鸟 -->
      <path stroke="#738375" stroke-width="1.1" stroke-linecap="round" d="M120 82q5-2 8 2 1-5 8-6m5-7q3-1 6 2 2-4 5-4"/>
      <g opacity=".45">
        <use href="#cafe-sprig" transform="translate(2 5) scale(-.95 .9) rotate(-8)"/>
        <use href="#cafe-sprig" transform="translate(-10 24) scale(-.66 .58) rotate(-18)"/>
        <use href="#cafe-sprig" transform="translate(299 27) scale(1.34 1.33) rotate(-16)"/>
      </g>
      <g class="canopy">
        <path stroke="#635c3a" stroke-width="2.1" d="M317-8Q237 11 194 6T96 33m139-26-52 37m86-42-34 47"/>
        <use href="#cafe-sprig" transform="translate(114 21) rotate(-22) scale(.8)"/>
        <use href="#cafe-sprig" transform="translate(175 7) rotate(-3) scale(1.05)"/>
        <use href="#cafe-sprig" transform="translate(224 19) rotate(-24) scale(.7)"/>
        <use href="#cafe-sprig" transform="translate(262 9) rotate(-5) scale(1.2)"/>
        <use href="#cafe-sprig" transform="translate(319 6) rotate(-22) scale(1.32)"/>
        <use href="#cafe-sprig" transform="translate(302 52) rotate(-24) scale(.85)"/>
      </g>

      <!-- 窗沿青瓷与折枝 -->
      <ellipse cx="227" cy="227" rx="33" ry="3" fill="#43533a" opacity=".34"/>
      <g transform="translate(244 229)">
        <path stroke="#756435" stroke-width="1.4" d="M0-24Q-6-88-72-121M-16-75q5-10 4-24M-1-26q6-41 41-69"/>
        <path fill="#637d46" d="M-21-88q-21-18-43-13 21 13 43 13m-9-11q6-17-12-33-2 20 12 33m42 34q-3-17 13-28-9 12-13 28m12-13q27-8 26-21-12 4-26 21m-39 4q-5-14-35-9 21 9 35 9Z"/>
        <path fill="#9ea751" d="M-48-107q-14-1-32-21 25 5 32 21m10 3q-12-4-41-4 20 10 41 4m30 45q-25-23-40-7 32-1 40 7m18 2q11-20 37-14-12 11-37 14Z"/>
        <g fill="#fffdf3" stroke="#ded3ac" stroke-width=".7">
          <circle cx="-16" cy="-101" r="4"/>
          <circle cx="-9" cy="-101" r="4.3"/>
          <circle cx="-12" cy="-96" r="4"/>
          <circle cx="-13" cy="-100" r="2" fill="#e1a94e"/>
        </g>
        <path fill="url(#cafe-celadon)" stroke="#798465" stroke-width=".6" d="M-7-55h14c-2 23 16 18 16 36q0 12-10 19h-26q-10-7-10-19c0-18 18-13 16-36Z"/>
        <ellipse rx="7" ry="1.3" cy="-55" fill="#72846a" stroke="#fcf5e1"/>
        <path stroke="#fffdee" stroke-width="2" opacity=".8" d="M11-34q10 6 9 15"/>
      </g>
    </svg>
    <div class="sill"></div>
  </div>
</template>

<style scoped>
.window {
  position: absolute;
  inset: 0 6% 27% 40%;
  background: radial-gradient(ellipse at 35% 37%, #fff3cc 4%, transparent 55%),
              linear-gradient(#c9dfd8, #fff4cf 65%, #dce5d2 72%, #a4c4ae);
  box-shadow: 0 0 0 .4cqw #805734, -.45cqw 0 0 .4cqw #e0b988;
}
.window svg { display: block; width: 100%; height: 94%; }
.hills { filter: blur(1.2px); }
.canopy { opacity: .84; transform-origin: 100% 0; }
@media (prefers-reduced-motion: no-preference) {
  .canopy { animation: breeze 9s ease-in-out infinite alternate; }
  @keyframes breeze { to { transform: rotate(-1.6deg); } }
}
.sill {
  position: absolute;
  inset: 94% -4% 0;
  background: linear-gradient(#fff0cc, #d6ac7d 42%, #fff1d2 46%, #b88758 60%, #8c5c37);
  clip-path: polygon(4% 0, 96% 0, 100% 38%, 100% 68%, 98% 68%, 98% 100%, 2% 100%, 2% 68%, 0 68%, 0 38%);
}
</style>
