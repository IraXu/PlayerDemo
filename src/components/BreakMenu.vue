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
            <linearGradient :id="clothId" x1="12" y1="199" x2="91" y2="218" gradientUnits="userSpaceOnUse"><stop stop-color="#557590"/><stop offset=".38" stop-color="#385874"/><stop offset=".72" stop-color="#294663"/><stop offset="1" stop-color="#1D334A"/></linearGradient>
            <linearGradient :id="clothSheenId" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#B4CDE1" stop-opacity=".38"/><stop offset=".28" stop-color="#B4CDE1" stop-opacity=".05"/><stop offset=".7" stop-color="#102338" stop-opacity=".05"/><stop offset="1" stop-color="#102338" stop-opacity=".4"/></linearGradient>
            <linearGradient :id="nkBodyId" x1="-10" y1="-34" x2="11" y2="1" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF"/><stop offset=".5" stop-color="#FAF3E7"/><stop offset="1" stop-color="#DFD1BB"/></linearGradient>
            <linearGradient :id="nkInkId" x1="2" y1="-36" x2="12" y2="-22" gradientUnits="userSpaceOnUse"><stop stop-color="#7C99B6"/><stop offset=".5" stop-color="#51718F"/><stop offset="1" stop-color="#35526F"/></linearGradient>
            <linearGradient :id="nkCollarId" x1="0" y1="-17.6" x2="0" y2="-13" gradientUnits="userSpaceOnUse"><stop stop-color="#DC6A52"/><stop offset=".55" stop-color="#C24837"/><stop offset="1" stop-color="#9B3025"/></linearGradient>
            <linearGradient :id="nkGoldId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFEFB8"/><stop offset=".55" stop-color="#E7B95C"/><stop offset="1" stop-color="#B38032"/></linearGradient>
            <radialGradient :id="nkKobanId" cx=".38" cy=".32" r=".78"><stop stop-color="#FFF3C4"/><stop offset=".45" stop-color="#EDC268"/><stop offset="1" stop-color="#B17C2C"/></radialGradient>
            <clipPath :id="nkHeadClipId"><path d="M0-33.8C5.8-33.8 10.2-30 10.8-24.8 11.2-20.2 7-15.8 0-15.8-7-15.8-11.2-20.2-10.8-24.8-10.2-30-5.8-33.8 0-33.8Z"/></clipPath>
            <linearGradient :id="stemGradId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3F2C1E"/><stop offset=".5" stop-color="#76573C"/><stop offset="1" stop-color="#4A3424"/></linearGradient>
            <linearGradient :id="leafGradId" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#1F3E31"/><stop offset=".38" stop-color="#3E644F"/><stop offset=".68" stop-color="#64896F"/><stop offset=".86" stop-color="#47705A"/><stop offset="1" stop-color="#2D4E3C"/></linearGradient>
            <linearGradient :id="petalGradId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F9D6C8"/><stop offset=".3" stop-color="#EE9680"/><stop offset=".68" stop-color="#D4614C"/><stop offset="1" stop-color="#9F372B"/></linearGradient>
            <linearGradient :id="petalInnerId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FDEAE2"/><stop offset=".38" stop-color="#F4AC98"/><stop offset="1" stop-color="#DD755E"/></linearGradient>
            <g :id="leafId">
              <path d="M0 0C4.4-4.7 12-6.2 17.8-4.6 20.8-3.8 23.4-1.8 25.2 0 22.8 1.5 20 3.9 16.4 4.9 10.6 6.5 4.1 5.1 0 0Z" :fill="`url(#${leafGradId})`"/>
              <path d="M2.6-1.4C6.8-4.2 12.6-5 17.8-3.7 20.4-3 22.2-1.7 23.6-.5 20.2-1.9 15.8-2.4 11-2 7.2-1.6 4.4-1 2.6-1.4Z" fill="#D4E8CF" opacity=".32"/>
              <path d="M1.4.1C8.4-.7 16.2-.6 23.6.1" stroke="#CADFC3" stroke-width=".5" opacity=".5" stroke-linecap="round"/>
              <path d="M6-1.8 8.8-3.5M6 1.9 8.8 3.6M11.2-2.7 13.8-4M11.2 2.8 13.8 4M16.2-2.9 18.4-3.8M16.2 3 18.4 3.8" stroke="#A9C4A4" stroke-width=".32" opacity=".42" stroke-linecap="round"/>
              <path d="M0 0C4.4-4.7 12-6.2 17.8-4.6 20.8-3.8 23.4-1.8 25.2 0 22.8 1.5 20 3.9 16.4 4.9 10.6 6.5 4.1 5.1 0 0Z" fill="none" stroke="#1B3428" stroke-width=".35" opacity=".4"/>
              <path d="M4.6-2.3C8.4-4.2 13-4.6 17.2-3.6" stroke="#F0F6EA" stroke-width=".5" opacity=".55" stroke-linecap="round" fill="none"/>
            </g>
            <g :id="camelliaId">
              <circle r="5" fill="#7A2C24" opacity=".24"/>
              <g :fill="`url(#${petalGradId})`" stroke="#973226" stroke-width=".26" stroke-opacity=".24">
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(-8) scale(0.96)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(54) scale(0.94)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(118) scale(0.98)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(178) scale(0.93)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(242) scale(0.97)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(304) scale(0.95)"/>
              </g>
              <g :fill="`url(#${petalInnerId})`" stroke="#B04A39" stroke-width=".22" stroke-opacity=".22">
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(22) scale(0.7)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(112) scale(0.68)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(202) scale(0.72)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(292) scale(0.69)"/>
              </g>
              <g fill="#FAD6C9" stroke="#C25A46" stroke-width=".18" stroke-opacity=".22">
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(0) scale(0.41)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(120) scale(0.41)"/>
                <path d="M0 0C-3.6-.5-7-2.6-7.2-6-7.3-8.8-5.2-10.7-2.7-10.2-1.5-10-.5-9.4 0-8.6.5-9.4 1.5-10 2.7-10.2 5.2-10.7 7.3-8.8 7.2-6 7-2.6 3.6-.5 0 0Z" transform="rotate(240) scale(0.41)"/>
              </g>
              <path d="M-5.8-4.6C-4.8-6.8-2.8-8.3-.8-8.9" stroke="#FFE9E0" stroke-width=".45" opacity=".42" fill="none" stroke-linecap="round"/>
              <circle r="3.2" fill="#F9DF9A" opacity=".32"/>
              <g stroke="#D6A345" stroke-width=".38" stroke-linecap="round">
                <path d="M0-.5V-3.1M.5-.4 2.2-2.4M.55.2 2.8-.2M.2.55 1.7 2.6M-.2.55-1.7 2.6M-.55.2-2.8-.2M-.5-.4-2.2-2.4"/>
                <path d="M.2.4 1.4 1.8M-.2.4-1.4 1.8"/>
              </g>
              <g fill="#F8DF92" stroke="#C79B41" stroke-width=".15">
                <circle cy="-3.4" r=".6"/><circle cx="2.4" cy="-2.6" r=".6"/><circle cx="3.05" cy="-.2" r=".6"/><circle cx="1.85" cy="2.85" r=".6"/><circle cx="1.5" cy="1.95" r=".52"/><circle cx="-1.5" cy="1.95" r=".52"/><circle cx="-1.85" cy="2.85" r=".6"/><circle cx="-3.05" cy="-.2" r=".6"/><circle cx="-2.4" cy="-2.6" r=".6"/>
              </g>
              <circle r="1.25" fill="#E2B354"/>
              <circle cx="-.4" cy="-.4" r=".4" fill="#FFF3CB"/>
            </g>
            <g :id="budId">
              <path d="M0 4.8V1.2" stroke="#5D4431" stroke-width="1.25" stroke-linecap="round"/>
              <path d="M0-6.8C3.4-6 5.3-3.4 5.3-.4 5.3 2.6 2.9 4.4 0 4.4-2.9 4.4-5.3 2.6-5.3-.4-5.3-3.4-3.4-6 0-6.8Z" :fill="`url(#${petalGradId})`" stroke="#8B3227" stroke-width=".35" stroke-opacity=".55"/>
              <path d="M-4.6.2C-3 2.8-.4 3.8 2.6 3.4 1.8 4.4.2 4.8-1.6 4.4-3.2 4-4.4 2.4-4.6.2Z" fill="#57795B" stroke="#33513B" stroke-width=".25"/>
              <path d="M4.4.2C3.2 2.4 1.2 3.6-1 3.8" stroke="#456750" stroke-width="1.1" stroke-linecap="round" fill="none"/>
              <path d="M-2.8-4.2C-1.4-6.2.8-6.8 2.6-5.9M-3.6-2.4C-2.2-4 .2-4.7 2.2-4.1" stroke="#A83D2E" stroke-width=".35" opacity=".55" fill="none" stroke-linecap="round"/>
              <path d="M-3.4-2.2C-4.2-4.5-2.6-6.1-.6-7" stroke="#FCE8DE" stroke-width=".6" opacity=".45" fill="none" stroke-linecap="round"/>
            </g>
            <linearGradient :id="vaseGradId" x1="17" y1="170" x2="40" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F8FCF7"/><stop offset=".24" stop-color="#DDEBE0"/><stop offset=".52" stop-color="#B1CDBF"/><stop offset=".78" stop-color="#82A595"/><stop offset="1" stop-color="#5F8172"/></linearGradient>
            <linearGradient :id="ceramicId" x1="98" y1="188" x2="120" y2="204" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFEF9"/><stop offset=".32" stop-color="#FAF4E8"/><stop offset=".68" stop-color="#E9DDC8"/><stop offset=".9" stop-color="#D2BEA2"/><stop offset="1" stop-color="#BBA383"/></linearGradient>
            <radialGradient :id="saucerId" cx=".42" cy=".35" r=".7"><stop stop-color="#FFFBF1"/><stop offset=".55" stop-color="#F1E4D0"/><stop offset="1" stop-color="#CDB899"/></radialGradient>
            <radialGradient :id="coffeeId" cx=".42" cy=".35" r=".7"><stop stop-color="#7A4F30"/><stop offset=".55" stop-color="#4A2B18"/><stop offset="1" stop-color="#28150B"/></radialGradient>
            <linearGradient :id="indigoBrushId" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#5A7C9C"/><stop offset=".5" stop-color="#3A5B7A"/><stop offset="1" stop-color="#2B4863"/></linearGradient>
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
                <text x="110" y="59" text-anchor="end" font-size="5.9" letter-spacing=".1" fill="#8A6F4F">¥28</text>
                <path d="M60.2 56.8h35.4" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
                <text x="20" y="75" font-size="7.2" font-weight="600" letter-spacing=".1">苹果c美式</text>
                <text x="110" y="75" text-anchor="end" font-size="5.9" letter-spacing=".1" fill="#8A6F4F">¥26</text>
                <path d="M60.2 72.8h35.4" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
                <text x="20" y="91" font-size="7.2" font-weight="600" letter-spacing=".1">徐娇娇</text>
                <text x="110" y="91" text-anchor="end" font-size="5.9" font-weight="600" letter-spacing=".1" fill="#C64A38">17特供·免费</text>
                <path d="M45.4 88.8h27.2" stroke="#B7A17F" stroke-width=".55" stroke-dasharray=".9 1.8" opacity=".85" stroke-linecap="round"/>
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

          <!-- 藍染敷布 -->
          <g>
            <ellipse cx="43" cy="212.4" rx="36" ry="4" fill="#2A1C0F" opacity=".18" :filter="`url(#${softBlurId})`"/>
            <path d="M13.6 199.2C30.4 198 53 198.2 70.8 199L77.8 208.4C58 209.8 31.4 209.8 8.8 208.8Z" :fill="`url(#${clothId})`" stroke="#1A2E43" stroke-width=".5"/>
            <path d="M13.6 199.2C30.4 198 53 198.2 70.8 199L77.8 208.4C58 209.8 31.4 209.8 8.8 208.8Z" :fill="`url(#${clothSheenId})`"/>
            <path d="M16.4 201C30.6 200.2 51 200.4 67.6 200.8" stroke="#B7CEE1" stroke-width=".45" opacity=".32" stroke-linecap="round"/>
            <path d="M10.4 208.6C32 209.7 58 209.7 76 208.5" stroke="#B8CEE0" stroke-width=".55" opacity=".42" stroke-linecap="round"/>
            <path d="M8.8 208.8H77.8V213.6C64 215.8 52 214.4 39.6 215.6 27 216.6 15.6 215.6 8.8 214.6Z" :fill="`url(#${clothId})`" stroke="#192C41" stroke-width=".5"/>
            <path d="M9 209.1H77.6" stroke="#C2D5E5" stroke-width=".5" opacity=".33" stroke-linecap="round"/>
            <g fill="none" stroke-linecap="round">
              <path d="M30.6 209.6C31.4 211.6 31.2 213.6 30.4 215.2" stroke="#112338" stroke-width="1.3" opacity=".28"/>
              <path d="M32 209.6C32.8 211.4 32.6 213.2 31.8 214.8" stroke="#9CBAD4" stroke-width=".45" opacity=".26"/>
              <path d="M58.6 209.6C59.4 211.6 59.2 213.4 58.4 215" stroke="#112338" stroke-width="1.3" opacity=".28"/>
              <path d="M60 209.6C60.8 211.4 60.6 213.2 59.8 214.8" stroke="#9CBAD4" stroke-width=".45" opacity=".24"/>
            </g>
            <path d="M12.4 212.4C31 213.4 54 213.4 73.6 212.3" stroke="#EFE3CC" stroke-width=".5" stroke-dasharray="1.5 2.2" opacity=".38" stroke-linecap="round"/>
            <path d="M20.4 214.5q20 1.2 40 0" stroke="#0F2034" stroke-width=".55" opacity=".22" fill="none" stroke-linecap="round"/>
          </g>

          <!-- 花枝与瓶器的柔影 -->
          <g :filter="`url(#${softBlurId})`" opacity=".16">
            <path d="M33.4 170.2C35 161 42.4 152 52.6 144.2 60.4 138.2 66.4 134 72.4 130.8" stroke="#5E4024" stroke-width="2.6" fill="none" stroke-linecap="round"/>
            <path d="M31.8 170.8C28.4 162 21.6 155.2 15 149.6" stroke="#5E4024" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <circle cx="72" cy="131.4" r="12.4" fill="#5E4024"/>
            <circle cx="16.2" cy="145.4" r="10" fill="#5E4024"/>
            <ellipse cx="32.4" cy="188.4" rx="11.6" ry="18" fill="#5E4024" opacity=".55"/>
          </g>

          <!-- 山茶花插花 -->
          <g>
            <g fill="none" stroke-linecap="round">
              <path d="M28.4 166.6C29.4 157 36.6 147.6 46.6 139.6 54.6 133.2 61.2 129 67.2 125.8" stroke="#573D29" stroke-width="1.9"/>
              <path d="M28.4 166.6C29.4 157 36.6 147.6 46.6 139.6 54.6 133.2 61.2 129 67.2 125.8" stroke="#B38D65" stroke-width=".45" opacity=".58"/>
              <path d="M28 166.8C24.6 158 17.4 150.8 10.6 144.8" stroke="#573D29" stroke-width="1.3"/>
              <path d="M28 166.8C24.6 158 17.4 150.8 10.6 144.8" stroke="#B38D65" stroke-width=".35" opacity=".5"/>
              <path d="M28.6 166.6C31.6 156.8 35.2 149.6 38.8 143.6" stroke="#573D29" stroke-width="1.05"/>
              <path d="M28.6 166.6C31.6 156.8 35.2 149.6 38.8 143.6" stroke="#B38D65" stroke-width=".3" opacity=".5"/>
              <path d="M49.2 137.9C53.2 138.6 56.4 139.6 59.2 141.2" stroke="#573D29" stroke-width=".85"/>
            </g>
            <use :href="'#' + leafId" transform="translate(15.8 145.2) rotate(-20) scale(.72)"/>
            <use :href="'#' + leafId" transform="translate(19.4 152.2) rotate(-132) scale(.9)"/>
            <use :href="'#' + leafId" transform="translate(20.8 160.8) rotate(-60) scale(.8)"/>
            <use :href="'#' + leafId" transform="translate(47.2 140.2) rotate(-122) scale(.92)"/>
            <use :href="'#' + leafId" transform="translate(57.2 134.4) rotate(-24) scale(.86)"/>
            <use :href="'#' + leafId" transform="translate(57.4 139.2) rotate(46) scale(.78)"/>
            <use :href="'#' + budId" transform="translate(39.2 143.2) rotate(-8) scale(1.02)"/>
            <use :href="'#' + budId" transform="translate(58.6 140.2) rotate(-38) scale(.82)"/>
            <use :href="'#' + camelliaId" transform="translate(11.4 141.2) rotate(-12) scale(.88)"/>
            <use :href="'#' + camelliaId" transform="translate(67.2 127.4) rotate(8) scale(1.08)"/>

            <!-- 青瓷灰釉花入 -->
            <ellipse cx="28.8" cy="205.2" rx="11.4" ry="1.9" fill="#132538" opacity=".42" :filter="`url(#${tinyBlurId})`"/>
            <path d="M24.2 166.5C24.4 169 24.8 171.6 23.4 174.2 21.2 178 17.6 181.8 16.6 188.2 15.7 194.4 17.8 200.4 22 204.4 23.8 206 33.2 206 35 204.4 39.2 200.4 41.3 194.4 40.4 188.2 39.4 181.8 35.8 178 33.6 174.2 32.2 171.6 32.6 169 32.8 166.5Z" :fill="`url(#${vaseGradId})`" stroke="#5A7C6D" stroke-width=".5" stroke-opacity=".55"/>
            <path d="M34.2 177.4C38.4 181.8 40.8 188.2 39.8 195 39.2 199.6 37.2 203 34.4 204.8 36.6 200.6 37.4 196 37.2 190.8 37 186 35.8 181.2 34.2 177.4Z" fill="#4D6F61" opacity=".34"/>
            <path d="M21.4 176.4C18.8 180.4 17.6 185.4 17.7 190.2" stroke="#FFFFFF" stroke-width="1.5" opacity=".72" stroke-linecap="round" fill="none"/>
            <path d="M18.4 192.8C18.6 196.6 19.8 200.2 22.2 203.2" stroke="#F3FBF4" stroke-width=".8" opacity=".42" stroke-linecap="round" fill="none"/>
            <g stroke="#557768" stroke-width=".4" opacity=".24" fill="none"><path d="M17.8 185.8C22 187.4 35 187.4 39.6 185.8M17.2 191.2C22 193 35.4 193 40.2 191.2M17.6 196.6C22 198.4 35 198.4 39.8 196.6"/></g>
            <g stroke="#4F7263" stroke-width=".3" opacity=".28" fill="none" stroke-linecap="round"><path d="M29.6 189.2l2.2 1.8-1.2 1.8M33 195.4l-1.6 1.6"/></g>
            <ellipse cx="28.5" cy="166.4" rx="4.3" ry="1.25" fill="#E4F0E7" stroke="#5E8172" stroke-width=".5"/>
            <ellipse cx="28.5" cy="166.6" rx="2.9" ry=".74" fill="#48685B" opacity=".72"/>
            <path d="M24.8 166C26.4 165.4 30.6 165.4 32.2 166" stroke="#FFFFFF" stroke-width=".55" opacity=".85" stroke-linecap="round" fill="none"/>
            <path d="M23.8 167.8C25.6 169.5 31.4 169.5 33.2 167.8" stroke="#6E9081" stroke-width=".5" opacity=".42" fill="none" stroke-linecap="round"/>
          </g>

          <!-- 手冲咖啡与陶杯 -->
          <g>
            <ellipse cx="109" cy="208.9" rx="17" ry="3.3" fill="#3A2918" opacity=".26" :filter="`url(#${tinyBlurId})`"/>
            <ellipse cx="108.8" cy="206.8" rx="15.3" ry="3.3" :fill="`url(#${saucerId})`" stroke="#9C8468" stroke-width=".55"/>
            <ellipse cx="108.8" cy="206.5" rx="11.6" ry="2.25" fill="none" stroke="#B9A58A" stroke-width=".5" opacity=".5"/>
            <path d="M96.8 205.9C98.6 204.6 102.2 204 106 203.9" stroke="#FFFFFF" stroke-width=".7" opacity=".75" stroke-linecap="round" fill="none"/>
            <ellipse cx="108.6" cy="204" rx="9.4" ry="2" fill="#6B563D" opacity=".24"/>

            <path d="M118.8 191.6C124.6 191.2 125.4 197.6 118.2 199" stroke="#A99077" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <path d="M118.8 191.6C124.6 191.2 125.4 197.6 118.2 199" stroke="#F8F0E2" stroke-width="2" stroke-linecap="round" fill="none"/>
            <path d="M98 188.6C98.6 193.6 100.8 199.2 104.4 202.2 106 203.5 111.6 203.5 113.2 202.2 116.8 199.2 119 193.6 119.6 188.6Z" :fill="`url(#${ceramicId})`" stroke="#927D66" stroke-width="1.05" stroke-opacity=".3"/>
            <path d="M113.4 189.2C116.4 192.8 117.4 198 114.4 202.2 116 200 118.4 195.6 119.4 189Z" fill="#8E765C" opacity=".25"/>
            <path d="M100 191.2C100.4 194.2 101.4 197 103 199.6" stroke="#FFFFFF" stroke-width="1.3" opacity=".75" stroke-linecap="round" fill="none"/>
            <g stroke="#A8957D" stroke-width=".38" opacity=".34" fill="none" stroke-linecap="round"><path d="M101.6 189.4C101.8 192.8 102.8 196.8 105 199.8M106.4 190C106.4 193.4 107 197.2 108.4 200.4M111.2 189.8C111.2 193.2 110.6 196.8 109.2 200M115 189.4C115 192.4 114.4 195.6 113.2 198.4"/></g>
            <g fill="#8E765E" opacity=".28"><circle cx="103" cy="192.4" r=".34"/><circle cx="108.6" cy="196.2" r=".38"/><circle cx="112.8" cy="191.3" r=".33"/><circle cx="114.4" cy="196.8" r=".36"/></g>
            <path d="M99.8 194.8C103.6 197.5 113.8 197.5 118 194.8" :stroke="`url(#${indigoBrushId})`" stroke-width="1.9" stroke-linecap="round" fill="none" opacity=".86"/>
            <path d="M100.4 197.4C104.4 199.7 113.2 199.7 117.4 197.4" stroke="#3F6284" stroke-width=".45" stroke-linecap="round" fill="none" opacity=".42"/>
            <path d="M103.4 202.4C105.4 203.6 112.2 203.6 114.2 202.4" stroke="#8D7861" stroke-width=".45" stroke-linecap="round" fill="none" opacity=".5"/>
            <ellipse cx="108.8" cy="188.4" rx="10.8" ry="2.5" fill="#FFFEF9" stroke="#A48E76" stroke-width=".5"/>
            <ellipse cx="108.8" cy="188.5" rx="9.2" ry="1.95" :fill="`url(#${coffeeId})`"/>
            <path d="M102.4 187.9C105 189.2 111.2 189.4 115 188.1" stroke="#C48E58" stroke-width=".55" opacity=".5" stroke-linecap="round" fill="none"/>
            <path d="M104.2 187.4C106.2 186.9 109.6 186.9 112.2 187.5" stroke="#E3B27C" stroke-width=".45" opacity=".55" stroke-linecap="round" fill="none"/>
            <path d="M99.2 187.9C100.8 186.8 103.4 186.3 106 186.2" stroke="#FFFFFF" stroke-width=".8" opacity=".8" stroke-linecap="round" fill="none"/>
            <circle cx="113.1" cy="188.1" r=".32" fill="#FFFFFF" opacity=".8"/>

            <g class="scene-steam" stroke-linecap="round" fill="none">
              <path d="M105.4 185.2C103.4 181.8 106.2 179.4 106 176.2 105.8 174 104.4 172.6 103.6 171.4" stroke="#B8A88F" stroke-width="1.6" opacity=".3"/>
              <path d="M105.4 185.2C103.4 181.8 106.2 179.4 106 176.2 105.8 174 104.4 172.6 103.6 171.4" stroke="#FFFFFF" stroke-width=".9" opacity=".9"/>
              <path d="M111.8 185C110.2 182.2 112.4 179.8 112.4 177.4 112.4 175.6 111.4 174.4 110.6 173.6" stroke="#B8A88F" stroke-width="1.4" opacity=".26"/>
              <path d="M111.8 185C110.2 182.2 112.4 179.8 112.4 177.4 112.4 175.6 111.4 174.4 110.6 173.6" stroke="#FFFFFF" stroke-width=".8" opacity=".82"/>
            </g>
          </g>

          <!-- 染付白磁招き猫 -->
          <g transform="translate(60.8 205.4) scale(.98)">
            <ellipse cx="0" cy="1.8" rx="14.2" ry="2.6" fill="#12263A" opacity=".42" :filter="`url(#${tinyBlurId})`"/>
            <!-- 尾巴 -->
            <g fill="none" stroke-linecap="round">
              <path d="M-8.2-4.6C-12.8-3.8-16.2-6.8-16.4-10.6-16.5-13.2-14.8-14.8-13-14.4" stroke="#9A8570" stroke-width="5.2" opacity=".55"/>
              <path d="M-8.2-4.6C-12.8-3.8-16.2-6.8-16.4-10.6-16.5-13.2-14.8-14.8-13-14.4" :stroke="`url(#${nkBodyId})`" stroke-width="4.1"/>
              <path d="M-11.8-6.4C-14-7-15.4-8.8-15.6-10.8" stroke="#FFFFFF" stroke-width=".8" opacity=".8"/>
            </g>
            <!-- 身体 -->
            <path d="M-9.4-.6C-10.4-5.6-9.6-10.4-6.4-13.4-4.7-14.9-2.4-15.6 0-15.6 2.4-15.6 4.7-14.9 6.4-13.4 9.6-10.4 10.4-5.6 9.4-.6 6 1.2-6 1.2-9.4-.6Z" :fill="`url(#${nkBodyId})`" stroke="#8E7A64" stroke-width=".45" stroke-opacity=".7"/>
            <path d="M6.4-13.4C9.6-10.4 10.4-5.6 9.4-.6 8.6-1.4 8-2.8 7.8-4.6 8.2-7.8 7.8-10.8 6.4-13.4Z" fill="#C3AF96" opacity=".5"/>
            <path d="M-8-4.2C-8.6-7.6-7.8-10.6-5.6-12.8" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity=".85" stroke-linecap="round"/>
            <path d="M-6.6-14.2C-2.8-12.8 2.8-12.8 6.6-14.2" fill="none" stroke="#D6C7B2" stroke-width=".5" opacity=".6"/>
            <!-- 举起的右爪 -->
            <g>
              <path d="M6.4-11.8C10.4-14.6 12.6-19.6 13-25.4" fill="none" stroke="#93806B" stroke-width="6.2" stroke-linecap="round" opacity=".55"/>
              <path d="M6.4-11.8C10.4-14.6 12.6-19.6 13-25.4" fill="none" :stroke="`url(#${nkBodyId})`" stroke-width="4.9" stroke-linecap="round"/>
              <path d="M8-12.6C10.8-15 12.4-18.4 12.9-21.8" fill="none" stroke="#FFFFFF" stroke-width=".9" opacity=".85" stroke-linecap="round"/>
              <ellipse cx="13.4" cy="-29.6" rx="3.7" ry="4.3" transform="rotate(8 13.4 -29.6)" :fill="`url(#${nkBodyId})`" stroke="#8E7A64" stroke-width=".45" stroke-opacity=".7"/>
              <g fill="#E2A096" opacity=".68">
                <ellipse cx="12.4" cy="-27.6" rx="1.4" ry="1.1" transform="rotate(8 12.4 -27.6)"/>
                <circle cx="10.9" cy="-31.6" r=".58"/><circle cx="13.2" cy="-32.4" r=".58"/><circle cx="15.3" cy="-31.4" r=".58"/>
              </g>
            </g>
            <!-- 红项圈与金铃 -->
            <path d="M-7-17.4C-4-15.6 4-15.6 7-17.4L7.7-14.6C4.2-12.6-4.2-12.6-7.7-14.6Z" :fill="`url(#${nkCollarId})`" stroke="#852C22" stroke-width=".3" stroke-linejoin="round"/>
            <path d="M-5.6-16.4C-2.6-15 2.6-15 5.6-16.4" stroke="#F4A28A" stroke-width=".4" opacity=".55" fill="none" stroke-linecap="round"/>
            <circle cx="0" cy="-13.3" r="2.6" :fill="`url(#${nkGoldId})`" stroke="#8D672C" stroke-width=".35"/>
            <path d="M-2.1-12.5Q0-11.4 2.1-12.5M0-12.8V-11" stroke="#8D672C" stroke-width=".32" stroke-linecap="round" fill="none"/>
            <circle cx="-.8" cy="-14.1" r=".45" fill="#FFF6D8" opacity=".9"/>
            <!-- 小判 -->
            <g transform="rotate(-6 -1 -6.8)">
              <ellipse cx="-1" cy="-6.8" rx="5.2" ry="6.7" :fill="`url(#${nkKobanId})`" stroke="#9B7334" stroke-width=".4"/>
              <ellipse cx="-1" cy="-6.8" rx="4" ry="5.5" fill="none" stroke="#B58941" stroke-width=".32" opacity=".8"/>
              <text x="-1" y="-4.5" text-anchor="middle" font-size="5.2" font-weight="700" fill="#7C5220" opacity=".9" font-family="'Songti SC','STSong',serif">福</text>
              <path d="M-3.6-9.6C-3-11-1.8-11.8-.4-12" stroke="#FFF5CF" stroke-width=".55" opacity=".75" stroke-linecap="round" fill="none"/>
            </g>
            <!-- 抱小判的左爪 -->
            <ellipse cx="-6.3" cy="-6.4" rx="3" ry="2.5" transform="rotate(-16 -6.3 -6.4)" :fill="`url(#${nkBodyId})`" stroke="#8E7A64" stroke-width=".42" stroke-opacity=".7"/>
            <path d="M-7.2-7.4l1.4.4M-7.4-6l1.4.4" stroke="#B3A08A" stroke-width=".3" stroke-linecap="round" opacity=".8"/>
            <!-- 头部 -->
            <g transform="rotate(-2 0 -24.2)">
              <path d="M-10-29.4C-11.2-32.8-12-36-12.2-38.4c-.1-1 .9-1.5 1.8-.9L-4.2-33.6Z" :fill="`url(#${nkBodyId})`" stroke="#8E7A64" stroke-width=".45" stroke-linejoin="round" stroke-opacity=".7"/>
              <path d="M10-29.4C11.2-32.8 12-36 12.2-38.4c.1-1-.9-1.5-1.8-.9L4.2-33.6Z" :fill="`url(#${nkInkId})`" stroke="#2F4C6A" stroke-width=".4" stroke-linejoin="round" stroke-opacity=".7"/>
              <path d="M-10.2-31-10.8-36.2-6.6-33.4Z" fill="#E8A79C" opacity=".85"/>
              <path d="M10.2-31 10.8-36.2 6.6-33.4Z" fill="#E8A79C" opacity=".72"/>
              <path d="M0-33.8C5.8-33.8 10.2-30 10.8-24.8 11.2-20.2 7-15.8 0-15.8-7-15.8-11.2-20.2-10.8-24.8-10.2-30-5.8-33.8 0-33.8Z" :fill="`url(#${nkBodyId})`" stroke="#8E7A64" stroke-width=".45" stroke-opacity=".7"/>
              <g :clip-path="`url(#${nkHeadClipId})`">
                <path d="M2.6-33.8C8-33.4 11-28.6 10.8-22.4 9.2-26.4 6.8-28.8 4-29.8 2.4-31.2 1.8-32.6 2.6-33.8Z" :fill="`url(#${nkInkId})`"/>
                <path d="M-10.8-20.4C-8.4-17.4-4.6-15.8 0-15.8 4.6-15.8 8.4-17.4 10.8-20.4 8-17 4.6-16.8 0-16.8-4.6-16.8-8-17-10.8-20.4Z" fill="#C3AF96" opacity=".34"/>
              </g>
              <!-- 眼 -->
              <path d="M-5.9-25.4C-5-26.5-3.2-26.5-2.3-25.4-3.2-24.4-5-24.4-5.9-25.4Z" fill="#352D28"/>
              <path d="M2.3-25.4C3.2-26.5 5-26.5 5.9-25.4 5-24.4 3.2-24.4 2.3-25.4Z" fill="#352D28"/>
              <ellipse cx="-4.1" cy="-25.2" rx="1.05" ry=".72" fill="#C99A4C" opacity=".62"/>
              <ellipse cx="4.1" cy="-25.2" rx="1.05" ry=".72" fill="#C99A4C" opacity=".62"/>
              <circle cx="-4.5" cy="-25.8" r=".34" fill="#FFF8E6" opacity=".9"/>
              <circle cx="3.7" cy="-25.8" r=".34" fill="#FFF8E6" opacity=".9"/>
              <!-- 鼻口 -->
              <path d="M-.7-22.9H.7L0-21.7Z" fill="#CE8A7E" stroke="#A15A50" stroke-width=".18" stroke-linejoin="round"/>
              <path d="M0-21.7C-.5-20.5-1.8-20.1-2.7-20.9M0-21.7C.5-20.5 1.8-20.1 2.7-20.9" stroke="#6F5A49" stroke-width=".45" stroke-linecap="round" fill="none"/>
              <path d="M-6.6-22.4-11.4-23.1M-6.4-21.1-11-20.5M6.6-22.4 11.4-23.1M6.4-21.1 11-20.5" stroke="#9B8975" stroke-width=".28" opacity=".7" stroke-linecap="round"/>
              <ellipse cx="-7.2" cy="-21.6" rx="1.9" ry="1.1" fill="#E8A095" opacity=".34"/>
              <ellipse cx="7.2" cy="-21.6" rx="1.9" ry="1.1" fill="#E8A095" opacity=".34"/>
              <circle cx="0" cy="-29.8" r=".5" fill="#D9B36A" opacity=".85"/>
              <path d="M-6.4-30.4C-4.4-32.1-1.8-32.8.8-32.8" stroke="#FFFFFF" stroke-width="1.05" opacity=".85" stroke-linecap="round" fill="none"/>
            </g>
          </g>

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
          <button class="hotspot hs-fortune" type="button" title="今日猫签 · 拆开今天的小小鼓励" @click="choose('fortune')">
            <svg class="hs-art" viewBox="0 0 84 84" fill="none" aria-hidden="true">
              <defs>
                <linearGradient :id="oClothId" x1="14" y1="69" x2="72" y2="80" gradientUnits="userSpaceOnUse"><stop stop-color="#6485A5"/><stop offset=".45" stop-color="#3E5D7C"/><stop offset="1" stop-color="#223B55"/></linearGradient>
                <linearGradient :id="oLacquerId" x1="22" y1="30" x2="43" y2="72" gradientUnits="userSpaceOnUse"><stop stop-color="#E0684F"/><stop offset=".3" stop-color="#C64534"/><stop offset=".68" stop-color="#A93226"/><stop offset="1" stop-color="#7E2219"/></linearGradient>
                <linearGradient :id="oStickId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F2D8A8"/><stop offset=".6" stop-color="#DDBB84"/><stop offset="1" stop-color="#B98F58"/></linearGradient>
                <linearGradient :id="oPaperId" x1="46" y1="28" x2="64" y2="74" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFEFA"/><stop offset=".55" stop-color="#FBF4E4"/><stop offset="1" stop-color="#EBDFC7"/></linearGradient>
                <linearGradient :id="oGoldId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFEFB8"/><stop offset=".55" stop-color="#E7B95C"/><stop offset="1" stop-color="#B38032"/></linearGradient>
                <linearGradient :id="oRedId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#DB6B52"/><stop offset=".55" stop-color="#C24837"/><stop offset="1" stop-color="#9B3025"/></linearGradient>
              </defs>
              <ellipse cx="42" cy="78.4" rx="30" ry="3.4" fill="#2B1A10" opacity=".17"/>
              <!-- 藍染敷布 -->
              <g>
                <path d="M11.8 72.2C24 69.4 60 69.4 72.2 72.2L70 77.4C58 80 26 80 14 77.4Z" :fill="`url(#${oClothId})`" stroke="#1D334A" stroke-width=".5"/>
                <path d="M16.2 72.3C26 70.5 58 70.5 67.8 72.3" stroke="#C4D7E6" stroke-width=".5" opacity=".36" stroke-linecap="round"/>
                <path d="M14.4 75.8C26 77.6 58 77.6 69.6 75.8" stroke="#152A40" stroke-width=".5" opacity=".42" stroke-linecap="round"/>
                <path d="M17.8 73.6C28 72.4 56 72.4 66.2 73.6" stroke="#F0E2C9" stroke-width=".45" stroke-dasharray="1.4 2" opacity=".45" stroke-linecap="round"/>
                <path d="M69 75.4C70.2 76.4 70.8 77.6 70.6 78.8M70 75.2C70.8 76 71.2 76.8 71.2 77.6" stroke="#C4513D" stroke-width=".75" stroke-linecap="round"/>
              </g>
              <!-- 签筒落影 -->
              <ellipse cx="32.4" cy="72.7" rx="11" ry="2.2" fill="#1A2C40" opacity=".32"/>
              <!-- 御神签筒 -->
              <g>
                <path d="M23.4 31C22.6 44 21.8 58.4 21.2 68.6 21 72.2 25.6 73.4 32.2 73.4 38.8 73.4 43.4 72.2 43.2 68.6 42.6 58.4 41.8 44 41 31Z" :fill="`url(#${oLacquerId})`" stroke="#6F1D15" stroke-width=".55" stroke-linejoin="round"/>
                <ellipse cx="32.2" cy="31" rx="8.6" ry="2.5" fill="#35160F"/>
                <!-- 签枝 -->
                <g>
                  <g transform="translate(28.2 33.6) rotate(-12)">
                    <rect x="-1.1" y="-16.2" width="2.2" height="16.6" rx="1.1" :fill="`url(#${oStickId})`" stroke="#7C5B38" stroke-width=".35"/>
                    <rect x="-1.1" y="-16.2" width="2.2" height="2.8" rx="1.1" fill="#C24532"/>
                    <path d="M-.6-11.4h1.2M-.6-9.6h1.2" stroke="#6E5133" stroke-width=".32" opacity=".55" stroke-linecap="round"/>
                  </g>
                  <g transform="translate(37.8 33.6) rotate(9)">
                    <rect x="-1.1" y="-15" width="2.2" height="15.4" rx="1.1" :fill="`url(#${oStickId})`" stroke="#7C5B38" stroke-width=".35"/>
                    <rect x="-1.1" y="-15" width="2.2" height="2.8" rx="1.1" fill="#C24532"/>
                    <path d="M-.6-10.2h1.2M-.6-8.4h1.2" stroke="#6E5133" stroke-width=".32" opacity=".55" stroke-linecap="round"/>
                  </g>
                  <g transform="translate(30.6 33.6) rotate(-6.5)">
                    <rect x="-1.1" y="-20.4" width="2.2" height="20.8" rx="1.1" :fill="`url(#${oStickId})`" stroke="#7C5B38" stroke-width=".35"/>
                    <rect x="-1.1" y="-20.4" width="2.2" height="2.8" rx="1.1" fill="#C24532"/>
                    <path d="M-.6-15.6h1.2M-.6-13.8h1.2" stroke="#6E5133" stroke-width=".32" opacity=".55" stroke-linecap="round"/>
                  </g>
                  <g transform="translate(35.4 33.6) rotate(3.5)">
                    <rect x="-1.1" y="-19" width="2.2" height="19.4" rx="1.1" :fill="`url(#${oStickId})`" stroke="#7C5B38" stroke-width=".35"/>
                    <rect x="-1.1" y="-19" width="2.2" height="2.8" rx="1.1" fill="#C24532"/>
                    <path d="M-.6-14.2h1.2M-.6-12.4h1.2" stroke="#6E5133" stroke-width=".32" opacity=".55" stroke-linecap="round"/>
                  </g>
                  <g transform="translate(33 33.6) rotate(-1.5)">
                    <rect x="-1.1" y="-22.6" width="2.2" height="23" rx="1.1" :fill="`url(#${oStickId})`" stroke="#7C5B38" stroke-width=".35"/>
                    <rect x="-1.1" y="-22.6" width="2.2" height="2.8" rx="1.1" fill="#C24532"/>
                    <path d="M-.6-17.8h1.2M-.6-16h1.2" stroke="#6E5133" stroke-width=".32" opacity=".55" stroke-linecap="round"/>
                    <path d="M-.4-13V-3" stroke="#FFF4DC" stroke-width=".5" opacity=".55" stroke-linecap="round"/>
                  </g>
                </g>
                <ellipse cx="32.2" cy="31" rx="8.9" ry="2.65" fill="none" :stroke="`url(#${oGoldId})`" stroke-width="1.5"/>
                <path d="M23.5 31.7A8.7 2.5 0 0 0 40.9 31.7" fill="none" stroke="#FFE9AE" stroke-width=".55" opacity=".8" stroke-linecap="round"/>
                <!-- 筒身 facets & 金箍 -->
                <path d="M27.4 33.4C26.8 46 26.2 60 26 72.4M37 33.4C37.6 46 38.2 60 38.4 72.4" stroke="#6E1D14" stroke-width=".55" opacity=".45" fill="none"/>
                <path d="M24.9 35.4C24.5 45 24 55 23.6 63" stroke="#F6B39C" stroke-width=".8" opacity=".5" stroke-linecap="round" fill="none"/>
                <path d="M23 37.4C26 40.4 38.4 40.4 41.4 37.4L41.3 40.2C38.2 43 26.2 43 23.1 40.2Z" :fill="`url(#${oGoldId})`" stroke="#9A7234" stroke-width=".3" stroke-linejoin="round"/>
                <path d="M24.6 38.5C27.4 40.5 37 40.5 39.8 38.5" stroke="#FFF2C8" stroke-width=".42" opacity=".7" stroke-linecap="round" fill="none"/>
                <path d="M21.8 64.6C26 67.4 38.4 67.4 42.6 64.6L42.4 68C38 70.8 26.4 70.8 22 68Z" :fill="`url(#${oGoldId})`" stroke="#9A7234" stroke-width=".3" stroke-linejoin="round"/>
                <path d="M23.6 65.8C27.6 68.2 36.8 68.2 40.8 65.8" stroke="#FFF2C8" stroke-width=".42" opacity=".65" stroke-linecap="round" fill="none"/>
                <!-- 金线猫爪纹 -->
                <g transform="translate(32.2 53.2)" opacity=".88">
                  <circle r="3.9" fill="none" stroke="#F0CB7E" stroke-width=".45"/>
                  <ellipse cx="0" cy=".8" rx="1.5" ry="1.15" fill="#F0CB7E"/>
                  <circle cx="-2" cy="-1.3" r=".55" fill="#F0CB7E"/><circle cx="-.7" cy="-2.2" r=".55" fill="#F0CB7E"/><circle cx=".7" cy="-2.2" r=".55" fill="#F0CB7E"/><circle cx="2" cy="-1.3" r=".55" fill="#F0CB7E"/>
                </g>
                <path d="M23.8 71.2C27.4 72.8 37 72.8 40.6 71.2" stroke="#5E1811" stroke-width=".5" opacity=".35" fill="none" stroke-linecap="round"/>
              </g>
              <!-- 御神签 -->
              <ellipse cx="56" cy="73.6" rx="10.4" ry="1.9" fill="#1A2C40" opacity=".28"/>
              <g transform="rotate(4 55.4 52)">
                <rect x="46.6" y="29.4" width="19" height="44.6" rx="1.8" fill="#2B1A10" opacity=".14"/>
                <rect x="45.6" y="28.6" width="19" height="44.6" rx="1.8" :fill="`url(#${oPaperId})`" stroke="#C4B598" stroke-width=".65"/>
                <path d="M63.6 30.4V71.6" stroke="#E4D7BC" stroke-width=".5" opacity=".8"/>
                <rect x="48" y="30.8" width="14.2" height="39.6" rx=".7" fill="none" stroke="#C4513D" stroke-width=".5" opacity=".72"/>
                <rect x="49.1" y="31.9" width="12" height="37.4" rx=".5" fill="none" stroke="#D9B56C" stroke-width=".32" opacity=".65"/>
                <text x="55.1" y="42.8" text-anchor="middle" font-family="'Songti SC','STSong',serif" font-size="10.4" font-weight="700" fill="#B5412F">大</text>
                <text x="55.1" y="53.8" text-anchor="middle" font-family="'Songti SC','STSong',serif" font-size="10.4" font-weight="700" fill="#B5412F">吉</text>
                <path d="M51.6 56.8H58.6" stroke="#D9B56C" stroke-width=".4" opacity=".85" stroke-linecap="round"/>
                <!-- 朱印猫爪 -->
                <g transform="translate(55.1 64.8)">
                  <circle r="4" fill="#C4513D" stroke="#9B3527" stroke-width=".35"/>
                  <circle r="3.4" fill="none" stroke="#F7D9C4" stroke-width=".3" opacity=".5"/>
                  <ellipse cx="0" cy="1.3" rx="1.6" ry="1.2" fill="#FBF3E2"/>
                  <circle cx="-1.9" cy="-.3" r=".58" fill="#FBF3E2"/><circle cx="-.65" cy="-1.3" r=".58" fill="#FBF3E2"/><circle cx=".65" cy="-1.3" r=".58" fill="#FBF3E2"/><circle cx="1.9" cy="-.3" r=".58" fill="#FBF3E2"/>
                </g>
                <path d="M48.6 34.4h2.4M48.6 70.2h1.6" stroke="#D8CCB4" stroke-width=".28" opacity=".5" stroke-linecap="round"/>
              </g>
              <!-- 水引结 -->
              <g transform="translate(55.1 26.8)">
                <path d="M0 .4C-2.6-2.2-4.8-1-4 1.2-3.4 2.8-1.4 2.2 0 .8" fill="none" stroke="#C4513D" stroke-width="1.15" stroke-linecap="round"/>
                <path d="M0 .4C2.6-2.2 4.8-1 4 1.2 3.4 2.8 1.4 2.2 0 .8" fill="none" stroke="#C4513D" stroke-width="1.15" stroke-linecap="round"/>
                <path d="M-1.8 0C-.8-.4 .8-.4 1.8 0" stroke="#F0A189" stroke-width=".35" opacity=".7" fill="none" stroke-linecap="round"/>
                <path d="M0 1.2C-.8 3.4-2 4.6-3.4 5.4M0 1.2C.8 3.4 2 4.6 3.4 5.4" stroke="#C4513D" stroke-width="1" stroke-linecap="round" fill="none"/>
                <circle r="1.1" :fill="`url(#${oRedId})`" stroke="#8E2E22" stroke-width=".35"/>
                <circle cx="-.35" cy="-.35" r=".35" fill="#F7B09A" opacity=".8"/>
              </g>
            </svg>
            <span class="hs-tag tag-a"><PawPrintIcon :size="9" aria-hidden="true" />今日猫签</span>
          </button>

          <button class="hotspot hs-weather" type="button" title="猫爪气象 · 猫猫替你看今天和明天的天气还有穿什么" @click="choose('weather')">
            <svg class="hs-art" viewBox="0 0 84 84" fill="none" aria-hidden="true">
              <defs>
                <linearGradient :id="wDollId" x1="34" y1="18" x2="58" y2="73" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFEFA"/><stop offset=".5" stop-color="#F8F1E5"/><stop offset="1" stop-color="#DACFBD"/></linearGradient>
                <linearGradient :id="wBambooId" x1="82" y1="8" x2="6" y2="20" gradientUnits="userSpaceOnUse"><stop stop-color="#B99A66"/><stop offset=".5" stop-color="#987A4C"/><stop offset="1" stop-color="#755A37"/></linearGradient>
                <linearGradient :id="wLeafId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#75956F"/><stop offset=".55" stop-color="#4F7158"/><stop offset="1" stop-color="#36513F"/></linearGradient>
                <radialGradient :id="wSunId" cx=".36" cy=".32" r=".78"><stop stop-color="#FFF5CC"/><stop offset=".45" stop-color="#F0C56B"/><stop offset="1" stop-color="#C48B36"/></radialGradient>
                <linearGradient :id="wCloudId" x1="60" y1="42" x2="82" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#7C99B5"/><stop offset=".5" stop-color="#4A6988"/><stop offset="1" stop-color="#2C4865"/></linearGradient>
                <linearGradient :id="wRibbonId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#DB6B52"/><stop offset=".55" stop-color="#C24837"/><stop offset="1" stop-color="#9B3025"/></linearGradient>
              </defs>
              <!-- 竹枝 -->
              <path d="M82.4 10.6C71 7.6 60 10.4 50.4 13.6 39 17.2 23 13 5.6 18.4" stroke="#5B452B" stroke-width="3.8" stroke-linecap="round" fill="none"/>
              <path d="M82.4 10.6C71 7.6 60 10.4 50.4 13.6 39 17.2 23 13 5.6 18.4" :stroke="`url(#${wBambooId})`" stroke-width="2.7" stroke-linecap="round" fill="none"/>
              <path d="M78 9.4C68 8 59 10 50 12.8" stroke="#E3CDA0" stroke-width=".6" opacity=".6" stroke-linecap="round" fill="none"/>
              <path d="M62.4 9.8l-.8 5.4M29.4 14.2l-.6 5.2" stroke="#6C512F" stroke-width=".6" opacity=".55" stroke-linecap="round"/>
              <g :fill="`url(#${wLeafId})`" stroke="#2F4A3B" stroke-width=".4" stroke-linejoin="round">
                <path d="M15.6 14.6C19.4 10.4 25 8.6 30 9.8 26.6 14 20.8 16.2 15.6 14.6Z"/>
                <path d="M10.8 19.2C16.4 18 22.4 19.8 26.4 23.4 20.4 24.2 14.4 22.8 10.8 19.2Z"/>
                <path d="M66.6 9.6C70.2 6.6 75 5.6 79 6.6 76 10 71.6 11.4 66.6 9.6Z"/>
                <path d="M59.4 13.4C63 12.4 67 13.2 69.8 15.8 65.8 16.8 61.8 16 59.4 13.4Z"/>
              </g>
              <g stroke="#C9DCB9" stroke-width=".45" opacity=".55" stroke-linecap="round" fill="none">
                <path d="M17.8 14.4C21 12 24.8 10.6 28.2 10.4M13 19.6C17 19.2 21.2 20.4 24.2 22.2M68.2 9.2C71.2 7.6 74.4 6.8 77.2 7M61.4 13.8C64 13.6 67 14.4 68.8 15.4"/>
              </g>
              <!-- 晴天娃娃挂绳 -->
              <path d="M43 14.4V19.2" stroke="#B84535" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="43" cy="14.2" r="1.2" fill="#B84535"/>
              <!-- 小太阳挂饰 -->
              <g>
                <path d="M16.2 16.6C16.6 19.4 15.8 22.6 16.2 25.8" stroke="#B84535" stroke-width="1.05" stroke-linecap="round" fill="none"/>
                <circle cx="16.2" cy="31.8" r="11" fill="#FFD27A" opacity=".2"/>
                <g stroke="#D49A42" stroke-width=".6" stroke-linecap="round" opacity=".85"><path d="M16.2 25.4v1.5M16.2 36.7v1.5M9.8 31.8h1.5M21.1 31.8h1.5M11.7 27.3l1.1 1.1M19.6 35.2l1.1 1.1M20.7 27.3l-1.1 1.1M12.8 35.2l-1.1 1.1"/></g>
                <circle cx="16.2" cy="31.8" r="4.9" :fill="`url(#${wSunId})`" stroke="#A5742E" stroke-width=".55"/>
                <circle cx="16.2" cy="31.8" r="3" fill="none" stroke="#FFF2C8" stroke-width=".45" opacity=".65"/>
                <circle cx="14.9" cy="30.5" r="1" fill="#FFF8DE" opacity=".85"/>
              </g>
              <!-- 藍染云朵挂饰 -->
              <g>
                <path d="M67.4 12.4C67.8 22 66.8 34 67.2 45.4" stroke="#7B6547" stroke-width=".9" stroke-linecap="round" fill="none"/>
                <g transform="translate(-2 0)">
                  <path d="M60.6 54C58 54 56.2 52.2 56.2 50.2 56.2 48.2 57.8 46.6 60 46.4 61 43.8 63.4 42.2 66.2 42.2 68.4 42.2 70.4 43.2 71.6 44.8 72.8 44 74.2 43.6 75.6 43.6 78.8 43.6 81.4 46 81.8 49 83.4 49.6 84.4 51 84.2 52.6 84 53.4 83.4 54 82.6 54H60.6Z" :fill="`url(#${wCloudId})`" stroke="#29445E" stroke-width=".55" stroke-linejoin="round"/>
                  <path d="M59.8 48C61.2 45.4 63.6 43.8 66.4 43.6" stroke="#BCD2E5" stroke-width=".55" opacity=".55" stroke-linecap="round" fill="none"/>
                  <path d="M58.6 51.4C61.6 50.6 64.4 51.2 67.2 50.6 70 50 73 50.4 75.8 51.4" stroke="#DCE8F1" stroke-width=".45" stroke-dasharray=".9 1.4" opacity=".75" stroke-linecap="round" fill="none"/>
                  <path d="M67 54.2V58M66.6 58l-1 3M67.4 58l.9 3" stroke="#C4513D" stroke-width=".8" stroke-linecap="round"/>
                  <g fill="#DCE8F1" opacity=".85"><circle cx="59" cy="58.6" r=".65"/><circle cx="63.2" cy="60.2" r=".55"/><circle cx="73.6" cy="59.4" r=".6"/></g>
                </g>
              </g>
              <!-- 晴天娃娃 -->
              <g>
                <path d="M40.4 20.6C40.8 18.2 42 17.4 43 17.4 44 17.4 45.2 18.2 45.6 20.6 44.4 19.8 41.6 19.8 40.4 20.6Z" :fill="`url(#${wDollId})`" stroke="#8B7D69" stroke-width=".6" stroke-linejoin="round"/>
                <path d="M41.6 18.6 42 20.2M43 17.8V20M44.4 18.6 44 20.2" stroke="#C9BEA9" stroke-width=".4" opacity=".75" stroke-linecap="round"/>
                <!-- 布身 -->
                <path d="M35.8 42.8C39.6 45.6 46.4 45.6 50.2 42.8 55.2 48 59.8 56.6 61.4 64.6 62.2 68.6 60.6 71.6 56.6 72.4 51.4 73.4 35.6 73.4 29.4 72.4 25.4 71.6 23.8 68.6 24.6 64.6 26.2 56.6 30.8 48 35.8 42.8Z" :fill="`url(#${wDollId})`" stroke="#8B7D69" stroke-width=".65" stroke-linejoin="round"/>
                <path d="M50.2 45.8C54 51 57 58 58.8 66 59.2 68.4 58.8 69.8 57.6 70.6 55.4 71.6 53 72 50.6 72.2 52.6 65.4 52 56.8 47.6 47.8 48.6 47 49.6 46.4 50.2 45.8Z" fill="#CFC4B1" opacity=".4"/>
                <g stroke="#C9BEA9" stroke-width=".8" opacity=".75" fill="none" stroke-linecap="round"><path d="M38.6 48.6C35.8 55.4 33.6 62.8 33 69M43 49.2V71.4M47.4 48.6C50.2 55.4 52.4 62.8 53 69"/></g>
                <path d="M33.2 53C31 59 29.6 65 29.4 69.6" stroke="#FFFFFF" stroke-width="1.3" opacity=".8" stroke-linecap="round" fill="none"/>
                <!-- 藍染猫爪印 -->
                <g fill="#4E6A86" transform="translate(52.8 62.6) rotate(-4)" opacity=".88">
                  <ellipse cx="0" cy="1.9" rx="2.5" ry="2"/>
                  <circle cx="-2.7" cy="-.5" r=".85"/><circle cx="-1.1" cy="-1.6" r=".85"/><circle cx=".8" cy="-1.6" r=".85"/><circle cx="2.4" cy="-.5" r=".85"/>
                </g>
                <path d="M27 70.4C33 73.2 53 73.2 59 70.4" stroke="#D5C9B5" stroke-width=".65" opacity=".8" fill="none"/>
                <!-- 头部 -->
                <path d="M43 19.8C50.8 19.8 56.6 25 56.6 32.2 56.6 39.6 50.9 44.6 43 44.6 35.1 44.6 29.4 39.6 29.4 32.2 29.4 25 35.2 19.8 43 19.8Z" :fill="`url(#${wDollId})`" stroke="#8B7D69" stroke-width=".65"/>
                <path d="M50.8 40.6C54.2 37.6 56.2 33.8 56.4 29.4 56.6 34.6 55.4 39 52.6 42 52 41.6 51.4 41.2 50.8 40.6Z" fill="#C9BEA9" opacity=".45"/>
                <path d="M35.4 23.8C37.6 21.8 40.2 20.6 43 20.6" stroke="#FFFFFF" stroke-width="1.5" opacity=".9" stroke-linecap="round" fill="none"/>
                <g stroke="#5E4F40" stroke-width="1" stroke-linecap="round" fill="none"><path d="M36.2 32.8C37.6 31.2 39.8 31.2 41.2 32.8M44.8 32.8C46.2 31.2 48.4 31.2 49.8 32.8"/></g>
                <path d="M36.3 32.9l-.9.7M49.7 32.9l.9.7" stroke="#5E4F40" stroke-width=".55" stroke-linecap="round"/>
                <path d="M42.5 35.2h1l-.5 1Z" fill="#D59389" opacity=".85"/>
                <path d="M43 36.2C42.4 37.4 41.3 37.8 40.2 37.1M43 36.2C43.6 37.4 44.7 37.8 45.8 37.1" stroke="#715E4D" stroke-width=".55" stroke-linecap="round" fill="none"/>
                <ellipse cx="34.6" cy="36.9" rx="2.1" ry="1.2" fill="#E9A095" opacity=".3"/>
                <ellipse cx="51.4" cy="36.9" rx="2.1" ry="1.2" fill="#E9A095" opacity=".3"/>
                <!-- 红丝带 -->
                <path d="M34.8 43.8C39.2 47.4 46.8 47.4 51.2 43.8" stroke="#C34A36" stroke-width="1.6" stroke-linecap="round" fill="none"/>
                <path d="M43 45.8C39.8 42.6 36.4 43.8 37 46.2 37.6 48.6 40.6 48.4 43 46.6Z" :fill="`url(#${wRibbonId})`" stroke="#8F2F23" stroke-width=".45" stroke-linejoin="round"/>
                <path d="M43 45.8C46.2 42.6 49.6 43.8 49 46.2 48.4 48.6 45.4 48.4 43 46.6Z" :fill="`url(#${wRibbonId})`" stroke="#8F2F23" stroke-width=".45" stroke-linejoin="round"/>
                <path d="M43 46.6C42.2 49.4 40.6 51.4 38.8 52.6M43 46.6C43.8 49.4 45.4 51.4 47.2 52.6" stroke="#B54131" stroke-width="1.15" stroke-linecap="round" fill="none"/>
                <circle cx="43" cy="46" r="1.6" :fill="`url(#${wRibbonId})`" stroke="#8F2F23" stroke-width=".4"/>
                <circle cx="42.4" cy="45.4" r=".4" fill="#F7B09A" opacity=".8"/>
              </g>
            </svg>
            <span class="hs-tag tag-c"><PawPrintIcon :size="9" aria-hidden="true" />猫爪气象</span>
          </button>

          <button class="hotspot hs-tree" type="button" title="暖冬树洞 · 心事也有暖和的落脚处" @click="choose('tree')">
            <svg class="hs-art" viewBox="0 0 56 82" fill="none" aria-hidden="true">
              <defs>
                <linearGradient :id="tPineAId" x1="16" y1="8" x2="40" y2="46" gradientUnits="userSpaceOnUse"><stop stop-color="#86A781"/><stop offset=".45" stop-color="#567C61"/><stop offset="1" stop-color="#2A4839"/></linearGradient>
                <linearGradient :id="tPineBId" x1="10" y1="30" x2="44" y2="60" gradientUnits="userSpaceOnUse"><stop stop-color="#6D9172"/><stop offset=".55" stop-color="#41644F"/><stop offset="1" stop-color="#223E31"/></linearGradient>
                <linearGradient :id="tTrunkId" x1="24" y1="52" x2="34" y2="78" gradientUnits="userSpaceOnUse"><stop stop-color="#C39462"/><stop offset=".5" stop-color="#8B5E3B"/><stop offset="1" stop-color="#523521"/></linearGradient>
                <radialGradient :id="tHollowId" cx=".5" cy=".72" r=".75"><stop stop-color="#FFF8D8"/><stop offset=".4" stop-color="#FFDC8A"/><stop offset=".8" stop-color="#EFA14E"/><stop offset="1" stop-color="#C06A2C"/></radialGradient>
                <radialGradient :id="tGlowId" cx=".5" cy=".5" r=".5"><stop stop-color="#FFD98A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
                <linearGradient :id="tSnowId" x1="0" y1="36" x2="0" y2="50" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF"/><stop offset="1" stop-color="#D2E2E8"/></linearGradient>
                <linearGradient :id="tCatId" x1="24" y1="65" x2="33" y2="75" gradientUnits="userSpaceOnUse"><stop stop-color="#57402F"/><stop offset="1" stop-color="#2B1F18"/></linearGradient>
                <radialGradient :id="tFlowerId" cx=".38" cy=".32" r=".75"><stop stop-color="#E88470"/><stop offset=".6" stop-color="#C64C3B"/><stop offset="1" stop-color="#8B2B20"/></radialGradient>
                <clipPath :id="tTopClipId"><path d="M28.4 9.8C23 9.8 19 13 17.8 17.2 14.6 17.8 12.2 20.2 12.6 23 13 25.8 15.8 27.4 19.6 27.2 22.4 27 25.4 26.2 28.4 26.2 31.4 26.2 34.4 27 37.2 27.2 41 27.4 43.8 25.8 44.2 23 44.6 20.2 42.2 17.8 39 17.2 37.8 13 33.8 9.8 28.4 9.8Z"/></clipPath>
                <clipPath :id="tMidClipId"><path d="M28.4 24.2C21.4 24.2 16.2 27.8 14.4 32.6 9.4 33 4.6 36.2 5 40.2 5.4 43.8 10 45.2 15 44 19 43 23.4 41.4 28.4 41.4 33.4 41.4 37.8 43 41.8 44 46.8 45.2 51.4 43.8 51.8 40.2 52.2 36.2 47.4 33 42.4 32.6 40.6 27.8 35.4 24.2 28.4 24.2Z"/></clipPath>
                <clipPath :id="tLowClipId"><path d="M28.4 38.6C20.6 38.6 14.4 42.4 12.4 47.4 6.4 47.8 1.8 51.4 2.4 55 3 58.8 8 60 13.6 58.6 18 57.6 23 55.8 28.4 55.8 33.8 55.8 38.8 57.6 43.2 58.6 48.8 60 53.8 58.8 54.4 55 55 51.4 50.4 47.8 44.4 47.4 42.4 42.4 36.2 38.6 28.4 38.6Z"/></clipPath>
              </defs>
              <ellipse cx="28" cy="78.8" rx="22" ry="3" fill="#2B1A10" opacity=".18"/>
              <circle cx="28" cy="66" r="19" :fill="`url(#${tGlowId})`"/>
              <!-- 雪地 -->
              <ellipse cx="28" cy="78.2" rx="22.4" ry="3.6" :fill="`url(#${tSnowId})`" stroke="#BFD2D9" stroke-width=".5"/>
              <path d="M12 77.6C18 75.8 24 76.4 28 76.2 34 75.9 40 76 44.6 77.2" stroke="#FFFFFF" stroke-width=".9" opacity=".9" stroke-linecap="round" fill="none"/>
              <!-- 树干 -->
              <path d="M24.6 77C25.2 69 25.8 61 26.2 53.4L30 53C30.6 61.2 31.6 69.2 33.2 77 30.2 78.2 27 78 24.6 77Z" :fill="`url(#${tTrunkId})`" stroke="#4B2E1C" stroke-width=".6" stroke-linejoin="round"/>
              <g stroke="#4B2D1B" stroke-width=".45" opacity=".45" fill="none" stroke-linecap="round"><path d="M26.6 57.6C26.8 63 27.2 68 27.8 72.4M29.6 57C29.4 62.4 29.2 67.6 29.8 72.8"/></g>
              <!-- 树洞里的睡猫 -->
              <path d="M21.6 75.8V66C21.6 61.8 24.2 59 28 59 31.8 59 34.4 61.8 34.4 66V75.8Z" :fill="`url(#${tHollowId})`" stroke="#3A2112" stroke-width=".95" stroke-linejoin="round"/>
              <path d="M23 75.2V66.2C23 62.4 25.2 60 28 60 30.8 60 33 62.4 33 66.2V75.2" stroke="#FFF3CE" stroke-width=".5" opacity=".62" fill="none" stroke-linecap="round"/>
              <path d="M24.4 74.6C24 72 25.8 69.8 28.4 69.6 30.8 69.4 32.4 71 32.4 73.2 32.4 74.2 32 74.8 31 75H25.2C24.8 75 24.5 74.9 24.4 74.6Z" :fill="`url(#${tCatId})`"/>
              <path d="M23.4 67.6 23 64.8 25.4 66.2ZM27.6 67.2 29 64.8 29.6 67.8Z" fill="#3E2B20"/>
              <circle cx="25.6" cy="68.8" r="2.9" fill="#3E2B20"/>
              <path d="M25.8 68.6q.8-.8 1.6 0" stroke="#FFE4A6" stroke-width=".5" stroke-linecap="round" fill="none" opacity=".9"/>
              <path d="M31.8 72.6C33.8 72.4 34.4 73.8 33.4 74.8" stroke="#3E2B20" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M30.6 70.6C31.8 71.4 32.4 72.6 32.4 74" stroke="#E8B273" stroke-width=".5" opacity=".55" stroke-linecap="round" fill="none"/>
              <!-- 三层松枝 -->
              <path d="M28.4 9.8C23 9.8 19 13 17.8 17.2 14.6 17.8 12.2 20.2 12.6 23 13 25.8 15.8 27.4 19.6 27.2 22.4 27 25.4 26.2 28.4 26.2 31.4 26.2 34.4 27 37.2 27.2 41 27.4 43.8 25.8 44.2 23 44.6 20.2 42.2 17.8 39 17.2 37.8 13 33.8 9.8 28.4 9.8Z" :fill="`url(#${tPineAId})`" stroke="#21382C" stroke-width=".55" stroke-linejoin="round"/>
              <path d="M28.4 24.2C21.4 24.2 16.2 27.8 14.4 32.6 9.4 33 4.6 36.2 5 40.2 5.4 43.8 10 45.2 15 44 19 43 23.4 41.4 28.4 41.4 33.4 41.4 37.8 43 41.8 44 46.8 45.2 51.4 43.8 51.8 40.2 52.2 36.2 47.4 33 42.4 32.6 40.6 27.8 35.4 24.2 28.4 24.2Z" :fill="`url(#${tPineBId})`" stroke="#21382C" stroke-width=".55" stroke-linejoin="round"/>
              <path d="M28.4 38.6C20.6 38.6 14.4 42.4 12.4 47.4 6.4 47.8 1.8 51.4 2.4 55 3 58.8 8 60 13.6 58.6 18 57.6 23 55.8 28.4 55.8 33.8 55.8 38.8 57.6 43.2 58.6 48.8 60 53.8 58.8 54.4 55 55 51.4 50.4 47.8 44.4 47.4 42.4 42.4 36.2 38.6 28.4 38.6Z" :fill="`url(#${tPineBId})`" stroke="#21382C" stroke-width=".55" stroke-linejoin="round"/>
              <!-- 松针 -->
              <g stroke="#B9D2B0" stroke-width=".55" opacity=".55" stroke-linecap="round" fill="none">
                <path d="M18.4 24.4q3.4-2.2 7-1.2M31 23.4q3.4-1 6.4.6M12.4 39.8q3.8-2 7.6-.8M34.6 38.8q3.8-1 7.2.6M7.4 54.6q4.4-2.4 8.8-1M36 53.6q4.2-1.4 8.4.2"/>
                <path d="M16.8 21.4l-1.6-2.2M21.4 19.2l-.6-2.6M35 19.6l.8-2.6M40.4 22l1.8-2M8.8 37.4l-2.2-1.4M13.8 34.6l-1-2.4M43.2 34.2l1.2-2.2M47.2 37.2l2.2-1.2M5.8 51.2l-2.2-1M10.6 49l-.8-2.4M46.4 48.6l1-2.2M50.8 51.4l2-1.2"/>
              </g>
              <!-- 积雪 -->
              <g>
                <path d="M0 0H56V14.4C53 13.4 50.6 15.2 48 14.4 45.6 13.6 43.6 15.4 41 14.8 38.4 14.2 36.4 15.4 33.8 14.6 31.4 13.8 29.2 15.2 26.8 14.6 24.4 14 22.4 15.4 19.8 14.8 17.4 14.2 15.2 15.4 12.8 14.6 10.4 14 8 14.8 5.6 14.2 3.4 13.6 1.4 14.2 0 13.8Z" :fill="`url(#${tSnowId})`" :clip-path="`url(#${tTopClipId})`"/>
                <path d="M0 20H56V28.6C53 27.4 50.6 29.4 48 28.6 45.4 27.8 43.4 29.8 40.8 29.2 38.2 28.6 36.2 29.8 33.8 29 31.4 28.2 29.2 29.6 26.8 29 24.4 28.4 22.4 29.8 19.8 29.2 17.4 28.6 15.4 30 12.8 29.2 10.4 28.4 8.2 29.4 5.8 28.6 3.6 27.8 1.4 28.8 0 28.2Z" :fill="`url(#${tSnowId})`" :clip-path="`url(#${tMidClipId})`"/>
                <path d="M0 34H56V43.4C53 42.2 50.6 44.2 48 43.4 45.4 42.6 43.4 44.8 40.8 44.2 38.2 43.6 36.2 44.8 33.8 44 31.4 43.2 29.2 44.6 26.8 44 24.4 43.4 22.4 44.8 19.8 44.2 17.4 43.6 15.4 44.8 12.8 44 10.4 43.2 8.2 44.2 5.8 43.4 3.6 42.6 1.4 43.6 0 42.8Z" :fill="`url(#${tSnowId})`" :clip-path="`url(#${tLowClipId})`"/>
                <path d="M28.4 10.6C24.6 10.6 21.4 12.6 19.6 15.8M28.4 25C22.6 25 18 28 15.8 32M28.4 39.4C22 39.4 16.8 42.6 14.2 47.2M28.4 39.4C34.8 39.4 40 42.6 42.6 47.2" stroke="#FFFFFF" stroke-width=".9" opacity=".92" stroke-linecap="round" fill="none"/>
              </g>
              <!-- 针叶 -->
              <g stroke="#AED0B1" stroke-width=".55" opacity=".58" stroke-linecap="round" fill="none">
                <path d="M7.4 41.6l-2.2 1.3M10.8 42.4l-1.3 2M44.2 42.2l1.5 1.7M48.4 41.2l2.2 1M5 56.2l-1.8 1.7M9.2 57.2l-.9 2.1M46.8 57.4l1.1 2.1M50.8 56.2l1.8 1.5M15.6 25.8l-.8 1.8M40.8 25.4l.9 1.8"/>
              </g>
              <g fill="#FFFFFF" opacity=".92"><circle cx="11.8" cy="33.6" r=".7"/><circle cx="45.4" cy="33.6" r=".7"/><circle cx="7.6" cy="49.4" r=".75"/><circle cx="48.8" cy="49.2" r=".75"/><circle cx="45.6" cy="18.6" r=".6"/><circle cx="11.8" cy="19.4" r=".55"/></g>
              <!-- 雪地山茶 -->
              <g transform="translate(43 70.6)">
                <ellipse cx="1.2" cy="4" rx="5.2" ry="1.7" fill="#C7D9D5" opacity=".55"/>
                <ellipse cx="-3" cy="2" rx="3.8" ry="1.7" transform="rotate(-28 -3 2)" fill="#52755D" stroke="#365445" stroke-width=".35"/>
                <ellipse cx="2.2" cy="2.4" rx="3.4" ry="1.5" transform="rotate(32 2.2 2.4)" fill="#5E8166" stroke="#365445" stroke-width=".35"/>
                <g :fill="`url(#${tFlowerId})`" stroke="#8B2B20" stroke-width=".3">
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="2.2"/>
                  <ellipse cx="2.2" cy="-0.9" rx="1.8" ry="2.2" transform="rotate(72 2.2 -.9)"/>
                  <ellipse cx="1.4" cy="1.8" rx="1.8" ry="2.2" transform="rotate(144 1.4 1.8)"/>
                  <ellipse cx="-1.4" cy="1.8" rx="1.8" ry="2.2" transform="rotate(216 -1.4 1.8)"/>
                  <ellipse cx="-2.2" cy="-0.9" rx="1.8" ry="2.2" transform="rotate(288 -2.2 -.9)"/>
                </g>
                <circle r="1.15" fill="#F1C863" stroke="#A98035" stroke-width=".3"/>
                <circle cx="-.4" cy="-.4" r=".35" fill="#FFF3CB"/>
              </g>
              <ellipse cx="28" cy="77.6" rx="11" ry="2" fill="#FFD98A" opacity=".32"/>
            </svg>
            <span class="hs-tag tag-d"><PawPrintIcon :size="9" aria-hidden="true" />暖冬树洞</span>
          </button>

          <button class="hotspot hs-play" type="button" title="和猫玩 · 让小猫光标陪你玩一会儿" @click="choose('play')">
            <svg class="hs-art" viewBox="0 0 84 84" fill="none" aria-hidden="true">
              <defs>
                <radialGradient :id="pBallId" cx=".36" cy=".3" r=".82"><stop stop-color="#FFFBEF"/><stop offset=".55" stop-color="#F1E1C3"/><stop offset="1" stop-color="#C9A978"/></radialGradient>
                <linearGradient :id="pIndigoId" x1="24" y1="22" x2="70" y2="64" gradientUnits="userSpaceOnUse"><stop stop-color="#6485A5"/><stop offset=".5" stop-color="#3E5E7E"/><stop offset="1" stop-color="#26435F"/></linearGradient>
                <linearGradient :id="pRedId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#DB6B52"/><stop offset=".55" stop-color="#C24837"/><stop offset="1" stop-color="#9B3025"/></linearGradient>
                <linearGradient :id="pGoldId" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFEFB8"/><stop offset=".55" stop-color="#E7B95C"/><stop offset="1" stop-color="#B38032"/></linearGradient>
                <linearGradient :id="pPawId" x1="10" y1="44" x2="34" y2="74" gradientUnits="userSpaceOnUse"><stop stop-color="#4A4347"/><stop offset=".5" stop-color="#2E292C"/><stop offset="1" stop-color="#1B1719"/></linearGradient>
                <radialGradient :id="pPadId" cx=".4" cy=".35" r=".8"><stop stop-color="#D9A39C"/><stop offset="1" stop-color="#AC6F6B"/></radialGradient>
                <clipPath :id="pClipId"><circle cx="47.5" cy="42" r="22.6"/></clipPath>
                <radialGradient :id="pShadeId" cx=".38" cy=".34" r=".72"><stop offset=".48" stop-color="#4A331C" stop-opacity="0"/><stop offset=".84" stop-color="#4A331C" stop-opacity=".2"/><stop offset="1" stop-color="#3A2814" stop-opacity=".46"/></radialGradient>
              </defs>
              <ellipse cx="43" cy="77.8" rx="27" ry="3.2" fill="#2B1A10" opacity=".17"/>
              <!-- 手鞠球 -->
              <circle cx="47.5" cy="42" r="22.6" :fill="`url(#${pBallId})`" stroke="#6B563C" stroke-width="1.05"/>
              <g :clip-path="`url(#${pClipId})`">
                <!-- 底纹 -->
                <g stroke="#D7C29E" stroke-width=".45" opacity=".5" fill="none">
                  <path d="M25.6 33.4Q47.5 23.4 69.4 33.4M24.6 43.4Q47.5 51.6 70.4 43.4M26 53.6Q47.5 62.6 69 53.6M37 20.2Q29 42 39.6 62.6M47.5 19V65M58 20.2Q66 42 55.4 62.6"/>
                </g>
                <!-- 藍染带 -->
                <path d="M40.6 19.4C36.6 33.4 36.6 50.6 40.6 64.6H54.4C58.4 50.6 58.4 33.4 54.4 19.4Z" :fill="`url(#${pIndigoId})`"/>
                <path d="M24.2 37.8C33.8 34.4 61.2 34.4 70.8 37.8V46.2C61.2 49.6 33.8 49.6 24.2 46.2Z" :fill="`url(#${pIndigoId})`" opacity=".96"/>
                <path d="M25.4 38.2C34.6 35 60.4 35 69.6 38.2M25.4 45.8C34.6 49 60.4 49 69.6 45.8M41 20.6C37.6 33.6 37.6 50.4 41 63.4M54 20.6C57.4 33.6 57.4 50.4 54 63.4" stroke="#22405C" stroke-width=".65" opacity=".6" fill="none"/>
                <!-- 米白刺绣 -->
                <path d="M25.8 41.4C34.8 44.6 60.2 44.6 69.2 41.4" stroke="#F6EAD2" stroke-width="1" stroke-dasharray="2.2 2" fill="none" opacity=".92" stroke-linecap="round"/>
                <path d="M47.5 20.6V63.4" stroke="#F6EAD2" stroke-width="1" stroke-dasharray="2.2 2" fill="none" opacity=".92" stroke-linecap="round"/>
                <path d="M29 31.4Q47.5 24.4 66 31.4M29 52.8Q47.5 59.8 66 52.8" stroke="#F2E4C8" stroke-width=".55" stroke-dasharray="1.2 1.8" fill="none" opacity=".7" stroke-linecap="round"/>
                <!-- 红梅与金结 -->
                <g fill="#C4513D" stroke="#8F3528" stroke-width=".35">
                  <path d="M31.6 41.4l2.6-2.4 2.6 2.4-2.6 2.4Z"/>
                  <path d="M58.2 41.4l2.6-2.4 2.6 2.4-2.6 2.4Z"/>
                  <path d="M47.5 25.6l2 1.9-2 1.9-2-1.9Z"/>
                  <path d="M47.5 54.6l2 1.9-2 1.9-2-1.9Z"/>
                </g>
                <circle cx="47.5" cy="41.4" r="6.4" fill="#FBF2DF" stroke="#3E5E7E" stroke-width="1.05"/>
                <g fill="#C4513D"><circle cx="47.5" cy="38.3" r="1.5"/><circle cx="50.9" cy="40.9" r="1.5"/><circle cx="49.6" cy="44.5" r="1.5"/><circle cx="45.4" cy="44.5" r="1.5"/><circle cx="44.1" cy="40.9" r="1.5"/></g>
                <circle cx="47.5" cy="41.5" r="1.3" :fill="`url(#${pGoldId})`" stroke="#9A7234" stroke-width=".25"/>
                <circle cx="47.5" cy="42" r="22.6" :fill="`url(#${pShadeId})`"/>
                <path d="M30.8 35.6C33.4 29 39 24.4 45.8 23" stroke="#FFFFFF" stroke-width="2.2" opacity=".8" stroke-linecap="round" fill="none"/>
                <path d="M27.8 46.8C28 48.8 28.5 50.6 29.4 52.4" stroke="#FFFFFF" stroke-width="1.3" opacity=".45" stroke-linecap="round" fill="none"/>
                <!-- 细绣点 -->
                <g fill="#F8EDD8" opacity=".65">
                  <circle cx="36.8" cy="30.4" r=".55"/><circle cx="42" cy="28.4" r=".55"/><circle cx="53.6" cy="28.8" r=".55"/><circle cx="59.6" cy="31.6" r=".55"/>
                  <circle cx="35" cy="52.4" r=".55"/><circle cx="40.4" cy="55.6" r=".55"/><circle cx="54.4" cy="55.4" r=".55"/><circle cx="60.2" cy="52.2" r=".55"/>
                </g>
              </g>
              <!-- 红线与金铃 -->
              <path d="M67.4 59.6C72 62.8 74.8 66.6 74.2 70.6" stroke="#C5523F" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M68 59.2C72.4 62.2 75.4 66 75 69.6" stroke="#F09A80" stroke-width=".4" opacity=".55" stroke-linecap="round" fill="none"/>
              <g transform="translate(73.8 72.8)">
                <circle r="4.6" :fill="`url(#${pGoldId})`" stroke="#8F6A2E" stroke-width=".6"/>
                <path d="M-3 .3Q0 2 3 .3M0 1.8V-1.4" stroke="#8F6A2E" stroke-width=".55" stroke-linecap="round" fill="none"/>
                <circle cx="-1.5" cy="-1.8" r=".95" fill="#FFF6D8" opacity=".9"/>
              </g>
              <!-- 黑猫爪 -->
              <path d="M5.6 82.4C10.4 75.4 15 68.8 19.6 63.4" stroke="#1F1B1D" stroke-width="11.8" stroke-linecap="round" fill="none"/>
              <path d="M5.6 82.4C10.4 75.4 15 68.8 19.6 63.4" :stroke="`url(#${pPawId})`" stroke-width="10.2" stroke-linecap="round" fill="none"/>
              <path d="M7.4 79.8C11 74.4 14.8 69.4 18.6 65.2" stroke="#8B7D80" stroke-width=".9" opacity=".45" stroke-linecap="round" fill="none"/>
              <g>
                <ellipse cx="23.2" cy="60" rx="9.6" ry="8" transform="rotate(-31 23.2 60)" :fill="`url(#${pPawId})`" stroke="#1B1719" stroke-width=".8"/>
                <ellipse cx="16.6" cy="52.4" rx="3" ry="4" transform="rotate(-34 16.6 52.4)" :fill="`url(#${pPawId})`" stroke="#1B1719" stroke-width=".65"/>
                <ellipse cx="22.6" cy="49.2" rx="3.1" ry="4.1" transform="rotate(-16 22.6 49.2)" :fill="`url(#${pPawId})`" stroke="#1B1719" stroke-width=".65"/>
                <ellipse cx="29" cy="50.2" rx="3.1" ry="4.1" transform="rotate(4 29 50.2)" :fill="`url(#${pPawId})`" stroke="#1B1719" stroke-width=".65"/>
                <ellipse cx="33.6" cy="55.2" rx="2.9" ry="3.8" transform="rotate(26 33.6 55.2)" :fill="`url(#${pPawId})`" stroke="#1B1719" stroke-width=".65"/>
                <ellipse cx="23.4" cy="60.8" rx="4.6" ry="3.6" transform="rotate(-20 23.4 60.8)" :fill="`url(#${pPadId})`"/>
                <ellipse cx="17.8" cy="53.4" rx="1.5" ry="1.9" transform="rotate(-22 17.8 53.4)" :fill="`url(#${pPadId})`"/>
                <ellipse cx="22.8" cy="51.2" rx="1.5" ry="1.9" :fill="`url(#${pPadId})`"/>
                <ellipse cx="28.6" cy="52.2" rx="1.5" ry="1.9" transform="rotate(10 28.6 52.2)" :fill="`url(#${pPadId})`"/>
                <ellipse cx="32.2" cy="56.4" rx="1.3" ry="1.7" transform="rotate(24 32.2 56.4)" :fill="`url(#${pPadId})`"/>
                <path d="M14.8 50.4C16 46.6 19 44 22.4 43.4" stroke="#9C8D90" stroke-width=".7" opacity=".5" stroke-linecap="round" fill="none"/>
              </g>
              <g stroke="#D9B98A" stroke-width="1" stroke-linecap="round" opacity=".6" fill="none"><path d="M12.4 40.6q-1.8 1.2-2.6 3.2M9.2 45.8q-1.8 1.2-2.6 3.2M38.8 69.8q1.8.6 3.4-.4M42.6 73.6q1.6.6 3-.2"/></g>
            </svg>
            <span class="hs-tag tag-e"><PawPrintIcon :size="9" aria-hidden="true" />和猫玩</span>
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
import { PawPrintIcon } from '../ui/icons'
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
const leafId = `cafe-leaf-${useId()}`
const petalInnerId = `cafe-petalinner-${useId()}`
const budId = `cafe-bud-${useId()}`
const alcoveId = `cafe-alcove-${useId()}`
const alcoveGlowId = `cafe-alcoveglow-${useId()}`
const alcoveShadeId = `cafe-alcoveshade-${useId()}`
const shelfTopId = `cafe-shelftop-${useId()}`
const shelfEdgeId = `cafe-shelfedge-${useId()}`
const cabinetId = `cafe-cabinet-${useId()}`
const cabinetShadeId = `cafe-cabinetshade-${useId()}`
const clothId = `cafe-cloth-${useId()}`
const clothSheenId = `cafe-clothsheen-${useId()}`
const stemGradId = `cafe-stemgrad-${useId()}`
const leafGradId = `cafe-leafgrad-${useId()}`
const petalGradId = `cafe-petalgrad-${useId()}`
const camelliaId = `cafe-camellia-${useId()}`
const vaseGradId = `cafe-vasegrad-${useId()}`
const ceramicId = `cafe-ceramic-${useId()}`
const saucerId = `cafe-saucer-${useId()}`
const coffeeId = `cafe-coffee-${useId()}`
const indigoBrushId = `cafe-indigobrush-${useId()}`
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
const nkBodyId = `cafe-nkbody-${useId()}`
const nkInkId = `cafe-nkink-${useId()}`
const nkCollarId = `cafe-nkcollar-${useId()}`
const nkGoldId = `cafe-nkgold-${useId()}`
const nkKobanId = `cafe-nkkoban-${useId()}`
const nkHeadClipId = `cafe-nkheadclip-${useId()}`
const oClothId = `cafe-ocloth-${useId()}`
const oLacquerId = `cafe-olacquer-${useId()}`
const oStickId = `cafe-ostick-${useId()}`
const oPaperId = `cafe-opaper-${useId()}`
const oGoldId = `cafe-ogold-${useId()}`
const oRedId = `cafe-ored-${useId()}`
const wDollId = `cafe-wdoll-${useId()}`
const wBambooId = `cafe-wbamboo-${useId()}`
const wLeafId = `cafe-wleaf-${useId()}`
const wSunId = `cafe-wsun-${useId()}`
const wCloudId = `cafe-wcloud-${useId()}`
const wRibbonId = `cafe-wribbon-${useId()}`
const tPineAId = `cafe-tpinea-${useId()}`
const tPineBId = `cafe-tpineb-${useId()}`
const tTrunkId = `cafe-ttrunk-${useId()}`
const tHollowId = `cafe-thollow-${useId()}`
const tGlowId = `cafe-tglow-${useId()}`
const tSnowId = `cafe-tsnow-${useId()}`
const tTopClipId = `cafe-ttopclip-${useId()}`
const tMidClipId = `cafe-tmidclip-${useId()}`
const tLowClipId = `cafe-tlowclip-${useId()}`
const tCatId = `cafe-tcat-${useId()}`
const tFlowerId = `cafe-tflower-${useId()}`
const pBallId = `cafe-pball-${useId()}`
const pIndigoId = `cafe-pindigo-${useId()}`
const pRedId = `cafe-pred-${useId()}`
const pGoldId = `cafe-pgold-${useId()}`
const pPawId = `cafe-ppaw-${useId()}`
const pPadId = `cafe-ppad-${useId()}`
const pClipId = `cafe-pclip-${useId()}`
const pShadeId = `cafe-pshade-${useId()}`
const props = defineProps<{ immersive: boolean }>()
type BreakAction = 'fortune' | 'weather' | 'tree' | 'play'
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
.hotspots{position:absolute;inset:0}
.hotspot{position:absolute;bottom:11.6%;display:flex;flex-direction:column;align-items:center;gap:1px;padding:0;border:0;background:none;cursor:pointer;transform:translateX(-50%)}
.hs-fortune{left:16%;width:20%}.hs-weather{left:38.6%;width:21.5%}.hs-tree{left:61%;width:16.5%}.hs-play{left:84%;width:20%}
.hs-art{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px #3A2A1652);transition:transform .18s ease}
.hs-tag{display:inline-flex;align-items:center;gap:3px;padding:2.5px 7px 2.5px 5px;border:1px solid #D6C4A4;border-radius:4px;background:#FDF8EE;color:#4F4335;font-size:9.5px;line-height:1.2;letter-spacing:.03em;white-space:nowrap;box-shadow:0 2px 4px #20150C1C;transform:rotate(-2deg);transition:background .16s,border-color .16s,transform .16s}
.tag-c{transform:rotate(-1deg)}.tag-d{transform:rotate(2deg)}.tag-e{transform:rotate(-1.5deg)}
.hs-tag>svg{color:#4E6A86}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E6DAC4;background:repeating-linear-gradient(90deg,#F5EEDD 0 6px,#F9F3E6 6px 12px);color:#8B7A62;font-size:9px}.keeper-stamp{display:grid;place-items:center;width:27px;height:27px;flex:none;border:1.2px solid #4E6A86;border-radius:50%;color:#4E6A86;transform:rotate(-8deg)}.keeper-stamp svg{width:14px;height:14px}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#A98F68}
@media(max-width:430px){.break-sheet{inset:auto 16px calc(122px + env(safe-area-inset-bottom)) auto;max-width:calc(100vw - 32px)}}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.hotspot:hover .hs-art{transform:translateY(-3px) rotate(-1deg)}.hotspot:hover .hs-tag{background:#FFFEF9;border-color:#C4AE84;transform:rotate(0) scale(1.04)}.sheet-close:hover{color:#FBF3DD;background:#FFFFFF26}}
.hotspot:focus-visible{outline:2px dashed #8EA27A;outline-offset:3px;border-radius:8px}.hotspot:active .hs-art{transform:scale(.96)}.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:2px}
.break-sheet:popover-open .hotspot{animation:hsIn .34s ease-out both}.break-sheet:popover-open .hotspot:nth-child(2){animation-delay:.04s}.break-sheet:popover-open .hotspot:nth-child(3){animation-delay:.08s}.break-sheet:popover-open .hotspot:nth-child(4){animation-delay:.12s}
@keyframes cafeEnter{from{opacity:0;translate:0 6px;scale:.985}to{opacity:1;translate:0;scale:1}}
@keyframes sheetUp{from{opacity:0;translate:0 26px;scale:.99}to{opacity:1;translate:0;scale:1}}
@keyframes hsIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0}}
@keyframes snowDrift{50%{translate:1px 3px;opacity:.62}}
@keyframes steamRise{0%,100%{opacity:.25;translate:0 1.4px}50%{opacity:.85;translate:0 -1.6px}}
@keyframes lampSway{0%,100%{rotate:-1.2deg}50%{rotate:1.2deg}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
