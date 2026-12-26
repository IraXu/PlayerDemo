<template>
  <svg :viewBox="compact ? '68 6 208 168' : '0 0 340 178'" fill="none" aria-hidden="true" class="winter-cafe-art" :class="{ compact }">
    <defs>
      <linearGradient :id="lightId" x1="103" y1="64" x2="191" y2="143" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF6D6"/><stop offset=".5" stop-color="#FFE2A6"/><stop offset="1" stop-color="#F3BF73"/></linearGradient>
      <clipPath :id="windowId"><rect x="102" y="63" width="85" height="82"/></clipPath>
      <clipPath :id="roofId"><path d="M124 16H212C228 28 244 42 256 52Q266 56 264 63H72Q70 56 80 52C92 42 108 28 124 16Z"/></clipPath>
      <linearGradient :id="roofGradId" x1="120" y1="14" x2="220" y2="64" gradientUnits="userSpaceOnUse"><stop stop-color="#6C7F93"/><stop offset=".45" stop-color="#53667A"/><stop offset="1" stop-color="#3A4B5E"/></linearGradient>
      <linearGradient :id="oakId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F3DAB0"/><stop offset=".5" stop-color="#DDB681"/><stop offset="1" stop-color="#BE935F"/></linearGradient>
      <linearGradient :id="norenId" x1="0" y1="64" x2="0" y2="96" gradientUnits="userSpaceOnUse"><stop stop-color="#587896"/><stop offset=".5" stop-color="#41607F"/><stop offset="1" stop-color="#2D4964"/></linearGradient>
      <linearGradient :id="lanternId" x1="0" y1="74" x2="0" y2="102" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF9E4"/><stop offset=".5" stop-color="#FADB99"/><stop offset="1" stop-color="#E7AC60"/></linearGradient>
      <radialGradient :id="lanternGlowId" cx=".5" cy=".5" r=".5"><stop stop-color="#FFE6A4" stop-opacity=".85"/><stop offset=".5" stop-color="#FFD584" stop-opacity=".3"/><stop offset="1" stop-color="#FFD584" stop-opacity="0"/></radialGradient>
      <linearGradient :id="skyId" x1="0" y1="0" x2="0" y2="178" gradientUnits="userSpaceOnUse"><stop stop-color="#B9D0DE"/><stop offset=".55" stop-color="#DCE9EE"/><stop offset="1" stop-color="#F2F6F2"/></linearGradient>
    </defs>

    <g v-if="!compact" class="cafe-outdoors">
      <rect width="340" height="178" :fill="`url(#${skyId})`"/>
      <circle cx="286" cy="31" r="22" fill="#FFFDF2" opacity=".4"/>
      <circle cx="286" cy="31" r="14" fill="#FBF7E8"/>
      <path d="M0 150Q60 128 121 150T244 147 340 144V178H0Z" fill="#E7F0EF"/>
      <path d="M0 158Q80 143 160 156T340 152V178H0Z" fill="#F7FAF7"/>
      <!-- 雪松 -->
      <g>
        <path d="M44 152V80" stroke="#5B4A3B" stroke-width="3" stroke-linecap="round"/>
        <g fill="#4F6F63" stroke="#2E4A41" stroke-width=".8">
          <path d="M44 70c-5.6 0-10.4 3.6-12 8.4-5 .6-8.6 4.2-8.6 8.4 0 5 4.8 8.6 11.4 8.6H52c6.6 0 11.4-3.6 11.4-8.6 0-4.2-3.6-7.8-8.6-8.4-1.6-4.8-6.4-8.4-10.8-8.4Z" transform="translate(2 26)"/>
          <path d="M44 70c-5.6 0-10.4 3.6-12 8.4-5 .6-8.6 4.2-8.6 8.4 0 5 4.8 8.6 11.4 8.6H52c6.6 0 11.4-3.6 11.4-8.6 0-4.2-3.6-7.8-8.6-8.4-1.6-4.8-6.4-8.4-10.8-8.4Z" transform="translate(1 6) scale(.94) translate(2 0)"/>
          <path d="M44 52c-4.8 0-8.8 3.2-10.4 7.2-3.8.6-6.6 3.4-6.6 6.8 0 4.2 4 7.2 9.6 7.2h16.8c5.6 0 9.6-3 9.6-7.2 0-3.4-2.8-6.2-6.6-6.8C54 55.2 50 52 44 52Z"/>
        </g>
        <g fill="none" stroke="#FFFEF9" stroke-width="2.4" stroke-linecap="round">
          <path d="M34 82c2-2.6 5.4-4 9.4-4 2.6 0 5 .8 6.8 2M26 102c2.4-3 6.2-4.6 10.8-4.6 3 0 5.8.8 7.8 2.2M32 64c2-2.4 5.2-3.6 8.8-3.6 2.4 0 4.6.6 6.4 1.8"/>
        </g>
      </g>
      <g transform="translate(262 4) scale(.86)">
        <path d="M40 152V88" stroke="#5B4A3B" stroke-width="3" stroke-linecap="round"/>
        <g fill="#4F6F63" stroke="#2E4A41" stroke-width=".8">
          <path d="M40 82c-5 0-9.4 3.2-10.8 7.6-4.6.6-7.8 3.8-7.8 7.6 0 4.6 4.4 7.8 10.4 7.8h16.4c6 0 10.4-3.2 10.4-7.8 0-3.8-3.2-7-7.8-7.6C49.4 85.2 45 82 40 82Z" transform="translate(0 34)"/>
          <path d="M40 62c-4.4 0-8 2.8-9.4 6.4-3.6.4-6 3-6 6 0 3.8 3.6 6.4 8.6 6.4h13.6c5 0 8.6-2.6 8.6-6.4 0-3-2.4-5.6-6-6C48 64.8 44.4 62 40 62Z"/>
        </g>
        <g fill="none" stroke="#FFFEF9" stroke-width="2.4" stroke-linecap="round">
          <path d="M31 108c2-2.8 5.4-4.2 9.4-4.2 2.8 0 5.2.8 7 2M32 74c1.8-2.2 4.6-3.4 7.8-3.4 2.2 0 4.2.6 5.8 1.6"/>
        </g>
      </g>
      <g class="cafe-snow" fill="#FFFFFF"><circle cx="23" cy="36" r="2"/><circle cx="88" cy="22" r="1.6"/><circle cx="152" cy="34" r="1.4"/><circle cx="318" cy="72" r="2"/><circle cx="250" cy="16" r="1.5"/><circle cx="13" cy="118" r="1.5"/><circle cx="304" cy="118" r="1.6"/><circle cx="196" cy="18" r="1.3"/></g>
    </g>

    <ellipse cx="168" cy="164" rx="106" ry="7.4" fill="#5C7278" opacity=".16"/>

    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- 漆喰墙身与杉木柱 -->
      <rect x="88" y="60" width="160" height="99" rx="2" fill="#FBF4E6" stroke="#C9B898" stroke-width="1.3"/>
      <rect x="88.7" y="60.7" width="158.6" height="32" fill="#F6ECDA" opacity=".75"/>
      <g fill="#B49C78" opacity=".16"><circle cx="112" cy="78" r=".8"/><circle cx="150" cy="84" r=".7"/><circle cx="236" cy="92" r=".8"/><circle cx="230" cy="76" r=".6"/><circle cx="196" cy="82" r=".7"/></g>
      <rect x="88" y="146" width="160" height="13" fill="#DBB584" stroke="#A47C4F" stroke-width=".9"/>
      <g stroke="#AE8452" stroke-width=".7" opacity=".65"><path d="M96 146v13M104 146v13M112 146v13M120 146v13M128 146v13M136 146v13M144 146v13M152 146v13M160 146v13M168 146v13M176 146v13M184 146v13M192 146v13M208 146v13M216 146v13M224 146v13M232 146v13M240 146v13"/></g>
      <rect x="86.6" y="60" width="5.4" height="99" fill="#DDB785" stroke="#9A7044" stroke-width=".7"/>
      <rect x="244" y="60" width="5.4" height="99" fill="#CFA776" stroke="#9A7044" stroke-width=".7"/>
      <path d="M88 61h2.6M246 61h2.2" stroke="#FFF2D8" stroke-width=".8" opacity=".8"/>

      <!-- 格子橱窗（保留猫店员） -->
      <rect x="96.6" y="57.6" width="95.8" height="92.8" rx="2.4" :fill="`url(#${oakId})`" stroke="#916840" stroke-width="1"/>
      <rect x="100.4" y="61.4" width="88.2" height="85.2" fill="#FFF1CB" stroke="#7E5833" stroke-width=".8"/>
      <g :clip-path="`url(#${windowId})`">
        <rect x="102" y="63" width="85" height="82" :fill="`url(#${lightId})`"/>
        <circle cx="145" cy="84" r="33" fill="#FFF6D4" opacity=".5"/>
        <path d="M187 66q-9 16-8 38l8 6Z" fill="#DEA759" opacity=".4"/>
        <CafeKeeperArtwork transform="translate(107 64.6) scale(.256)" />
        <path d="M113 64 104 90h7l9-26Z" fill="#FFFFFF" opacity=".32"/>
        <path d="M124 64 111 104h4l13-40Z" fill="#FFFFFF" opacity=".2"/>
      </g>
      <!-- 格子边框 -->
      <g fill="#DFBB88" stroke="#855D37" stroke-width=".45">
        <rect x="102" y="63" width="85" height="3.4"/>
        <rect x="102" y="63" width="3.4" height="82"/>
        <rect x="183.6" y="63" width="3.4" height="82"/>
        <rect x="102" y="141.6" width="85" height="3.4"/>
      </g>
      <rect x="102" y="63" width="85" height="82" fill="none" stroke="#7A552F" stroke-width="1.4"/>
      <path d="M98 148h93" stroke="#FFEFD0" stroke-width=".9" opacity=".7"/>

      <!-- 窗台花箱与山茶 -->
      <path d="M94 145h101v9.6c0 1.4-1.1 2.4-2.4 2.4H96.4c-1.4 0-2.4-1-2.4-2.4Z" :fill="`url(#${oakId})`" stroke="#8E663F" stroke-width=".9"/>
      <path d="M96 147.2h97" stroke="#FFF4DE" stroke-width=".8" opacity=".75"/>
      <g>
        <path d="M105 146c.4-4.4-.6-8.6-2.6-12M106 146c2-4 5.2-6.8 9.2-8.4M106.6 146c.2-3.4-.6-6.4-2-9.2" stroke="#6E5438" stroke-width="1.1" fill="none"/>
        <g fill="#6B8E72" stroke="#3F5E49" stroke-width=".4">
          <ellipse cx="99.4" cy="138.6" rx="4.2" ry="1.9" transform="rotate(36 99.4 138.6)"/>
          <ellipse cx="111.6" cy="140.2" rx="4.2" ry="1.9" transform="rotate(-32 111.6 140.2)"/>
          <ellipse cx="104.4" cy="141.6" rx="3.6" ry="1.7" transform="rotate(-58 104.4 141.6)"/>
        </g>
        <g transform="translate(116.4 135.4) scale(.78)">
          <g fill="#C9533F" stroke="#8B2B20" stroke-width=".4">
            <circle cx="0" cy="-2.6" r="2.6"/><circle cx="2.5" cy="-.8" r="2.6"/><circle cx="1.5" cy="2.2" r="2.6"/><circle cx="-1.5" cy="2.2" r="2.6"/><circle cx="-2.5" cy="-.8" r="2.6"/>
          </g>
          <circle r="1.5" fill="#F1C863" stroke="#A98035" stroke-width=".3"/>
        </g>
        <g transform="translate(101.6 131.4) scale(.6)">
          <g fill="#C9533F" stroke="#8B2B20" stroke-width=".4">
            <circle cx="0" cy="-2.6" r="2.6"/><circle cx="2.5" cy="-.8" r="2.6"/><circle cx="1.5" cy="2.2" r="2.6"/><circle cx="-1.5" cy="2.2" r="2.6"/><circle cx="-2.5" cy="-.8" r="2.6"/>
          </g>
          <circle r="1.5" fill="#F1C863" stroke="#A98035" stroke-width=".3"/>
        </g>
      </g>
      <path d="M96 145.8q10-3.6 20-1t18 0 18-1 19 1 19-1" stroke="#FFFEF9" stroke-width="2.8" fill="none"/>
      <path d="M98 148.4q9 2.2 18-.2t18 0 18-.2 18 .4 19-.2" stroke="#C7D9DD" stroke-width=".6" fill="none" opacity=".7"/>

      <!-- 木格推拉门 -->
      <rect x="200" y="64" width="44" height="95" :fill="`url(#${oakId})`" stroke="#8E663F" stroke-width="1.1"/>
      <rect x="204.4" y="68" width="35.2" height="30" :fill="`url(#${lightId})`" stroke="#7E5833" stroke-width="1"/>
      <g stroke="#9A7246" stroke-width="1.2"><path d="M213.4 68v30M222 68v30M230.6 68v30M204.4 76.6h35.2M204.4 85.2h35.2"/></g>
      <rect x="204.4" y="68" width="35.2" height="30" fill="none" stroke="#7E5833" stroke-width="1.2"/>
      <rect x="204.4" y="102" width="35.2" height="48.6" fill="#D8B17E" stroke="#7E5833" stroke-width="1"/>
      <g stroke="#AD8350" stroke-width=".9" opacity=".75"><path d="M213.4 102v48.6M222 102v48.6M230.6 102v48.6"/></g>
      <g stroke="#F0D0A0" stroke-width=".6" opacity=".55"><path d="M214.6 103v46.6M223.2 103v46.6M231.8 103v46.6"/></g>
      <circle cx="235.6" cy="127" r="2.6" fill="#F3DBAE" stroke="#855D37" stroke-width=".6"/>
      <circle cx="235" cy="126.4" r=".8" fill="#FFF6E2" opacity=".8"/>

      <!-- 藍染暖帘 -->
      <path d="M193 61.4h58" stroke="#A9804E" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="193" cy="61.4" r="2.5" fill="#D9B27C" stroke="#8E683E" stroke-width=".5"/>
      <circle cx="251" cy="61.4" r="2.5" fill="#D9B27C" stroke="#8E683E" stroke-width=".5"/>
      <g :fill="`url(#${norenId})`" stroke="#243B53" stroke-width=".8">
        <path d="M197 64h15.6v27.6q-3.9 2.6-7.8.6-3.9 1.8-7.8-.6Z"/>
        <path d="M214 64h15.6v29.4q-3.9 2.6-7.8.6-3.9 1.8-7.8-.6Z"/>
        <path d="M231 64h15.6v27.6q-3.9 2.6-7.8.6-3.9 1.8-7.8-.6Z"/>
      </g>
      <g stroke="#7E9BB6" stroke-width=".8" opacity=".4" stroke-linecap="round"><path d="M203 67.4v23M210 67.4v24M220 67.4v25M227 67.4v25M237 67.4v23M244 67.4v23"/></g>
      <g stroke="#1E3247" stroke-width=".9" opacity=".35" stroke-linecap="round"><path d="M206.4 67.4v23M223.4 67.4v24.6M240.6 67.4v23"/></g>
      <g stroke="#EFE8D8" stroke-width=".6" opacity=".45" stroke-dasharray="1.4 2"><path d="M199 88.4h11.4M216 91h12M233 88.4h11.4"/></g>
      <g fill="#F5EFE1" opacity=".95" transform="translate(213.4 69) scale(.82)">
        <ellipse cx="8" cy="12.8" rx="6.4" ry="4.8"/>
        <circle cx="1.8" cy="6.4" r="2.2"/><circle cx="5.2" cy="3.2" r="2.3"/><circle cx="8.8" cy="3.2" r="2.3"/><circle cx="12.2" cy="6.4" r="2.2"/>
      </g>

      <!-- 和纸灯笼 -->
      <circle cx="258" cy="88" r="21" :fill="`url(#${lanternGlowId})`"/>
      <path d="M258 60v12" stroke="#6B5035" stroke-width="1.1"/>
      <rect x="254" y="71.4" width="8" height="3" rx="1.2" fill="#C69A64" stroke="#8A6238" stroke-width=".5"/>
      <g class="cafe-lantern">
        <path d="M252.4 74.4h11.2c2.4 3.6 3.6 7.4 3.6 11.2s-1.2 7.6-3.6 11.2h-11.2c-2.4-3.6-3.6-7.4-3.6-11.2s1.2-7.6 3.6-11.2Z" :fill="`url(#${lanternId})`" stroke="#B7834A" stroke-width=".8"/>
        <g stroke="#C99B5E" stroke-width=".6" opacity=".75" fill="none"><path d="M250.2 80.8q8 1.6 16 0M249.2 86.2q8.8 1.6 17.6 0M249.6 91.6q8.4 1.6 16.8 0"/></g>
        <path d="M254.4 77.4v14" stroke="#FFFBE8" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>
      </g>
      <rect x="253.4" y="96.6" width="9.2" height="3.2" rx="1.2" fill="#C69A64" stroke="#8A6238" stroke-width=".5"/>
      <path d="M258 99.8v6.4" stroke="#C65A45" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="258" cy="107.6" r="1.5" fill="#E8BE62" stroke="#9A7234" stroke-width=".4"/>

      <!-- 瓦屋顶 -->
      <path d="M124 16H212C228 28 244 42 256 52Q266 56 264 63H72Q70 56 80 52C92 42 108 28 124 16Z" :fill="`url(#${roofGradId})`" stroke="#33424F" stroke-width="1.2"/>
      <g :clip-path="`url(#${roofId})`">
        <g stroke="#2A3948" stroke-width="1.2" opacity=".55"><path d="M134 16 93.8 63M144 16 115.6 63M154 16 137.5 63M164 16 159.3 63M174 16 181 63M184 16 202.8 63M194 16 224.6 63M204 16 246.5 63"/></g>
        <g stroke="#2A3948" stroke-width="1" opacity=".4"><path d="M86 42Q170 35 254 42M78 53Q170 46 263 53"/></g>
        <g stroke="#8FA2B4" stroke-width=".8" opacity=".35"><path d="M140 16 100.8 58M165 16 161 58M190 16 221 58"/></g>
        <path d="M60 20h220v34H60Z" fill="#2C3C4C" opacity=".25"/>
      </g>
      <!-- 屋顶积雪 -->
      <path d="M124 8H212Q215 8 217 10.6C230 22 244 36 256 44Q264 48 260 52.6C256 56 250 54 248 50.4C244 56 236 56 232 51.4C228 57 220 57 216 52.4C212 58 204 58 200 53.4C196 58 188 58 184 53.4C180 58 172 58 168 53.4C164 58 156 58 152 53.4C148 58 140 58 136 53.4C132 56.6 124 56.4 121 51.4C117 55.4 109 54.4 106 49.4C99 48.4 93 45 90 40C96 31 108 20 118 11Q120 8 124 8Z" fill="#FFFEFB" stroke="#C5D7DB" stroke-width="1.2"/>
      <path d="M121 51.4C124 56.4 132 56.6 136 53.4C140 58 148 58 152 53.4C156 58 164 58 168 53.4C172 58 180 58 184 53.4C188 58 196 58 200 53.4C204 58 212 58 216 52.4C220 57 228 57 232 51.4C236 56 244 56 248 50.4C250 54 256 56 260 52.6" stroke="#A9C1CE" stroke-width="1.6" fill="none" opacity=".6" transform="translate(0 1.6)"/>
      <path d="M106 49.4C109 54.4 117 55.4 121 51.4" stroke="#A9C1CE" stroke-width="1.6" fill="none" opacity=".6" transform="translate(0 1.6)"/>
      <path d="M128 16c10-5.6 20-5.6 28-1M168 12c12-3 24-1.6 34 3" stroke="#FFFFFF" stroke-width="1.4" opacity=".8" fill="none"/>
      <!-- 屋脊 -->
      <rect x="118" y="11.4" width="100" height="6.8" rx="3.2" fill="#4E6176" stroke="#2B3948" stroke-width=".9"/>
      <circle cx="118" cy="14.8" r="4.2" fill="#586C82" stroke="#2B3948" stroke-width=".8"/>
      <circle cx="218" cy="14.8" r="4.2" fill="#586C82" stroke="#2B3948" stroke-width=".8"/>
      <path d="M122 10.4c10-3.4 22-4.6 36-3.2M172 7.8c14-.6 26 .6 36 3.4" stroke="#FFFEFB" stroke-width="2.6" opacity=".95"/>
      <!-- 檐板 -->
      <rect x="68" y="62.2" width="204" height="7.4" rx="2.8" fill="#3F5064" stroke="#283746" stroke-width=".9"/>
      <path d="M73 64.6h194" stroke="#8FA3B8" stroke-width=".9" opacity=".45"/>
      <rect x="88" y="69.6" width="160" height="4.6" fill="#5C4630" opacity=".16"/>
      <g fill="#FFFEFB" stroke="#C5D7DB" stroke-width=".5"><ellipse cx="84" cy="61.6" rx="9" ry="2.6"/><ellipse cx="140" cy="60.8" rx="10" ry="2.4"/><ellipse cx="198" cy="61.4" rx="11" ry="2.6"/><ellipse cx="252" cy="62.2" rx="9" ry="2.4"/></g>

      <!-- 门前盆栽山茶 -->
      <g>
        <ellipse cx="257" cy="160.4" rx="10" ry="2.4" fill="#F8FBFA"/>
        <path d="M257 152c-.4-4-2-7-4.6-9.6M257.4 152c1.2-4 3.6-7 6.8-8.8" stroke="#6E5438" stroke-width="1.1" fill="none"/>
        <g fill="#6B8E72" stroke="#3F5E49" stroke-width=".4">
          <ellipse cx="251.6" cy="144.6" rx="4" ry="1.8" transform="rotate(34 251.6 144.6)"/>
          <ellipse cx="262.4" cy="145.4" rx="4" ry="1.8" transform="rotate(-32 262.4 145.4)"/>
          <ellipse cx="256.8" cy="139.8" rx="3.6" ry="1.6" transform="rotate(-58 256.8 139.8)"/>
        </g>
        <g transform="translate(251.8 138.4) scale(.8)">
          <g fill="#C9533F" stroke="#8B2B20" stroke-width=".4">
            <circle cx="0" cy="-2.6" r="2.6"/><circle cx="2.5" cy="-.8" r="2.6"/><circle cx="1.5" cy="2.2" r="2.6"/><circle cx="-1.5" cy="2.2" r="2.6"/><circle cx="-2.5" cy="-.8" r="2.6"/>
          </g>
          <circle r="1.5" fill="#F1C863" stroke="#A98035" stroke-width=".3"/>
        </g>
        <g transform="translate(264 140.4) scale(.62)">
          <g fill="#C9533F" stroke="#8B2B20" stroke-width=".4">
            <circle cx="0" cy="-2.6" r="2.6"/><circle cx="2.5" cy="-.8" r="2.6"/><circle cx="1.5" cy="2.2" r="2.6"/><circle cx="-1.5" cy="2.2" r="2.6"/><circle cx="-2.5" cy="-.8" r="2.6"/>
          </g>
          <circle r="1.5" fill="#F1C863" stroke="#A98035" stroke-width=".3"/>
        </g>
        <path d="M248.6 153h17l-2 7.4c-.3 1-1.2 1.6-2.2 1.6h-8.6c-1 0-1.9-.6-2.2-1.6Z" fill="#5F7C93" stroke="#334C62" stroke-width=".7"/>
        <rect x="247" y="150.6" width="20.2" height="3.4" rx="1.4" fill="#7D9AB0" stroke="#334C62" stroke-width=".6"/>
        <path d="M247.6 150.4q5-2.2 10-.6t9.6-.2" stroke="#FFFEF9" stroke-width="2" fill="none"/>
      </g>

      <!-- 雪地、雪堆与猫爪印 -->
      <path d="M64 158Q88 154 118 156.6T182 156.4T246 156.8T276 160V174H64Z" fill="#F8FBFA" stroke="#C9D9DD" stroke-width=".8"/>
      <path d="M70 164.6Q130 158.6 190 162.2T272 165V175H70Z" fill="#FFFFFF" opacity=".9"/>
      <path d="M88 159.8q10-3.4 20-1t18-.2M196 159.2q12-3.2 24-.4t20-.4" stroke="#E2EEF0" stroke-width="1.4" fill="none"/>
      <g fill="#90A6AF" opacity=".75">
        <g transform="translate(236 165.6) scale(.42)"><ellipse cx="8" cy="13" rx="6" ry="4.6"/><circle cx="2" cy="6.8" r="2.1"/><circle cx="5.2" cy="3.6" r="2.2"/><circle cx="8.8" cy="3.6" r="2.2"/><circle cx="12" cy="6.8" r="2.1"/></g>
        <g transform="translate(224 168.2) scale(.38)"><ellipse cx="8" cy="13" rx="6" ry="4.6"/><circle cx="2" cy="6.8" r="2.1"/><circle cx="5.2" cy="3.6" r="2.2"/><circle cx="8.8" cy="3.6" r="2.2"/><circle cx="12" cy="6.8" r="2.1"/></g>
        <g transform="translate(214 165.6) scale(.34)"><ellipse cx="8" cy="13" rx="6" ry="4.6"/><circle cx="2" cy="6.8" r="2.1"/><circle cx="5.2" cy="3.6" r="2.2"/><circle cx="8.8" cy="3.6" r="2.2"/><circle cx="12" cy="6.8" r="2.1"/></g>
      </g>
      <!-- 门口小雪堆 -->
      <path d="M198 155.6q7-4.6 14-1.8t12 1" stroke="#FFFEF9" stroke-width="2.8" fill="none"/>
      <g fill="#FFFFFF"><circle cx="90" cy="40" r="1.1"/><circle cx="176" cy="30" r="1"/><circle cx="244" cy="34" r="1.1"/><circle cx="104" cy="96" r=".9"/><circle cx="264" cy="52" r="1"/><circle cx="130" cy="112" r=".8"/><circle cx="212" cy="116" r=".9"/><circle cx="80" cy="128" r="1"/></g>
    </g>
  </svg>
</template>
<script setup lang="ts">
import { useId } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
defineProps<{ compact?: boolean }>()
const lightId = `cafe-light-${useId()}`
const windowId = `cafe-window-${useId()}`
const roofId = `cafe-roof-${useId()}`
const roofGradId = `cafe-roofgrad-${useId()}`
const oakId = `cafe-oak-${useId()}`
const norenId = `cafe-noren-${useId()}`
const lanternId = `cafe-lantern-${useId()}`
const lanternGlowId = `cafe-lantern-glow-${useId()}`
const skyId = `cafe-sky-${useId()}`
</script>
<style scoped>
.winter-cafe-art{display:block;width:100%;height:auto;overflow:visible}.cafe-steam{animation:cafeWarmth 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.cafe-snow{animation:snowDrift 7s ease-in-out infinite}.cafe-lantern{animation:cafeWarmth 5s ease-in-out infinite}@keyframes cafeWarmth{0%,100%{opacity:.3;translate:0 1px}50%{opacity:1;translate:0 -2px}}@keyframes snowDrift{50%{translate:1px 3px;opacity:.6}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
