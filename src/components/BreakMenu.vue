<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" popovertarget="break-sheet" popovertargetaction="toggle">
      <WinterCafeArtwork compact />
    </button>

    <section id="break-sheet" ref="sheet" popover="auto" role="dialog" class="break-sheet" aria-labelledby="break-title" @toggle="onToggle">
      <header class="cafe-fascia">
        <span class="fascia-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="9" rx="2.2" ry="2.6"/><ellipse cx="12" cy="7.4" rx="2.2" ry="2.7"/><ellipse cx="17" cy="9" rx="2.2" ry="2.6"/><path d="M12 11.6c3 0 5.4 2.4 5.4 4.6 0 2-2.4 3.4-5.4 3.4s-5.4-1.4-5.4-3.4c0-2.2 2.4-4.6 5.4-4.6Z"/></svg></span>
        <div class="fascia-text"><span>A LITTLE CAT CAFÉ</span><h2 id="break-title">猫咖</h2></div>
        <span class="fascia-hours">ALL DAY<br>SLOW HOURS</span>
      </header>
      <button class="sheet-close" type="button" aria-label="关闭猫咖" autofocus @click="closeMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>

      <div class="cafe-scene">
        <svg class="scene-art" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <defs>
            <linearGradient :id="wallId" x1="0" y1="12" x2="0" y2="276" gradientUnits="userSpaceOnUse"><stop stop-color="#FCF7EC"/><stop offset=".55" stop-color="#F8F0E0"/><stop offset="1" stop-color="#EFE3CE"/></linearGradient>
            <radialGradient :id="wallLightId" cx=".66" cy=".36" r=".62"><stop stop-color="#FFFDF5" stop-opacity=".95"/><stop offset=".55" stop-color="#FFF7E7" stop-opacity=".32"/><stop offset="1" stop-color="#FFF7E7" stop-opacity="0"/></radialGradient>
            <pattern :id="plasterId" width="44" height="44" patternUnits="userSpaceOnUse">
              <g fill="#B49A74" opacity=".09"><circle cx="6" cy="8" r=".9"/><circle cx="27" cy="18" r=".7"/><circle cx="38" cy="6" r=".8"/><circle cx="16" cy="32" r=".75"/><circle cx="34" cy="36" r=".9"/></g>
              <g fill="#FFFDF6" opacity=".5"><circle cx="12" cy="16" r="1.1"/><circle cx="30" cy="27" r="1"/><circle cx="40" cy="20" r=".8"/></g>
              <path d="M0 24q22-2 44 1M0 39q22 2 44-1" stroke="#C9B591" stroke-width=".5" opacity=".12"/>
            </pattern>
            <linearGradient :id="ceilId" x1="0" y1="0" x2="0" y2="13" gradientUnits="userSpaceOnUse"><stop stop-color="#F8E8CA"/><stop offset=".6" stop-color="#E9CDA0"/><stop offset="1" stop-color="#CFA976"/></linearGradient>
            <linearGradient :id="oakHId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F5DFBB"/><stop offset=".5" stop-color="#E0BD8B"/><stop offset="1" stop-color="#BF9663"/></linearGradient>
            <linearGradient :id="oakVId" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#F0D6AE"/><stop offset=".45" stop-color="#D8B280"/><stop offset="1" stop-color="#B18757"/></linearGradient>
            <linearGradient :id="panelWashiId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFFDF4"/><stop offset=".6" stop-color="#F8EED9"/><stop offset="1" stop-color="#ECDCBE"/></linearGradient>
            <linearGradient :id="frameId" x1="165" y1="36" x2="303" y2="206" gradientUnits="userSpaceOnUse"><stop stop-color="#F8E6C3"/><stop offset=".4" stop-color="#E7C592"/><stop offset=".78" stop-color="#CBA06C"/><stop offset="1" stop-color="#AE8353"/></linearGradient>
            <linearGradient :id="ringLightId" x1="160" y1="40" x2="300" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF8E8" stop-opacity=".9"/><stop offset=".45" stop-color="#FFF8E8" stop-opacity="0"/><stop offset=".75" stop-color="#6F4F2F" stop-opacity="0"/><stop offset="1" stop-color="#5E4227" stop-opacity=".45"/></linearGradient>
            <clipPath :id="winClipId"><circle cx="232" cy="120" r="79"/></clipPath>
            <linearGradient :id="skyId" x1="232" y1="41" x2="232" y2="199" gradientUnits="userSpaceOnUse"><stop stop-color="#1F3655"/><stop offset=".34" stop-color="#335676"/><stop offset=".62" stop-color="#6989A6"/><stop offset=".84" stop-color="#AFC7D4"/><stop offset="1" stop-color="#DFEBEE"/></linearGradient>
            <linearGradient :id="snowGradId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F4FAFB"/><stop offset=".55" stop-color="#DCE9EE"/><stop offset="1" stop-color="#C4D8E0"/></linearGradient>
            <radialGradient :id="winVignetteId" cx=".5" cy=".5" r=".5"><stop offset=".62" stop-color="#0E1D30" stop-opacity="0"/><stop offset=".88" stop-color="#0E1D30" stop-opacity=".2"/><stop offset="1" stop-color="#0B1727" stop-opacity=".45"/></radialGradient>
            <linearGradient :id="lanternFireId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF6D2"/><stop offset=".55" stop-color="#FFD27A"/><stop offset="1" stop-color="#F0A34C"/></linearGradient>
            <radialGradient :id="glowId" cx=".5" cy=".5" r=".5"><stop stop-color="#FFD98A" stop-opacity=".8"/><stop offset=".5" stop-color="#FFD584" stop-opacity=".24"/><stop offset="1" stop-color="#FFD584" stop-opacity="0"/></radialGradient>
            <linearGradient :id="cushionId" x1="190" y1="202" x2="280" y2="222" gradientUnits="userSpaceOnUse"><stop stop-color="#5F7E9B"/><stop offset=".5" stop-color="#456380"/><stop offset="1" stop-color="#2D4863"/></linearGradient>
            <linearGradient :id="mossId" x1="326" y1="54" x2="350" y2="78" gradientUnits="userSpaceOnUse"><stop stop-color="#B7CD8E"/><stop offset=".45" stop-color="#85A369"/><stop offset="1" stop-color="#496540"/></linearGradient>
            <radialGradient :id="panelGlowId" cx=".5" cy=".42" r=".62"><stop stop-color="#FFF3CF" stop-opacity=".9"/><stop offset=".6" stop-color="#FFE9B8" stop-opacity=".35"/><stop offset="1" stop-color="#FFE9B8" stop-opacity="0"/></radialGradient>
            <linearGradient :id="alcoveId" x1="0" y1="123" x2="0" y2="198" gradientUnits="userSpaceOnUse"><stop stop-color="#E7D6B8"/><stop offset=".5" stop-color="#EFE1C8"/><stop offset="1" stop-color="#F7ECD8"/></linearGradient>
            <radialGradient :id="alcoveGlowId" cx="34" cy="166" r="88" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF7E4" stop-opacity=".95"/><stop offset=".55" stop-color="#FFF2DA" stop-opacity=".32"/><stop offset="1" stop-color="#FFF2DA" stop-opacity="0"/></radialGradient>
            <linearGradient :id="alcoveShadeId" x1="0" y1="123" x2="0" y2="145" gradientUnits="userSpaceOnUse"><stop stop-color="#5B3E22" stop-opacity=".2"/><stop offset="1" stop-color="#5B3E22" stop-opacity="0"/></linearGradient>
            <linearGradient :id="shelfTopId" x1="0" y1="196" x2="0" y2="210" gradientUnits="userSpaceOnUse"><stop stop-color="#E5C08C"/><stop offset=".55" stop-color="#D9AE77"/><stop offset="1" stop-color="#C99A61"/></linearGradient>
            <linearGradient :id="shelfEdgeId" x1="0" y1="209" x2="0" y2="219" gradientUnits="userSpaceOnUse"><stop stop-color="#F6E2BF"/><stop offset=".3" stop-color="#E7C593"/><stop offset=".78" stop-color="#CFA06A"/><stop offset="1" stop-color="#B78651"/></linearGradient>
            <linearGradient :id="cabinetId" x1="0" y1="219" x2="0" y2="276" gradientUnits="userSpaceOnUse"><stop stop-color="#B07B49"/><stop offset=".35" stop-color="#9A693D"/><stop offset=".75" stop-color="#835733"/><stop offset="1" stop-color="#6C4528"/></linearGradient>
            <linearGradient :id="cabinetShadeId" x1="0" y1="219" x2="0" y2="276" gradientUnits="userSpaceOnUse"><stop stop-color="#3A2412" stop-opacity=".36"/><stop offset=".22" stop-color="#3A2412" stop-opacity=".08"/><stop offset=".72" stop-color="#3A2412" stop-opacity="0"/><stop offset="1" stop-color="#3A2412" stop-opacity=".2"/></linearGradient>
            <linearGradient :id="cupGradId"><stop stop-color="#F5DFAF"/><stop offset=".3" stop-color="#FFF9EA"/><stop offset="1" stop-color="#D2AB7C"/></linearGradient>
            <linearGradient :id="menuWoodId" x1="8" y1="20" x2="124" y2="114" gradientUnits="userSpaceOnUse"><stop stop-color="#F4DFBB"/><stop offset=".45" stop-color="#E0BC8A"/><stop offset="1" stop-color="#BE925E"/></linearGradient>
            <linearGradient :id="menuPaperId" x1="20" y1="26" x2="108" y2="110" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFEF7"/><stop offset=".55" stop-color="#FBF4E4"/><stop offset="1" stop-color="#EEDFC3"/></linearGradient>
            <radialGradient :id="lampId" cx=".42" cy=".38" r=".68"><stop stop-color="#FFFBEA"/><stop offset=".5" stop-color="#FFE8B4"/><stop offset="1" stop-color="#EFC078"/></radialGradient>
            <linearGradient :id="counterTopId" x1="0" y1="268" x2="0" y2="290" gradientUnits="userSpaceOnUse"><stop stop-color="#E9CB9D"/><stop offset=".55" stop-color="#DDB681"/><stop offset="1" stop-color="#CFA46E"/></linearGradient>
            <linearGradient :id="counterEdgeId" x1="0" y1="288" x2="0" y2="297" gradientUnits="userSpaceOnUse"><stop stop-color="#F9E8C8"/><stop offset=".55" stop-color="#EAC99A"/><stop offset="1" stop-color="#C99F6C"/></linearGradient>
            <linearGradient :id="counterFrontId" x1="0" y1="296" x2="0" y2="360" gradientUnits="userSpaceOnUse"><stop stop-color="#D2AA76"/><stop offset=".55" stop-color="#BD9260"/><stop offset="1" stop-color="#A1794B"/></linearGradient>
            <linearGradient :id="slatBaseId" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#DDB884"/><stop offset=".5" stop-color="#CDA571"/><stop offset="1" stop-color="#B58C5B"/></linearGradient>
            <pattern :id="slatId" width="14" height="20" patternUnits="userSpaceOnUse">
              <rect width="14" height="20" :fill="`url(#${slatBaseId})`"/>
              <rect x="0" width="1.8" height="20" fill="#7E5C3A" opacity=".52"/>
              <rect x="2.6" width="1.3" height="20" fill="#FFF0D4" opacity=".38"/>
            </pattern>
            <linearGradient :id="bottomShadeId" x1="0" y1="320" x2="0" y2="360" gradientUnits="userSpaceOnUse"><stop stop-color="#5A3E22" stop-opacity="0"/><stop offset="1" stop-color="#5A3E22" stop-opacity=".28"/></linearGradient>
            <filter :id="softBlurId" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2"/></filter>
            <filter :id="tinyBlurId" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.5"/></filter>
          </defs>

          <!-- 漆喰白墙与暖光 -->
          <rect y="12" width="360" height="264" :fill="`url(#${wallId})`"/>
          <rect y="12" width="360" height="264" :fill="`url(#${wallLightId})`"/>
          <rect y="12" width="360" height="264" :fill="`url(#${plasterId})`"/>

          <!-- 杉木天花板 -->
          <rect width="360" height="13" :fill="`url(#${ceilId})`"/>
          <g stroke="#B08656" stroke-width=".5" opacity=".5"><path d="M0 4.4h360M0 8.6h360"/></g>
          <g stroke="#C79B66" stroke-width=".7" opacity=".5"><path d="M32 0v13M86 0v13M146 0v13M206 0v13M266 0v13M322 0v13"/></g>
          <rect y="12.4" width="360" height="5" fill="#7A5A38" opacity=".12"/>

          <!-- 右侧组子格子屏风 -->
          <rect x="313" y="20" width="11" height="244" fill="#6B4E2E" opacity=".16" :filter="`url(#${softBlurId})`"/>
          <rect x="323.6" y="12" width="36.4" height="254" :fill="`url(#${panelWashiId})`"/>
          <rect x="329" y="17" width="29" height="249" :fill="`url(#${panelGlowId})`"/>
          <path d="M331.6 17h9.6l-8.6 108h-2Z" fill="#FFFFFF" opacity=".16"/>
          <g fill="none">
            <path d="M338.2 17v249M346.9 17v249" stroke="#D2AA76" stroke-width="2.2"/>
            <path d="M339.4 17v249M348.1 17v249" stroke="#8A6339" stroke-width=".55" opacity=".45"/>
            <path d="M337.2 17v249M345.9 17v249" stroke="#FFF0D0" stroke-width=".55" opacity=".7"/>
            <path d="M329.5 30h29M329.5 43.6h29M329.5 57.2h29M329.5 70.8h29M329.5 84.4h29M329.5 98h29M329.5 111.6h29M329.5 125.2h29M329.5 138.8h29M329.5 152.4h29M329.5 166h29M329.5 179.6h29M329.5 193.2h29M329.5 206.8h29M329.5 220.4h29M329.5 234h29M329.5 247.6h29M329.5 261.2h29" stroke="#D2AA76" stroke-width="1.5"/>
            <path d="M329.5 30.9h29M329.5 44.5h29M329.5 58.1h29M329.5 71.7h29M329.5 85.3h29M329.5 98.9h29M329.5 112.5h29M329.5 126.1h29M329.5 139.7h29M329.5 153.3h29M329.5 166.9h29M329.5 180.5h29M329.5 194.1h29M329.5 207.7h29M329.5 221.3h29M329.5 234.9h29M329.5 248.5h29M329.5 262.1h29" stroke="#8A6339" stroke-width=".5" opacity=".4"/>
            <path d="M329.5 29.4h29M329.5 43h29M329.5 56.6h29M329.5 70.2h29M329.5 83.8h29M329.5 97.4h29M329.5 111h29M329.5 124.6h29M329.5 138.2h29M329.5 151.8h29M329.5 165.4h29M329.5 179h29M329.5 192.6h29M329.5 206.2h29M329.5 219.8h29M329.5 233.4h29M329.5 247h29M329.5 260.6h29" stroke="#FFECCB" stroke-width=".45" opacity=".6"/>
          </g>
          <!-- 屏风木框 -->
          <rect x="322.2" y="8.6" width="37.8" height="7.4" rx="1.2" :fill="`url(#${oakHId})`" stroke="#8A6339" stroke-width=".8"/>
          <path d="M324.6 10.4h33" stroke="#FFF2D8" stroke-width=".7" opacity=".75" stroke-linecap="round"/>
          <rect x="322.2" y="15" width="6.4" height="252" :fill="`url(#${oakVId})`" stroke="#865F38" stroke-width=".8"/>
          <path d="M324.4 17v248" stroke="#FFEBC9" stroke-width=".65" opacity=".65" stroke-linecap="round"/>
          <rect x="357.2" y="8.6" width="6.4" height="258.4" :fill="`url(#${oakVId})`" stroke="#865F38" stroke-width=".8"/>
          <path d="M328.6 16v250" stroke="#8A6339" stroke-width=".7" opacity=".55"/>

          <!-- 垂吊苔玉 -->
          <g class="scene-kokedama">
            <path d="M338 10v28.6" stroke="#A4845C" stroke-width="1.15"/>
            <circle cx="338" cy="41" r="2.7" fill="none" stroke="#A4845C" stroke-width="1.15"/>
            <path d="M338 43.6 329.8 55.8M338 43.6l8.2 12.2M338 43.6v10" stroke="#B39264" stroke-width=".95" stroke-linecap="round"/>
            <circle cx="329.8" cy="55.8" r="1.2" fill="#C9A26E" stroke="#7C5C38" stroke-width=".4"/>
            <circle cx="346.2" cy="55.8" r="1.2" fill="#C9A26E" stroke="#7C5C38" stroke-width=".4"/>
            <circle cx="338" cy="53.6" r="1.2" fill="#C9A26E" stroke="#7C5C38" stroke-width=".4"/>
            <ellipse cx="344" cy="80.8" rx="9" ry="2.8" fill="#5A472A" opacity=".2" :filter="`url(#${tinyBlurId})`"/>
            <!-- 垂枝与蕨叶 -->
            <path d="M345.4 77c3.6 2.4 4.8 6.4 3.2 10.2M331.8 77.8c-2.6 1.6-3.8 4.2-3.4 7.2" stroke="#6D8C57" stroke-width="1.25" stroke-linecap="round" fill="none"/>
            <g fill="#93AE75" stroke="#45603C" stroke-width=".35">
              <ellipse cx="349.8" cy="87.6" rx="2.3" ry="1.15" transform="rotate(46 349.8 87.6)"/>
              <ellipse cx="346.6" cy="82.6" rx="2" ry="1" transform="rotate(28 346.6 82.6)"/>
              <ellipse cx="327.2" cy="86.6" rx="2.2" ry="1.1" transform="rotate(58 327.2 86.6)"/>
              <ellipse cx="332" cy="82.4" rx="1.9" ry="1" transform="rotate(24 332 82.4)"/>
            </g>
            <!-- 苔球 -->
            <circle cx="338" cy="66" r="12.6" :fill="`url(#${mossId})`" stroke="#354E30" stroke-width=".85"/>
            <path d="M349.5 62.2c1.8 6.6-2.4 13.6-9.2 15.2-3 .8-6.2.2-8.6-1.3 5.8.9 11.6-2.6 14.4-8.3Z" fill="#3C5736" opacity=".38"/>
            <g fill="#93AE75" stroke="#45603C" stroke-width=".35">
              <ellipse cx="328.4" cy="62.8" rx="3.1" ry="1.7" transform="rotate(-38 328.4 62.8)"/>
              <ellipse cx="331.2" cy="56.4" rx="2.9" ry="1.6" transform="rotate(-62 331.2 56.4)"/>
              <ellipse cx="337.4" cy="53.4" rx="2.8" ry="1.6" transform="rotate(-8 337.4 53.4)"/>
              <ellipse cx="343.6" cy="55" rx="2.9" ry="1.6" transform="rotate(44 343.6 55)"/>
              <ellipse cx="348.2" cy="61" rx="3" ry="1.7" transform="rotate(68 348.2 61)"/>
              <ellipse cx="344.8" cy="76.2" rx="3" ry="1.7" transform="rotate(24 344.8 76.2)"/>
              <ellipse cx="336.6" cy="78.4" rx="3" ry="1.7" transform="rotate(6 336.6 78.4)"/>
              <ellipse cx="328.2" cy="70.6" rx="2.8" ry="1.5" transform="rotate(16 328.2 70.6)"/>
            </g>
            <g fill="#B9CF95" opacity=".8">
              <ellipse cx="329.4" cy="61.6" rx="1.4" ry=".7" transform="rotate(-38 329.4 61.6)"/>
              <ellipse cx="338" cy="52.6" rx="1.3" ry=".65" transform="rotate(-8 338 52.6)"/>
              <ellipse cx="344.4" cy="54.4" rx="1.3" ry=".65" transform="rotate(44 344.4 54.4)"/>
              <ellipse cx="345.4" cy="75.4" rx="1.3" ry=".65" transform="rotate(24 345.4 75.4)"/>
            </g>
            <path d="M332.4 72.4c2.6-.6 5.4-3.4 6.6-7.2M335.4 77c1.8-.4 4-2 5.6-4.6M334.6 68.8c3.2-1 5.4-3 6.4-5.6M340.8 77.8c2.2-.8 4-2.4 5.2-4.8" stroke="#3D5837" stroke-width=".55" opacity=".4" fill="none" stroke-linecap="round"/>
            <g fill="#FCF8E6" stroke="#B7A37C" stroke-width=".3">
              <circle cx="333.2" cy="71.8" r="1.2"/><circle cx="343.4" cy="68.2" r="1"/><circle cx="331.6" cy="66.2" r=".9"/><circle cx="340.2" cy="74.2" r=".85"/>
            </g>
            <path d="M329.2 59.4c1.8-4 5.4-6.8 9.6-7.4" stroke="#E4EECF" stroke-width="1.4" opacity=".7" stroke-linecap="round" fill="none"/>
          </g>

          <!-- 圆形月窗（窗外雪庭） -->
          <circle cx="234" cy="124" r="87" fill="#5C472C" opacity=".2" :filter="`url(#${softBlurId})`"/>
          <circle cx="232" cy="120" r="88" :fill="`url(#${frameId})`" stroke="#8E6740" stroke-width=".9"/>
          <circle cx="232" cy="120" r="88" fill="none" :stroke="`url(#${ringLightId})`" stroke-width="2"/>
          <g :clip-path="`url(#${winClipId})`">
            <rect x="145" y="30" width="176" height="186" :fill="`url(#${skyId})`"/>
            <!-- 月 -->
            <circle cx="193" cy="70" r="27" fill="#F4E8C4" opacity=".1"/>
            <circle cx="193" cy="70" r="11" fill="#F9F0D6"/>
            <circle cx="189" cy="67" r="2.2" fill="#EBDEBA" opacity=".65"/>
            <circle cx="196" cy="73.6" r="1.5" fill="#EBDEBA" opacity=".55"/>
            <g fill="#FFF9EA" opacity=".8"><circle cx="214" cy="52" r=".9"/><circle cx="246" cy="50" r="1"/><circle cx="224" cy="86" r=".8"/><circle cx="170" cy="96" r=".85"/><circle cx="258" cy="44" r=".7"/></g>
            <!-- 远山 -->
            <path d="M145 176q28-20 56-13t48-9q24 13 46 4v48h-150Z" fill="#4A6884" opacity=".62"/>
            <path d="M145 190q34-16 68-8t52-6q20 8 31 6v28h-151Z" fill="#6E8FA9" opacity=".72"/>
            <!-- 雪坡 -->
            <path d="M145 184C168 156 198 154 226 136c24-16 42-26 62-24 12 1 24 8 34 16v74H145Z" :fill="`url(#${snowGradId})`"/>
            <path d="M145 200q46-12 98-5t79-7v14h-177Z" fill="#F7FCFB" opacity=".85"/>
            <!-- 雪松枝 -->
            <g>
              <path d="M146 160c10-5 18-12 24-22 5-8 10-18 16-28M160 146c8 1 15-2 20-7M164 122c7 0 13-3 18-8" stroke="#1E3535" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <g fill="#2F504B" stroke="#1B3130" stroke-width=".5">
                <path d="M172 96c-4.6-1.4-7.8-4-7.8-7 0-2.2 2-3.8 5-4.2.8-3 4.2-5 8-5 4.2 0 7.6 2.2 8.4 5.2 2.8.2 4.6 1.8 4.6 3.8 0 2.6-3.2 4.6-7.6 4.8-3.2 1-7.2 1.8-10.6 2.4Z"/>
                <path d="M160 122c-4.6-1.4-7.8-4-7.8-7 0-2.2 2-3.8 5-4.2.8-3 4.2-5 8-5 4.2 0 7.6 2.2 8.4 5.2 2.8.2 4.6 1.8 4.6 3.8 0 2.6-3.2 4.6-7.6 4.8-3.2 1-7.2 1.8-10.6 2.4Z"/>
                <path d="M155 148c-5-1.6-8.6-4.4-8.6-7.6 0-2.4 2.2-4.2 5.4-4.6.8-3.2 4.6-5.4 8.8-5.4 4.6 0 8.4 2.4 9.2 5.6 3 .2 5 2 5 4.2 0 2.8-3.5 5-8.4 5.2-3.5 1.1-7.9 2-11.4 2.6Z"/>
                <path d="M290 92c-5-1.4-8.6-4-8.6-7 0-2.2 2.2-3.8 5.4-4.2.8-2.8 4.4-4.6 8.6-4.6 4.4 0 8.2 2 9 4.8 3 .2 5 1.8 5 3.6 0 2.6-3.4 4.4-8.2 4.6-3.4.9-7.5 1.9-11.2 2.8Z"/>
              </g>
              <path d="M313 88c-8-2-14-6-20-12" stroke="#1E3535" stroke-width="2" stroke-linecap="round"/>
              <g fill="none" stroke-linecap="round">
                <path d="M166 84.4c1.8-2.8 5-4.4 8.6-4.4 2.8 0 5.2.9 7 2.4M154 111c1.8-2.8 5-4.4 8.6-4.4 2.8 0 5.2.9 7 2.4M147.6 137c2-3 5.6-4.8 9.4-4.8 3 0 5.6 1 7.6 2.6M289 80.4c2-2.6 5.2-4 8.8-4 2.6 0 4.8.8 6.6 2.2" stroke="#BFD4DA" stroke-width="3.6" opacity=".6"/>
                <path d="M166 83.8c1.8-2.8 5-4.4 8.6-4.4 2.8 0 5.2.9 7 2.4M154 110.4c1.8-2.8 5-4.4 8.6-4.4 2.8 0 5.2.9 7 2.4M147.6 136.4c2-3 5.6-4.8 9.4-4.8 3 0 5.6 1 7.6 2.6M289 79.8c2-2.6 5.2-4 8.8-4 2.6 0 4.8.8 6.6 2.2" stroke="#FFFDF8" stroke-width="2.5"/>
              </g>
            </g>
            <!-- 雪见灯笼 -->
            <g transform="translate(271 82)">
              <ellipse cx="1" cy="19" rx="17" ry="3.8" fill="#9DB7C6" opacity=".55"/>
              <circle cx="0" cy="-9" r="14" :fill="`url(#${glowId})`" opacity=".55"/>
              <rect x="-9" y="10" width="18" height="7" rx="1.6" fill="#7B8A8C" stroke="#536267" stroke-width=".6"/>
              <rect x="-3.4" y="0" width="6.8" height="11" fill="#8B999A" stroke="#536267" stroke-width=".6"/>
              <rect x="-8" y="-3.4" width="16" height="3.4" rx="1.2" fill="#7F8D8F" stroke="#536267" stroke-width=".6"/>
              <rect x="-6" y="-12.6" width="12" height="9.4" rx="1.2" fill="#879597" stroke="#4F5E62" stroke-width=".6"/>
              <rect x="-3.4" y="-10.8" width="6.8" height="5.8" rx=".8" :fill="`url(#${lanternFireId})`" stroke="#A87B3E" stroke-width=".4"/>
              <path d="M-11.4 -12.4H11.4L6.2 -19.4H-6.2Z" fill="#748385" stroke="#46555A" stroke-width=".6" stroke-linejoin="round"/>
              <path d="M-12.4 -12.6Q-6 -16.4 0 -16.4T12.4 -12.6Q0 -10 -12.4 -12.6Z" fill="#FFFDF8" stroke="#C5D7DC" stroke-width=".5"/>
              <circle cx="0" cy="-20.2" r="2" fill="#7F8D8F" stroke="#46555A" stroke-width=".5"/>
              <path d="M-1.4 -21.2q1.4-1 2.8 0" stroke="#FFFDF8" stroke-width="1" stroke-linecap="round"/>
            </g>
            <!-- 细雪 -->
            <g class="scene-snow" fill="#FFFFFF"><circle cx="176" cy="58" r="1.2"/><circle cx="212" cy="64" r="1"/><circle cx="242" cy="74" r="1.2"/><circle cx="170" cy="118" r="1"/><circle cx="160" cy="142" r="1.1"/><circle cx="252" cy="54" r=".9"/><circle cx="292" cy="112" r=".9"/><circle cx="304" cy="128" r="1"/><circle cx="228" cy="50" r=".8"/></g>
            <!-- 玻璃反光 -->
            <path d="M182 34 152 158h12L202 34Z" fill="#FFFFFF" opacity=".07"/>
            <path d="M218 34 176 206h9L236 34Z" fill="#FFFFFF" opacity=".055"/>
            <circle cx="232" cy="120" r="79" :fill="`url(#${winVignetteId})`"/>
          </g>
          <circle cx="232" cy="120" r="79" stroke="#7E5936" stroke-width="2.2"/>
          <circle cx="232" cy="120" r="76.4" stroke="#FFF1D6" stroke-width=".8" opacity=".4"/>

          <!-- 门窗台与坐垫 -->
          <ellipse cx="233" cy="225" rx="96" ry="5.4" fill="#6B4E2E" opacity=".2" :filter="`url(#${softBlurId})`"/>
          <path d="M150 198H314L322 213Q232 221 142 213Z" :fill="`url(#${oakHId})`" stroke="#9A7047" stroke-width=".8"/>
          <path d="M142 213q90 8 180 0v8.4q-90 5.4-180 0Z" :fill="`url(#${oakVId})`" stroke="#8E6640" stroke-width=".8"/>
          <path d="M146 214.8q86 7.4 172 0" stroke="#FFF3DC" stroke-width="1" opacity=".65" stroke-linecap="round"/>

          <!-- 靛蓝坐垫 -->
          <ellipse cx="234" cy="212.6" rx="47" ry="10.4" :fill="`url(#${cushionId})`" stroke="#263E57" stroke-width=".8"/>
          <ellipse cx="234" cy="211.6" rx="40" ry="7.6" stroke="#EFE2C6" stroke-width=".7" stroke-dasharray="2 2.4" opacity=".65" fill="none"/>
          <path d="M194 214q4 4 1 7M274 214q-4 4-1 7" stroke="#E8D9BC" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="194.6" cy="221.8" r="1.7" fill="#E8D9BC"/><circle cx="273.4" cy="221.8" r="1.7" fill="#E8D9BC"/>

          <!-- 窗台热茶 -->
          <g>
            <path class="scene-steam" d="M304 189q-2.4-3 0-5.6t0-5.4M309.4 189q-2.2-2.8 0-5.2t0-5" stroke="#FFFDF4" stroke-width="1.3" stroke-linecap="round" opacity=".85" fill="none"/>
            <ellipse cx="306" cy="204" rx="10.6" ry="2.5" fill="#EADCC1" stroke="#A28965" stroke-width=".7"/>
            <path d="M298.6 191.6h14.8l-1.8 9.4q-5.6 3.2-11.2 0Z" :fill="`url(#${cupGradId})`" stroke="#8B7659" stroke-width=".8"/>
            <path d="M299.6 194.6q6.4 1.8 12.8 0" stroke="#4E6A86" stroke-width="1.5" fill="none"/>
            <path d="M313.4 193.4q4.6.4 3.2 4.2q-1 2.4-3.8 2.2" stroke="#8B7659" stroke-width="1.2" fill="none"/>
            <ellipse cx="306" cy="191.8" rx="7.2" ry="1.6" fill="#8A5C3C"/>
            <path d="M303 192q3-1 6 0" stroke="#F3E3C8" stroke-width=".8" opacity=".8" fill="none" stroke-linecap="round"/>
          </g>

          <!-- 猫与坐垫投影 -->
          <ellipse cx="234" cy="217" rx="34" ry="4.6" fill="#1E140B" opacity=".34" :filter="`url(#${tinyBlurId})`"/>
          <foreignObject x="180" y="102" width="108" height="116">
            <div class="kuro-mount" xmlns="http://www.w3.org/1999/xhtml">
              <KuroCat :paused="!opened" />
            </div>
          </foreignObject>

          <!-- 垂吊和纸灯 -->
          <g class="scene-lamp">
            <circle cx="148" cy="40" r="35" :fill="`url(#${glowId})`" opacity=".5"/>
            <path d="M148 13v10" stroke="#8F7452" stroke-width="1.2"/>
            <rect x="144.4" y="11.6" width="7.2" height="3" rx="1.2" fill="#C69A64" stroke="#8E6A44" stroke-width=".5"/>
            <rect x="141" y="22.4" width="14" height="4.2" rx="1.6" fill="#C99D68" stroke="#8E6A44" stroke-width=".6"/>
            <circle cx="148" cy="39.6" r="15.8" :fill="`url(#${lampId})`" stroke="#BE9259" stroke-width=".8"/>
            <g stroke="#D3A96E" stroke-width=".6" opacity=".7" fill="none">
              <path d="M133.4 36.6q14.6 4 29.2 0M133 42.6q15 4 30 0M135 33q13 3 26 0M135.6 46.8q12.4 3 24.8 0"/>
            </g>
            <path d="M137.2 32.4c2.6-4.6 7-7.8 12.2-8.8" stroke="#FFFFFF" stroke-width="1.8" opacity=".8" stroke-linecap="round" fill="none"/>
            <rect x="143" y="53.6" width="10" height="3.6" rx="1.4" fill="#B98D5A" stroke="#855F3C" stroke-width=".6"/>
            <path d="M148 57.2v6.4" stroke="#C65A45" stroke-width="1.1" stroke-linecap="round"/>
            <circle cx="148" cy="65" r="1.5" fill="#E8BE62" stroke="#9A7234" stroke-width=".4"/>
          </g>

          <!-- 悬挂菜单牌 -->
          <g>
            <path d="M32 13v10M104 13v10" stroke="#B0906A" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="32" cy="13" r="2" fill="#D8B280" stroke="#8E6A44" stroke-width=".5"/>
            <circle cx="104" cy="13" r="2" fill="#D8B280" stroke="#8E6A44" stroke-width=".5"/>
            <g transform="rotate(-1.3 64 68)">
              <rect x="8.6" y="25.4" width="118" height="94" rx="6" fill="#5A4329" opacity=".24" :filter="`url(#${softBlurId})`"/>
              <rect x="5" y="20" width="118" height="94" rx="5.5" :fill="`url(#${menuWoodId})`" stroke="#8A6440" stroke-width="1"/>
              <path d="M8.8 23.4h110.4" stroke="#FFF4DF" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>
              <path d="M8.8 111.6h110.4" stroke="#8E6842" stroke-width="1" opacity=".45" stroke-linecap="round"/>
              <rect x="11" y="26" width="106" height="82" rx="2" :fill="`url(#${menuPaperId})`" stroke="#C6AF88" stroke-width=".7"/>
              <g stroke="#D9C8A8" stroke-width=".5" opacity=".55" fill="none"><path d="M18 31.4q22 1.2 44 .4t44-.6M22 101.6q26-1 52-.4t34 .6"/></g>
              <g transform="translate(26.4 32.8) scale(.5)" fill="#4E6A86">
                <ellipse cx="8" cy="12.8" rx="6.4" ry="4.8"/>
                <circle cx="1.8" cy="6.4" r="2.2"/><circle cx="5.2" cy="3.2" r="2.3"/><circle cx="8.8" cy="3.2" r="2.3"/><circle cx="12.2" cy="6.4" r="2.2"/>
              </g>
              <text x="64" y="39.8" text-anchor="middle" font-family="'Hiragino Mincho ProN','Yu Mincho','Songti SC','STSong',serif" font-size="8.4" font-weight="700" letter-spacing="2.4" fill="#3E454C">メニュー</text>
              <path d="M22 45.4h84" stroke="#D2C0A0" stroke-width=".6" stroke-linecap="round"/>
              <g font-family="'Hiragino Mincho ProN','Yu Mincho','Songti SC','STSong',serif" fill="#3B342D">
                <text x="20" y="59" font-size="7.2" font-weight="600" letter-spacing=".1">小黄油美式</text>
                <text x="110" y="59" text-anchor="end" font-size="6.6" letter-spacing=".1" fill="#78583A">¥9.9</text>
                <path d="M60.2 56.8H90" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
                <text x="20" y="75" font-size="7.2" font-weight="600" letter-spacing=".1">苹果C 美式</text>
                <text x="110" y="75" text-anchor="end" font-size="6.6" letter-spacing=".1" fill="#78583A">¥9.9</text>
                <path d="M60.2 72.8H90" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
                <text x="20" y="91" font-size="7.2" font-weight="600" letter-spacing=".1">香娇拿铁</text>
                <text x="110" y="91" text-anchor="end" font-size="5.9" font-weight="600" letter-spacing=".1" fill="#C64A38">17特供·免费</text>
                <path d="M53.2 88.8H71" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
              </g>
              <g fill="#4E6A86" opacity=".85" transform="translate(98.6 101) scale(.36)">
                <ellipse cx="8" cy="12.8" rx="6.4" ry="4.8"/>
                <circle cx="1.8" cy="6.4" r="2.2"/><circle cx="5.2" cy="3.2" r="2.3"/><circle cx="8.8" cy="3.2" r="2.3"/><circle cx="12.2" cy="6.4" r="2.2"/>
              </g>
            </g>
          </g>

          <!-- 床の間：左侧壁龛 -->
          <rect x="0" y="123.2" width="137" height="74.8" :fill="`url(#${alcoveId})`"/>
          <rect x="0" y="123.2" width="137" height="74.8" :fill="`url(#${alcoveGlowId})`"/>
          <g stroke="#B09670" stroke-width=".45" opacity=".18" fill="none"><path d="M0 140q34-1.4 68 0t69 0M0 162q28 1.2 56 0t81 0M0 182q42-1 84 0t53 0"/></g>
          <rect x="0" y="123.2" width="137" height="20" :fill="`url(#${alcoveShadeId})`"/>
          <rect x="130.6" y="123.2" width="6.4" height="74.8" fill="#5B3D22" opacity=".09"/>
          <!-- 床框木缘 -->
          <rect x="0" y="118.2" width="144" height="5.4" :fill="`url(#${oakHId})`" stroke="#8B6139" stroke-width=".6"/>
          <path d="M2 119.5H141.4" stroke="#FFF2D6" stroke-width=".65" opacity=".72" stroke-linecap="round"/>
          <rect x="136.8" y="123.2" width="7.2" height="74.8" :fill="`url(#${oakVId})`" stroke="#875D36" stroke-width=".6"/>
          <path d="M138.8 124.4v72.2" stroke="#FFF0D2" stroke-width=".55" opacity=".62" stroke-linecap="round"/>
          <path d="M142.4 124.4v72.2" stroke="#7A522E" stroke-width=".5" opacity=".35"/>

          <!-- 搁板与地柜 -->
          <path d="M0 196.8H138.8L144 209.7H0Z" :fill="`url(#${shelfTopId})`" stroke="#94683F" stroke-width=".7"/>
          <path d="M2 198.3H137.6" stroke="#FFF4DF" stroke-width=".85" opacity=".7" stroke-linecap="round"/>
          <g stroke="#B88C59" stroke-width=".45" opacity=".28" fill="none"><path d="M4 201.8q34 1 68 0t63 0M7 205.4q38-1 74 0t52 0"/></g>
          <path d="M0 209.7H144V218.8H0Z" :fill="`url(#${shelfEdgeId})`" stroke="#8A5D36" stroke-width=".55"/>
          <path d="M0 210.2H144" stroke="#FFF5E0" stroke-width=".95" opacity=".75"/>
          <path d="M0 212H144" stroke="#F4D9A5" stroke-width=".4" opacity=".55"/>
          <path d="M0 210.8q36 2.2 72 0t72 0" stroke="#8E633C" stroke-width=".4" opacity=".32" fill="none"/>
          <rect x="0" y="218.8" width="144" height="57.6" :fill="`url(#${cabinetId})`"/>
          <g stroke="#4C3019" stroke-width=".7" opacity=".28" fill="none"><path d="M45.6 219v56M92.8 219v56"/></g>
          <g stroke="#D8B183" stroke-width=".45" opacity=".2" fill="none"><path d="M46.6 219v56M93.8 219v56"/></g>
          <g stroke="#4B301A" stroke-width=".4" opacity=".22" fill="none"><path d="M4 232q18 1.2 36 0t60 0M8 252q24-1 48 0t72 0"/></g>
          <rect x="0" y="218.8" width="144" height="57.6" :fill="`url(#${cabinetShadeId})`"/>
          <path d="M0 219.2H144" stroke="#FFE9C8" stroke-width=".6" opacity=".4"/>

          <image :href="shelfArt" y="122" width="144" height="102" />
          <path class="scene-steam" d="M107 156c-5-6 4-8 0-14m6 13c-3-4 3-6 0-10"
                stroke="#fffdf3" stroke-width="1.6" stroke-linecap="round" />

          <!-- 桧木吧台 -->
          <rect y="264" width="360" height="8" fill="#7A5A38" opacity=".14"/>
          <path d="M0 268H360V288H0Z" :fill="`url(#${counterTopId})`"/>
          <g stroke="#B88E5B" stroke-width=".55" opacity=".35" fill="none"><path d="M0 273q90 1.6 180 0t180 0M0 280q120-1.6 240 0t120 0M0 285q80 1.2 160 0t200 0"/></g>
          <rect y="288" width="360" height="9" :fill="`url(#${counterEdgeId})`"/>
          <path d="M0 288.6h360" stroke="#FFF7E6" stroke-width="1.2" opacity=".8"/>
          <rect y="297" width="360" height="63" :fill="`url(#${counterFrontId})`"/>
          <rect y="297" width="360" height="63" :fill="`url(#${slatId})`"/>
          <rect y="297" width="360" height="5.4" fill="#ECC998"/>
          <path d="M0 302.4h360" stroke="#8A6540" stroke-width=".9" opacity=".55"/>
          <rect y="318" width="360" height="42" :fill="`url(#${bottomShadeId})`"/>
        </svg>

        <div class="hotspots" role="group" aria-label="猫咖功能">
          <button v-for="item in activities" :key="item.action" class="hotspot" type="button"
                  :title="item.title" @click="choose(item.action)">
            <img class="hs-art" :src="item.art" alt="" draggable="false" />
            <span class="hs-tag">{{ item.label }}</span>
          </button>
        </div>

      </div>

      <footer class="sheet-foot"><span class="keeper-stamp" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="9" rx="2.2" ry="2.6"/><ellipse cx="12" cy="7.4" rx="2.2" ry="2.7"/><ellipse cx="17" cy="9" rx="2.2" ry="2.6"/><path d="M12 11.6c3 0 5.4 2.4 5.4 4.6 0 2-2.4 3.4-5.4 3.4s-5.4-1.4-5.4-3.4c0-2.2 2.4-4.6 5.4-4.6Z"/></svg></span><span>点一下店里的小东西，慢慢逛。</span><svg viewBox="0 0 30 20" fill="none" aria-hidden="true"><path d="M6 4h14v8q-7 8-14 0ZM20 6q10-1 5 6h-5M3 18h23" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></footer>
    </section>
  </aside>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref, useId, watch } from 'vue'
