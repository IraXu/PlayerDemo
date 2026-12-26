<template>
  <svg class="outfit-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <g stroke-linecap="round" stroke-linejoin="round">
      <!-- 短袖 -->
      <template v-if="kind === 'tee'">
        <path d="M18 10c1.2 2 3.4 3.1 6 3.1s4.8-1.1 6-3.1l6.8 3.2c.9.4 1.5 1.3 1.6 2.3l1.2 5.6c.2 1.1-.4 2.2-1.5 2.5l-3.2.9c-1.1.3-2.2-.3-2.6-1.4l-.7-2V39c0 1.2-1 2.2-2.2 2.2H17.6c-1.2 0-2.2-1-2.2-2.2V17.1l-.7 2c-.4 1.1-1.5 1.7-2.6 1.4l-3.2-.9c-1.1-.3-1.7-1.4-1.5-2.5l1.2-5.6c.1-1 .7-1.9 1.6-2.3Z" fill="#F5EDE0" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M18.3 10.2c1.3 2 3.4 3 5.7 3s4.4-1 5.7-3" stroke="#7E9BAA" stroke-width="1.8"/>
        <path d="M15.6 19.8h16.8" stroke="#A6BCC9" stroke-width="2" opacity=".75"/>
        <path d="M28.4 23.2h4.2v4.8l-2.1 1.5-2.1-1.5Z" fill="#EDE0CB" stroke="#CDBB9D" stroke-width=".9"/>
        <path d="M15.8 37.2h16.4" stroke="#D2C2A7" stroke-width="1.1" stroke-dasharray="2 2"/>
        <path d="M10.8 17.6 9.6 22" stroke="#FFFDF7" stroke-width="1.2" opacity=".7"/>
      </template>

      <!-- 长袖 / 内搭 -->
      <template v-else-if="kind === 'top'">
        <path d="M18.4 10.2c1.2 2 3.3 3 5.6 3s4.4-1 5.6-3l6.2 3c1 .5 1.7 1.5 1.9 2.6l2 9.5c.2 1.1-.4 2.1-1.4 2.5l-3 1.1c-1 .4-2.2-.1-2.6-1.1l-1.7-3.6v13.4c0 1.2-1 2.2-2.2 2.2H18.2c-1.2 0-2.2-1-2.2-2.2V24.2l-1.7 3.6c-.4 1-1.6 1.5-2.6 1.1l-3-1.1c-1-.4-1.6-1.4-1.4-2.5l2-9.5c.2-1.1.9-2.1 1.9-2.6Z" fill="#EFE4D1" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M18.5 10.4c1.3 2.2 3.3 3.3 5.5 3.3s4.2-1.1 5.5-3.3" stroke="#C58F85" stroke-width="1.7"/>
        <path d="M17.6 19.8h12.8M17.6 22.6h12.8" stroke="#D8A69C" stroke-width="1.4" opacity=".8"/>
        <path d="M15.4 36.6h17.2" stroke="#D9CBB4" stroke-width="1.5"/>
        <path d="M8.8 27.4l3.8 1.6M39.2 27.4l-3.8 1.6" stroke="#D9CBB4" stroke-width="1.4"/>
        <path d="M11.8 15.8c-1.2 3.4-1.6 6.6-1.2 9" stroke="#FFFDF7" stroke-width="1.2" opacity=".65"/>
      </template>

      <!-- 毛衣 / 卫衣 -->
      <template v-else-if="kind === 'sweater'">
        <path d="M18 10c1.2 2 3.4 3.1 6 3.1s4.8-1.1 6-3.1l6.8 3c1.2.5 2 1.5 2.3 2.8l2.6 9.3c.3 1.2-.3 2.4-1.4 2.9l-3.6 1.7c-1.1.5-2.4 0-2.9-1.1l-2-4.1V39c0 1.2-1 2.2-2.2 2.2H17.4c-1.2 0-2.2-1-2.2-2.2v-9.5l-2 4.1c-.5 1.1-1.8 1.6-2.9 1.1l-3.6-1.7c-1.1-.5-1.7-1.7-1.4-2.9l2.6-9.3c.3-1.3 1.1-2.3 2.3-2.8Z" fill="#A7BFD1" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M18.2 10.3c1.4 1.9 3.4 2.9 5.8 2.9s4.4-1 5.8-2.9" stroke="#7E9CB2" stroke-width="2"/>
        <path d="M20.4 16.6 24 19.6l3.6-3M20.4 22.2 24 25.2l3.6-3M20.4 27.8 24 30.8l3.6-3" stroke="#C9DBE7" stroke-width="1.2" opacity=".85"/>
        <path d="M15.4 36.8h17.2" stroke="#86A5BA" stroke-width="1.8"/>
        <path d="M8.6 26.6l4.8 2M39.4 26.6l-4.8 2" stroke="#86A5BA" stroke-width="1.8"/>
        <path d="M9 27.2l-.3 1M11.2 28.2l-.3 1M36.8 28.2l.3 1M39 27.2l.3 1" stroke="#86A5BA" stroke-width="1" opacity=".75"/>
        <path d="M11.6 16.2c-1.3 3.2-1.8 6.2-1.5 8.6" stroke="#FFFDF7" stroke-width="1.2" opacity=".55"/>
      </template>

      <!-- 衬衫 -->
      <template v-else-if="kind === 'shirt'">
        <path d="M17.8 9.6 24 13.2l6.2-3.6 6.6 3.2c1 .5 1.7 1.4 1.9 2.5l2.4 10c.2 1.1-.3 2.2-1.3 2.6l-3.4 1.5c-1.1.5-2.3 0-2.8-1l-1.9-3.7v13.6c0 1.2-.9 2.1-2.1 2.1H17.4c-1.2 0-2.1-.9-2.1-2.1V25.3l-1.9 3.7c-.5 1-1.7 1.5-2.8 1l-3.4-1.5c-1-.4-1.5-1.5-1.3-2.6l2.4-10c.2-1.1.9-2 1.9-2.5Z" fill="#EEF3F4" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M18 9.8 24 13.4l-2.6 4-4.8-1.6-1.4-4.2Z" fill="#FFFFFF" stroke="#6F665B" stroke-width="1.3"/>
        <path d="M30 9.8 24 13.4l2.6 4 4.8-1.6 1.4-4.2Z" fill="#FFFFFF" stroke="#6F665B" stroke-width="1.3"/>
        <path d="M24 13.6v25.2" stroke="#B6C6CC" stroke-width="1.2"/>
        <g fill="#F4E7CB" stroke="#9AAEB6" stroke-width=".7">
          <circle cx="24" cy="18.4" r="1.2"/><circle cx="24" cy="23.8" r="1.2"/><circle cx="24" cy="29.2" r="1.2"/><circle cx="24" cy="34.6" r="1.2"/>
        </g>
        <path d="M28.6 27.4h3.8v4.6L30.5 33.4 28.6 32Z" fill="#E6EEF0" stroke="#B2C2C8" stroke-width=".9"/>
        <path d="M15.4 37.4h17.2" stroke="#C8D4D9" stroke-width="1.2"/>
        <path d="M8.6 27.8l3.8 1.6M39.4 27.8l-3.8 1.6" stroke="#C8D4D9" stroke-width="1.3"/>
        <path d="M17.8 17.2c-1.6 2.2-2.4 4.4-2.6 6.8" stroke="#FFFFFF" stroke-width="1.3" opacity=".9"/>
      </template>

      <!-- 外套 / 大衣 -->
      <template v-else-if="kind === 'coat'">
        <path d="M17.6 10.4 24 14l6.4-3.6 5.8 3c1.2.6 2 1.7 2.2 3l3 11.6c.3 1.1-.3 2.3-1.4 2.8l-3.3 1.4c-1.1.5-2.3 0-2.8-1l-1.7-3.5V40c0 1.1-.9 1.9-2 1.9H17.2c-1.1 0-2-.8-2-1.9V25.7l-1.7 3.5c-.5 1-1.7 1.5-2.8 1l-3.3-1.4c-1.1-.5-1.7-1.7-1.4-2.8l3-11.6c.2-1.3 1-2.4 2.2-3Z" fill="#D59A7D" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M17.6 10.4 24 14l-1.4 7.6-5.8-2-1.6-6.2Z" fill="#E7B79F" stroke="#6F665B" stroke-width="1.2"/>
        <path d="M30.4 10.4 24 14l1.4 7.6 5.8-2 1.6-6.2Z" fill="#E7B79F" stroke="#6F665B" stroke-width="1.2"/>
        <path d="M24 21.6V40" stroke="#965F49" stroke-width="1.3"/>
        <path d="M15 30.2h18" stroke="#A96B52" stroke-width="2.2"/>
        <rect x="21.9" y="28.8" width="4.2" height="2.9" rx=".8" fill="#EDCB87" stroke="#8F6B3B" stroke-width=".7"/>
        <g fill="#F4DCB1" stroke="#8F6B3B" stroke-width=".6"><circle cx="27" cy="24.8" r="1.25"/><circle cx="27" cy="34.6" r="1.25"/></g>
        <path d="M17 34.4 20.6 33M31 34.4 27.4 33" stroke="#965F49" stroke-width="1.2"/>
        <path d="M9.2 21c-1 3.2-1.2 6.2-.6 9M9.4 30.2l3.8 1.6M38.6 30.2l-3.8 1.6" stroke="#B97E63" stroke-width="1.3"/>
        <path d="M11.2 17c-.8 2-1.2 3.8-1.2 5.6" stroke="#FFF6EC" stroke-width="1.2" opacity=".65"/>
      </template>

      <!-- 羽绒服 -->
      <template v-else-if="kind === 'puffer'">
        <path d="M17.4 10.6c1.4 2.4 3.8 3.8 6.6 3.8s5.2-1.4 6.6-3.8l5.6 2.4c1.6.7 2.6 2.2 2.8 3.9l2 9.2c.3 1.4-.5 2.8-1.8 3.3l-3.4 1.3c-1.3.5-2.8-.1-3.4-1.4l-1.4-3.2V40c0 1.2-1 2-2.2 2H18c-1.2 0-2.2-.8-2.2-2V25.9L14.4 29c-.6 1.3-2.1 1.9-3.4 1.4L7.6 29.1c-1.3-.5-2.1-1.9-1.8-3.3l2-9.2c.2-1.7 1.2-3.2 2.8-3.9Z" fill="#8FA9AE" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M15.6 20.6q8.4 2.2 16.8 0M15.4 27.4q8.6 2.2 17.2 0M15.6 34.2q8.4 2 16.8 0" stroke="#6B858B" stroke-width="1.3"/>
        <path d="M15.8 22.2q8.2 2 16.4 0M15.8 29q8.2 2 16.4 0" stroke="#B6CACD" stroke-width="1" opacity=".8"/>
        <path d="M24 17.2V38.6" stroke="#EFE1C2" stroke-width="1.5" stroke-dasharray="2 1.8"/>
        <rect x="23" y="16.4" width="2" height="3.4" rx=".8" fill="#E8C687" stroke="#8A6C3F" stroke-width=".5"/>
        <path d="M18.2 31.4l3.6 1M29.8 31.4l-3.6 1" stroke="#658086" stroke-width="1.4"/>
        <path d="M16 38.2h16" stroke="#6F898E" stroke-width="1.8"/>
        <path d="M16.4 11.6c-.6-2.6 1.8-4.6 4.6-3.8 1.2-.9 3-.9 4.2 0 2.8-.8 5.2 1.2 4.6 3.8 0 2.6-3 4.4-6.7 4.4s-6.7-1.8-6.7-4.4Z" fill="#F7F0E5" stroke="#6F665B" stroke-width="1.4"/>
        <path d="M19 11.4c1.1 1.2 2.8 1.8 5 1.8s3.9-.6 5-1.8" stroke="#D8CBB8" stroke-width="1.1"/>
        <path d="M9.6 25.6c-.6 2.2-.5 4.4.3 6.4M37 18.4c1.4 2 2.2 4 2.6 6.2" stroke="#B8CCCE" stroke-width="1.2" opacity=".8"/>
      </template>

      <!-- 长裤 / 短裤 -->
      <template v-else-if="kind === 'pants'">
        <path d="M15.4 8h17.2c.8 0 1.4.6 1.4 1.4l1.2 12.6c.1 1-.2 2-.8 2.8l2.4 15.2c.2 1-.6 1.9-1.6 1.9h-5.4c-.8 0-1.5-.6-1.6-1.4L24 24.4l-4.2 16.1c-.1.8-.8 1.4-1.6 1.4H12.8c-1 0-1.8-.9-1.6-1.9l2.4-15.2c-.6-.8-.9-1.8-.8-2.8L14 9.4c0-.8.6-1.4 1.4-1.4Z" fill="#8099B0" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M14.8 11.4h18.4" stroke="#5E7992" stroke-width="1.5"/>
        <path d="M18.4 8.6v3.4M24 8.6v3.4M29.6 8.6v3.4" stroke="#B1C4D4" stroke-width="1.2"/>
        <path d="M24 12.2v6.8M24 19.4q1.8 0 2.4-2" stroke="#5E7992" stroke-width="1.2"/>
        <path d="M16.6 13.4q2.6 2.4 5 2.2M31.4 13.4q-2.6 2.4-5 2.2" stroke="#5E7992" stroke-width="1.2"/>
        <path d="M18.6 21.6 17 38.6M29.4 21.6 31 38.6" stroke="#B1C4D4" stroke-width="1.2" opacity=".85"/>
        <path d="M12.6 37.6h5M30.4 37.6h5" stroke="#5E7992" stroke-width="1.5"/>
        <path d="M27.4 16.6h3.6v3.2h-3.6Z" fill="#6F8AA3" stroke="#5E7992" stroke-width=".7"/>
        <path d="M15.4 10.6c.2 3 .1 6.2-.2 9.4" stroke="#CBDCE9" stroke-width="1.1" opacity=".8"/>
      </template>

      <!-- 半身裙 -->
      <template v-else-if="kind === 'skirt'">
        <path d="M18.2 12.6h11.6l7.4 22.6c-4.6 2.6-9.6 4.2-15 4.2s-10.4-1.6-15-4.2Z" fill="#DCA6B2" stroke="#6F665B" stroke-width="1.5"/>
        <g stroke="#B98190" stroke-width="1.3">
          <path d="M19.6 13.2 15.8 37.6M22.6 13.4 21 39.2M25.8 13.4 27 39.4M28.8 13.2 32.4 37.6"/>
        </g>
        <path d="M21.2 14.2 18.6 36.6M27.4 14.2 29.8 37.2" stroke="#F3D3DA" stroke-width="1.4" opacity=".9"/>
        <rect x="17.8" y="7.8" width="12.4" height="5.2" rx="1.5" fill="#EDC5CD" stroke="#6F665B" stroke-width="1.4"/>
        <circle cx="24" cy="10.4" r="1.2" fill="#D69AA8" stroke="#8F5F6B" stroke-width=".5"/>
        <path d="M13.6 34.8q10.4 4 20.8 0" stroke="#B98190" stroke-width="1.1" opacity=".7"/>
      </template>

      <!-- 鞋 -->
      <template v-else-if="kind === 'shoe'">
        <path d="M8.6 34.6c-.6-4.2.4-7.4 2.8-9.6l3.8-3.6c.7-.6 1-1.5 1.1-2.5l.4-3c.2-1.5 1.2-2.4 2.7-2.4 1.2 0 2.2.6 2.8 1.8l2.4 4.4c.5.9 1.3 1.5 2.3 1.8l10.4 2.8c2.8.8 4.4 2.8 4.7 6.1l.1 2.2c0 1-.8 1.8-1.8 1.8H10.2c-.9 0-1.6-.7-1.6-1.6Z" fill="#F2EBDD" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M7.6 34.8h34c.6 0 1 .5 1 1.1v.8c0 1.7-1.4 3.1-3.1 3.1H11.2c-1.8 0-3.2-1.3-3.4-3Z" fill="#D8C3A0" stroke="#6F665B" stroke-width="1.4"/>
        <path d="M11 38.6h26" stroke="#B79F79" stroke-width="1" stroke-dasharray="1.6 2"/>
        <path d="M31.2 31.8c2.1.5 3.6 1.8 4 3.8h-7.4c-.4-1.9.7-3.3 3.4-3.8Z" fill="#FFFFFF" stroke="#C0B4A2" stroke-width="1"/>
        <path d="M11.2 24.8c.7-1.6 1.7-2.9 3-3.9l-.4 7.4-3.8-1.2Z" fill="#8FA9AE" stroke="#6F665B" stroke-width="1"/>
        <path d="M13.8 31.6c4.2.2 9-1 13.6-3.4" stroke="#8FA9AE" stroke-width="1.8"/>
        <path d="M25 25.2 29.6 26.6M26.2 23 30.8 24.4M27.6 20.8 32.2 22.2" stroke="#7B6857" stroke-width="1.4"/>
        <g fill="#7B6857"><circle cx="25.4" cy="26.6" r=".6"/><circle cx="26.6" cy="24.4" r=".6"/><circle cx="28" cy="22.2" r=".6"/></g>
        <path d="M13.2 23.2c1.8-1.4 4-2 6.4-1.8" stroke="#D8CCB8" stroke-width="1.3"/>
        <path d="M19.6 26.4c1 2.2 1.4 4.6 1.2 7" stroke="#D8CCB8" stroke-width="1.1" opacity=".85"/>
      </template>

      <!-- 围巾 -->
      <template v-else-if="kind === 'scarf'">
        <path d="M14.4 19.2h8.4l.8 19.4c0 1.2-1 2.2-2.2 2.2h-4.8c-1.2 0-2.2-1-2.2-2.2Z" fill="#C97062" stroke="#6F665B" stroke-width="1.4"/>
        <path d="M25.6 19.2h8.4l.2 21.4c0 1.2-1 2.2-2.2 2.2h-4.4c-1.2 0-2.2-1-2.2-2.2Z" fill="#DA8B7C" stroke="#6F665B" stroke-width="1.4"/>
        <path d="M15.2 26.2h6.8M15.2 31.8h7.2M26.6 26.6h7M26.6 32.4h7" stroke="#F4E4CD" stroke-width="2"/>
        <path d="M15.2 29h7M26.6 29.6h7" stroke="#DAB36C" stroke-width="1.1"/>
        <path d="M15.2 38.4h7.4M26.6 38.8h7.2" stroke="#A9574A" stroke-width="1.2" opacity=".7"/>
        <path d="M16 41.2v2.4M18.2 41.2v2.4M20.4 41.2v2.4M27.4 41.4v2.4M29.6 41.4v2.4M31.8 41.4v2.4" stroke="#B45F52" stroke-width="1.1"/>
        <path d="M9.6 15c0-2.7 2.2-4.9 4.9-4.9h19c2.7 0 4.9 2.2 4.9 4.9v1.8c0 2.7-2.2 4.9-4.9 4.9h-19c-2.7 0-4.9-2.2-4.9-4.9Z" fill="#D27F70" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M16.6 10.6v6.4M24 10.2v7M31.4 10.6v6.4" stroke="#F4E4CD" stroke-width="1.5" opacity=".85"/>
        <path d="M11.6 17.6c1.4-4 4.8-6.2 9-6.2" stroke="#F1B9AE" stroke-width="1.3" opacity=".8"/>
        <path d="M19 19.2h4.8v3.2H19Z" fill="#B96557" stroke="#8F4B41" stroke-width=".8"/>
      </template>

      <!-- 毛线帽 -->
      <template v-else-if="kind === 'beanie'">
        <path d="M10.6 31c0-8.8 6-15.4 13.4-15.4S37.4 22.2 37.4 31Z" fill="#8FAD9B" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M16 30.6c.4-6 2.4-10 5.2-12.4M21.4 30.6c.2-6.4 1.2-11 2.6-13.4M26.6 30.6c-.2-6.4-1.2-11-2.6-13.4M32 30.6c-.4-6-2.4-10-5.2-12.4" stroke="#749382" stroke-width="1.2"/>
        <path d="M12.8 22.8c2.4-4.6 6.4-7.4 11.2-7.4" stroke="#B7D0C1" stroke-width="1.3" opacity=".85"/>
        <rect x="8.8" y="29.4" width="30.4" height="7.6" rx="2.4" fill="#A9C4B4" stroke="#6F665B" stroke-width="1.5"/>
        <path d="M12.6 30.4v5.6M16 30.4v5.6M19.4 30.4v5.6M22.8 30.4v5.6M26.2 30.4v5.6M29.6 30.4v5.6M33 30.4v5.6M36.2 30.4v5.6" stroke="#84A392" stroke-width="1.2"/>
        <circle cx="24" cy="12.8" r="4.7" fill="#F2E7D1" stroke="#6F665B" stroke-width="1.4"/>
        <path d="M20.6 12.2c1-1.8 2.6-2.8 4.6-3M22 15.8c1.6.8 3.4.6 4.8-.4" stroke="#D6C5A7" stroke-width="1"/>
      </template>

      <!-- 手套 -->
      <template v-else>
        <g transform="translate(23.4 4) scale(.86)" fill="#E7BF7B" stroke="#6F665B" stroke-width="1.5">
          <rect x="10.2" y="30.8" width="11.2" height="8.6" rx="1.8" fill="#F4E8D2"/>
          <path d="M8 31.6V21.4C8 15.6 11.6 11.8 16.2 11.8c3.8 0 6.8 2.2 7.8 5.6 2.6.3 4.4 2.2 4.4 4.7 0 2.6-2.1 4.6-4.7 4.6h-.5v4.9Z"/>
          <path d="M11 33.2v4.4M13.4 33.2v4.4M15.8 33.2v4.4M18.2 33.2v4.4" stroke="#D2BE9B" stroke-width="1.1"/>
          <path d="M11.8 20.6c.6-3.2 2.4-5.4 5-6.2" stroke="#F7DEB2" stroke-width="1.3"/>
          <path d="M15.6 22.4 17.2 24l1.6-1.6-1.6-1.6ZM15.6 27.2 17.2 28.8l1.6-1.6-1.6-1.6Z" stroke="#F6E6C6" stroke-width="1.1"/>
        </g>
        <g transform="translate(1.2 4) scale(.86)" fill="#E7BF7B" stroke="#6F665B" stroke-width="1.5">
          <rect x="10.2" y="30.8" width="11.2" height="8.6" rx="1.8" fill="#F4E8D2"/>
          <path d="M8 31.6V21.4C8 15.6 11.6 11.8 16.2 11.8c3.8 0 6.8 2.2 7.8 5.6 2.6.3 4.4 2.2 4.4 4.7 0 2.6-2.1 4.6-4.7 4.6h-.5v4.9Z"/>
          <path d="M11 33.2v4.4M13.4 33.2v4.4M15.8 33.2v4.4M18.2 33.2v4.4" stroke="#D2BE9B" stroke-width="1.1"/>
          <path d="M11.8 20.6c.6-3.2 2.4-5.4 5-6.2" stroke="#F7DEB2" stroke-width="1.3"/>
          <path d="M15.6 22.4 17.2 24l1.6-1.6-1.6-1.6ZM15.6 27.2 17.2 28.8l1.6-1.6-1.6-1.6Z" stroke="#F6E6C6" stroke-width="1.1"/>
        </g>
      </template>
    </g>
  </svg>
</template>

<script lang="ts">
export type OutfitIconKind =
  | 'tee'
  | 'top'
  | 'sweater'
  | 'shirt'
  | 'coat'
  | 'puffer'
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
.outfit-icon{display:block;width:44px;height:44px}
</style>
