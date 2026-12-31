<template>
  <span class="player-progress" aria-hidden="true"></span>
</template>

<style scoped>
.player-progress {
  display: block;
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: min(156px, 80%);
  height: 3px;
  overflow: hidden;
  border-radius: 4px;
  background: #a3defc38;
}
.player-progress::after {
  content: '';
  display: block;
  width: 42%;
  height: 100%;
  border-radius: inherit;
  background: #70d5ff;
  animation: prepare 1.5s ease-in-out infinite;
}
@keyframes prepare {
  from { transform: translateX(-100%) }
  to { transform: translateX(240%) }
}
.waiting-copy .player-progress {
  left: 0;
  transform: none;
  top: calc(100% + 3px);
  height: 2px;
  width: min(116px, 100%);
  background: #c9dce7;
}
.waiting-copy .player-progress::after { background: #247aa9 }
@media (prefers-reduced-motion: reduce) {
  .player-progress::after { animation: none; width: 100%; opacity: .65 }
}
</style>