import WinterCafeArtwork from './WinterCafeArtwork.vue'
import KuroCat from './KuroCat.vue'
import shelfArt from '../assets/cafe/shelf.svg'
import fortuneArt from '../assets/cafe/fortune.svg'
import weatherArt from '../assets/cafe/weather.svg'
import treeArt from '../assets/cafe/tree.svg'
import playArt from '../assets/cafe/play.svg'
const wallId = `cafe-wall-${useId()}`
const wallLightId = `cafe-walllight-${useId()}`
const plasterId = `cafe-plaster-${useId()}`
const ceilId = `cafe-ceil-${useId()}`
const oakHId = `cafe-oakh-${useId()}`
const oakVId = `cafe-oakv-${useId()}`
const panelWashiId = `cafe-panelwashi-${useId()}`
const frameId = `cafe-frame-${useId()}`
const ringLightId = `cafe-ringlight-${useId()}`
const winClipId = `cafe-winclip-${useId()}`
const skyId = `cafe-sky-${useId()}`
const snowGradId = `cafe-snowgrad-${useId()}`
const winVignetteId = `cafe-winvignette-${useId()}`
const lanternFireId = `cafe-lanternfire-${useId()}`
const glowId = `cafe-glow-${useId()}`
const cushionId = `cafe-cushion-${useId()}`
const mossId = `cafe-moss-${useId()}`
const panelGlowId = `cafe-panelglow-${useId()}`
const alcoveId = `cafe-alcove-${useId()}`
const alcoveGlowId = `cafe-alcoveglow-${useId()}`
const alcoveShadeId = `cafe-alcoveshade-${useId()}`
const shelfTopId = `cafe-shelftop-${useId()}`
const shelfEdgeId = `cafe-shelfedge-${useId()}`
const cabinetId = `cafe-cabinet-${useId()}`
const cabinetShadeId = `cafe-cabinetshade-${useId()}`
const cupGradId = `cafe-cup-${useId()}`
const menuWoodId = `cafe-menuwood-${useId()}`
const menuPaperId = `cafe-menupaper-${useId()}`
const lampId = `cafe-lamp-${useId()}`
const counterTopId = `cafe-countertop-${useId()}`
const counterEdgeId = `cafe-counteredge-${useId()}`
const counterFrontId = `cafe-counterfront-${useId()}`
const slatBaseId = `cafe-slatbase-${useId()}`
const slatId = `cafe-slat-${useId()}`
const bottomShadeId = `cafe-bottomshade-${useId()}`
const softBlurId = `cafe-softblur-${useId()}`
const tinyBlurId = `cafe-tinyblur-${useId()}`
const props = defineProps<{ immersive: boolean }>()
const activities = [
  { action: 'fortune', label: '今日猫签', art: fortuneArt, title: '今日猫签 · 拆开今天的小小鼓励' },
  { action: 'weather', label: '猫爪气象', art: weatherArt, title: '猫爪气象 · 猫猫替你看今天和明天的天气还有穿什么' },
  { action: 'tree', label: '暖冬树洞', art: treeArt, title: '暖冬树洞 · 心事也有暖和的落脚处' },
  { action: 'play', label: '和猫玩', art: playArt, title: '和猫玩 · 让小猫光标陪你玩一会儿' },
] as const
type BreakAction = typeof activities[number]['action']
const emit = defineEmits<{ action: [value: BreakAction] }>()
const sheet = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const opened = ref(false)
function closeMenu() {
  if (!sheet.value?.matches(':popover-open')) return
  sheet.value.hidePopover()
  opened.value = false
  trigger.value?.focus({ preventScroll: true })
}
function onToggle(event: Event) {
  opened.value = (event as ToggleEvent).newState === 'open'
}
function choose(action: BreakAction) {
  closeMenu()
  emit('action', action)
}
watch(() => props.immersive, immersive => { if (immersive) closeMenu() })
onBeforeUnmount(closeMenu)
</script>
<style scoped>
.break-menu{position:fixed;right:20px;bottom:calc(40px + env(safe-area-inset-bottom));z-index:20}.break-menu[hidden]{display:none}
.break-trigger{position:relative;display:block;width:84px;height:74px;padding:0;border:0;background:none;cursor:pointer;transition:transform .2s}.break-trigger>.winter-cafe-art{width:84px;height:74px;filter:drop-shadow(0 3px 3px #52654a16);transition:transform .3s}.break-trigger:active{transform:scale(.95)}
.break-sheet{box-sizing:border-box;position:fixed;inset:auto 24px calc(122px + env(safe-area-inset-bottom)) auto;margin:0;width:378px;max-width:calc(100vw - 48px);max-height:calc(100dvh - 142px - env(safe-area-inset-bottom));overflow:auto;padding:0;border:1px solid #D2C6AC;border-radius:16px;background:#FAF4E6;color:#5C4A36;box-shadow:0 14px 40px #2F271A2B,0 2px 6px #2F271A0F;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#C2B396 transparent;transform-origin:100% 100%}.break-sheet:popover-open{animation:cafeEnter .22s ease-out}.break-sheet::backdrop{background:transparent;pointer-events:none}
.cafe-fascia{position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:10px 52px 11px 15px;background:linear-gradient(180deg,#3A5069 0%,#263A50 100%);color:#F3E9D6}
.cafe-fascia::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#C9A25B00,#C9A25BA6 22%,#C9A25BA6 78%,#C9A25B00)}
.fascia-mark{display:grid;place-items:center;width:26px;height:26px;flex:none;border:1px solid #C9A25B80;border-radius:50%;color:#EAD3A3}
.fascia-mark svg{width:14px;height:14px}
.fascia-text>span{display:block;font:6.5px Georgia,serif;letter-spacing:.2em;color:#AEBFCE}
.fascia-text h2{margin:2px 0 0;font-family:'Songti SC','STSong',serif;font-size:17px;font-weight:600;line-height:1.15;letter-spacing:.22em;color:#FBF3DD}
.fascia-hours{margin-left:auto;text-align:right;font:7px Georgia,serif;line-height:1.55;letter-spacing:.16em;color:#A3B5C4}
.cafe-scene{position:relative;aspect-ratio:1/1;overflow:hidden;background:#F8F0E0}
.scene-art{display:block;width:100%;height:100%}
.scene-snow{animation:snowDrift 6s ease-in-out infinite}
.scene-steam{animation:steamRise 4s ease-in-out infinite}
.scene-lamp{animation:lampSway 6s ease-in-out infinite;transform-origin:148px 13px}
.scene-kokedama{animation:lampSway 7s ease-in-out infinite;transform-origin:338px 10px}
.sheet-close{position:absolute;right:9px;top:9px;z-index:4;display:grid;place-items:center;width:30px;height:30px;padding:0;border:1px solid #C9A25B59;border-radius:50%;background:#FFFFFF10;color:#EAD9B8;cursor:pointer;transition:color .15s,background .15s,transform .15s;backdrop-filter:blur(2px)}.sheet-close svg{width:12px;height:12px}.sheet-close:active{transform:scale(.94)}
.hotspots {
  position: absolute;
  /* Anchor the objects to the counter independently of label height. */
  inset: 62.5% 3% auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.hotspot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hs-art {
  width: 81%;
  aspect-ratio: 1;
  filter: drop-shadow(1px 2px 1.5px #48270840);
  transform-origin: center bottom;
  transition: transform .18s ease;
}
.hs-tag {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: 97%;
  aspect-ratio: 2;
  padding-bottom: 4%;
  color: #fff5db;
  background: url('../assets/cafe/noren.svg') center / 100% 100% no-repeat;
  filter: drop-shadow(0 2px 1.5px #412c2240);
  font: 600 clamp(10px, 2.95vw, 11.5px)/1.35 'Songti SC', 'STSong', serif;
  letter-spacing: .1em;
  white-space: nowrap;
  transition: filter .16s;
}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E6DAC4;background:repeating-linear-gradient(90deg,#F5EEDD 0 6px,#F9F3E6 6px 12px);color:#8B7A62;font-size:9px}.keeper-stamp{display:grid;place-items:center;width:27px;height:27px;flex:none;border:1.2px solid #4E6A86;border-radius:50%;color:#4E6A86;transform:rotate(-8deg)}.keeper-stamp svg{width:14px;height:14px}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#A98F68}
@media(max-width:430px){.break-sheet{inset:auto 16px calc(122px + env(safe-area-inset-bottom)) auto;max-width:calc(100vw - 32px)}}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.hotspot:hover .hs-art{transform:translateY(-3px) rotate(-1deg)}.hotspot:hover .hs-tag{filter:brightness(1.24) drop-shadow(0 3px 2px #412c2250)}.sheet-close:hover{color:#FBF3DD;background:#FFFFFF26}}
.hotspot:focus-visible{outline:2px solid #244561;outline-offset:0;border-radius:8px}.hotspot:active .hs-art{transform:scale(.96)}.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:2px}
.break-sheet:popover-open .hotspot{animation:hsIn .34s ease-out both}.break-sheet:popover-open .hotspot:nth-child(2){animation-delay:.04s}.break-sheet:popover-open .hotspot:nth-child(3){animation-delay:.08s}.break-sheet:popover-open .hotspot:nth-child(4){animation-delay:.12s}
@keyframes cafeEnter{from{opacity:0;translate:0 6px;scale:.985}to{opacity:1;translate:0;scale:1}}
@keyframes sheetUp{from{opacity:0;translate:0 26px;scale:.99}to{opacity:1;translate:0;scale:1}}
@keyframes hsIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0}}
@keyframes snowDrift{50%{translate:1px 3px;opacity:.62}}
@keyframes steamRise{0%,100%{opacity:.25;translate:0 1.4px}50%{opacity:.85;translate:0 -1.6px}}
@keyframes lampSway{0%,100%{rotate:-1.2deg}50%{rotate:1.2deg}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
