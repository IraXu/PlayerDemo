<template>
  <div class="settings-entry">
    <button
      class="settings-btn"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open"
      @click="open = true"
    >
      <svg class="settings-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 8h4.2M12.5 8h8M3.5 16h8.3M16.6 16h3.9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="10" cy="8" r="2" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="14.1" cy="16" r="2" stroke="currentColor" stroke-width="1.3"/>
      </svg>
      <span>设置</span>
    </button>

    <Modal v-model:open="open" title="小设置" :width="520">
      <div class="settings-panel">
        <section class="settings-card">
          <div class="settings-tabs" role="group" aria-label="设置分类">
            <button class="settings-tab" :class="{ active: activeTab === 'cat' }" type="button" :aria-pressed="activeTab === 'cat'" @click="activeTab = 'cat'">
              <svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5.5 10.2 5.1 5.3q0-.9.9-.3L9.6 7.5q2.4-.8 4.8 0l3.6-2.5q.9-.6.9.3l-.4 4.9c2.6 6.5-.9 8.9-6.5 8.9s-9.1-2.4-6.5-8.9Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M9.4 14q-.8-1.1-1.6 0m7.4 0q-.8-1.1-1.6 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
              <span>小剧场</span>
            </button>
            <button class="settings-tab" :class="{ active: activeTab === 'dog' }" type="button" :aria-pressed="activeTab === 'dog'" @click="activeTab = 'dog'">
              <svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <ellipse cx="8" cy="7.7" rx="1.6" ry="2.1" stroke="currentColor" stroke-width="1.3"/>
                <ellipse cx="12" cy="6.4" rx="1.6" ry="2.1" stroke="currentColor" stroke-width="1.3"/>
                <ellipse cx="16" cy="7.7" rx="1.6" ry="2.1" stroke="currentColor" stroke-width="1.3"/>
                <path d="M12 11.2c2.9 0 5.2 2.1 5.2 4.3 0 2.1-2.3 3.8-5.2 3.8s-5.2-1.7-5.2-3.8c0-2.2 2.3-4.3 5.2-4.3Z" stroke="currentColor" stroke-width="1.3"/>
              </svg>
              <span>狗狗来访</span>
            </button>
          </div>

          <div v-if="activeTab === 'cat'" class="feature-panel">
            <div class="feature-head">
              <div class="feature-copy">
                <span class="feature-kicker">CAT THEATER</span>
                <strong>小剧场</strong>
                <small>{{ theaterEnabled ? '点小猫时，演一出给你看' : '已关闭，小猫会暂时躲起来' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: theaterEnabled }"
                type="button"
                role="switch"
                :aria-checked="theaterEnabled"
                :aria-label="theaterEnabled ? '关闭小剧场' : '开启小剧场'"
                @click="toggleTheater"
              >
                <span class="power-track"><span class="power-knob"/></span>
                <span class="power-text">{{ theaterEnabled ? '关闭' : '开启' }}</span>
              </button>
            </div>

            <button
              class="scene-random"
              :class="{ active: sceneChoice === 'random', locked: !theaterEnabled }"
              type="button"
              :aria-pressed="sceneChoice === 'random'"
              @click="chooseScene('random')"
            >
              <span class="scene-seal" :class="`tone-${randomScene.tone}`" aria-hidden="true">{{ randomScene.seal }}</span>
              <span class="scene-copy"><strong>{{ randomScene.label }}</strong><small>{{ randomScene.short }}</small></span>
              <span class="scene-check" aria-hidden="true">✓</span>
            </button>

            <div
              class="scene-grid"
              :class="{ locked: !theaterEnabled }"
              role="group"
              :aria-label="theaterEnabled ? '选择小剧场' : '选择小剧场，选择后自动开启'"
            >
              <button
                v-for="scene in sceneCards"
                :key="scene.id"
                class="scene-card"
                :class="{ active: sceneChoice === scene.id }"
                type="button"
                :aria-pressed="sceneChoice === scene.id"
                @click="chooseScene(scene.id)"
              >
                <span class="scene-seal" :class="`tone-${scene.tone}`" aria-hidden="true">{{ scene.seal }}</span>
                <span class="scene-copy"><strong>{{ scene.label }}</strong><small>{{ scene.short }}</small></span>
                <span class="scene-check" aria-hidden="true">✓</span>
              </button>
            </div>
            <p class="scene-more">持续更新中...</p>
          </div>
          <div v-else class="feature-panel">
            <div class="feature-head">
              <div class="feature-copy">
                <span class="feature-kicker">DOG VISITS</span>
                <strong>狗狗来访</strong>
                <small>{{ !theaterEnabled ? '小剧场关闭时，小狗暂时不会来' : dogEnabled ? '偶尔来探头，逗它一下' : '已关闭，小狗不会再来' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: dogEnabled }"
                type="button"
                role="switch"
                :aria-checked="dogEnabled"
                :aria-label="dogEnabled ? '关闭狗狗来访' : '开启狗狗来访'"
                @click="toggleDogs"
              >
                <span class="power-track"><span class="power-knob"/></span>
                <span class="power-text">{{ dogEnabled ? '关闭' : '开启' }}</span>
              </button>
            </div>

            <div class="dog-grid" :class="{ locked: !dogEnabled }" role="group" :aria-label="dogEnabled ? '指定狗狗' : '指定狗狗，选择后自动开启'">
              <button
                v-for="option in dogOptions"
                :key="option.id"
                class="dog-card"
                :class="{ active: dogChoice === option.id }"
                type="button"
                :aria-pressed="dogChoice === option.id"
                @click="chooseDog(option.id)"
              >
                <span class="dog-avatar">
                  <svg v-if="option.id === 'random'" class="dog-shuffle" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 7h3.4L16 17h4M20 7h-4L7.4 17H4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="m17 14 3 3-3 3M17 4l3 3-3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <svg v-else viewBox="0 0 100 100" fill="none" aria-hidden="true"><DogArtwork :variant="option.id"/></svg>
                </span>
                <span class="dog-name">{{ option.label }}</span>
                <span class="dog-check" aria-hidden="true">✓</span>
              </button>
            </div>

            <div class="interval-block" :class="{ locked: !dogEnabled }">
              <div class="interval-head"><span>出现间隔</span><small>被赶走后再出现</small></div>
              <div class="interval-segments" role="group" aria-label="狗狗出现间隔">
                <button
                  v-for="option in dogIntervalOptions"
                  :key="option.value"
                  :class="{ active: dogInterval === option.value }"
                  type="button"
                  :aria-pressed="dogInterval === option.value"
                  :disabled="!dogEnabled"
                  @click="setDogInterval(option.value)"
                >{{ option.label }}</button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <template #footer>
        <Button class="settings-reset" @click="resetDefaults">恢复默认</Button>
        <Button class="settings-done" type="primary" @click="open = false">完成</Button>
      </template>
    </Modal>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '../ui'
import DogArtwork from './DogArtwork.vue'
import {
  dogIntervalOptions,
  dogOptions,
  randomSceneOption,
  sceneOptions,
  type DogChoice,
  type SceneChoice,
} from '../companion/selection'
import {
  dogChoice,
  dogEnabled,
  dogInterval,
  sceneChoice,
  setDogChoice,
  setDogEnabled,
  setDogInterval,
  setSceneChoice,
  setTheaterEnabled,
  theaterEnabled,
} from '../companion/settings'

const open = ref(false)
const activeTab = ref<'cat' | 'dog'>('cat')
// 场景的展示信息集中在 selection.ts，新增剧目时这里不用再改。
const randomScene = randomSceneOption
const sceneCards = sceneOptions.filter((option) => option.id !== 'random')

function toggleTheater() {
  setTheaterEnabled(!theaterEnabled.value)
}
function toggleDogs() {
  setDogEnabled(!dogEnabled.value)
}
function chooseScene(id: SceneChoice) {
  // 关闭状态下点任一剧目，顺手把功能打开，少一步操作。
  if (!theaterEnabled.value) setTheaterEnabled(true)
  setSceneChoice(id)
}
function chooseDog(id: DogChoice) {
  if (!dogEnabled.value) setDogEnabled(true)
  setDogChoice(id)
}
function resetDefaults() {
  setTheaterEnabled(true)
  setSceneChoice('random')
  setDogEnabled(true)
  setDogChoice('random')
  setDogInterval(0)
}
</script>
<style scoped>
/* 入口：沿用页头的排版语言，细分隔线 + 细图标 + 文字，安静但不隐身 */
.settings-entry{display:inline-flex;align-items:center;flex:none;min-height:34px;padding-left:14px;border-left:1px solid #dce6ec}
.settings-btn{display:inline-flex;align-items:center;gap:6px;min-height:28px;margin-left:-6px;padding:0 6px;border:0;border-radius:6px;background:transparent;color:#7f96a6;font-size:11px;letter-spacing:.08em;line-height:1;cursor:pointer;transition:background .18s,color .18s}
.settings-icon{display:block;width:14px;height:14px;color:#7f96a6;transition:color .18s}
@media(hover:hover){.settings-btn:hover{background:#eff4f7;color:#42677f}.settings-btn:hover .settings-icon{color:#5d7f96}}
.settings-btn:active{background:#e6eef3}
.settings-btn[aria-expanded='true']{background:#eaf2f7;color:#42677f}
.settings-btn:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}

.settings-panel{display:grid;gap:12px;text-align:left}

.settings-card{padding:12px 13px 14px;border:1px solid #e2ebf0;border-radius:12px;background:#fbfcf9}
.settings-tabs{display:flex;gap:3px;padding:3px;border:1px solid #e2ebf0;border-radius:10px;background:#f2f7f9;overflow-x:auto;scrollbar-width:none}
.settings-tabs::-webkit-scrollbar{display:none}
.settings-tab{flex:1 1 0;min-width:88px;display:flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 8px;border:0;border-radius:7px;background:transparent;color:#8ba1b1;font:11px/1.2 inherit;cursor:pointer;transition:background .16s,color .16s,box-shadow .16s}
.settings-tab>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tab-icon{flex:none;width:16px;height:16px}
@media(hover:hover){.settings-tab:hover{color:#5d7f94}}
.settings-tab.active{background:#fff;color:#54798f;box-shadow:0 1px 2px #56748a14}
.settings-tab:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}

.feature-panel{display:grid;gap:9px;margin-top:11px}
.feature-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 2px}
.feature-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.feature-kicker{font-size:8px;letter-spacing:.15em;color:#a0b2bc}
.feature-copy strong{font-size:12.5px;font-weight:500;line-height:1.4;color:#5d7c8f}
.feature-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9.8px;line-height:1.5;color:#8499a7}
.feature-power{flex:none;display:inline-flex;align-items:center;gap:7px;padding:6px 2px;border:0;border-radius:8px;background:transparent;color:#8aa2b1;font:10px/1 inherit;cursor:pointer;transition:color .16s}
.power-track{position:relative;width:36px;height:20px;border-radius:999px;background:#d5e1e8;transition:background .2s}
.power-knob{position:absolute;left:2.5px;top:2.5px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #4f6b7a3d;transition:transform .22s cubic-bezier(.3,1.3,.4,1)}
.feature-power.on .power-track{background:#6f9fb7}
.feature-power.on .power-knob{transform:translateX(16px)}
.power-text{min-width:22px;text-align:left;color:#8fa6b4;transition:color .16s}
.feature-power.on .power-text{color:#5f8499}
.feature-power:focus-visible{outline:2px solid #9fbfd5;outline-offset:3px}
@media(hover:hover){.feature-power:hover{color:#5d7f94}}

.scene-random{position:relative;display:flex;align-items:center;gap:9px;width:100%;min-height:46px;padding:7px 22px 7px 9px;border:1px solid #e4edf2;border-radius:11px;background:#fff;color:#7c94a5;text-align:left;font:inherit;transition:background .16s,border-color .16s,color .16s,box-shadow .16s}
.scene-random.locked{opacity:.55}
.scene-random.active{border-color:#b9d5e4;background:#eef6fa;color:#527b94;box-shadow:0 2px 8px #7fa6bd1a}
.scene-random.active .scene-check{background:#7fa6bd;border-color:#7fa6bd;color:#fff}
.scene-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:7px;max-height:252px;overflow-y:auto;overscroll-behavior:contain;padding:1px 3px 1px 1px;scrollbar-width:thin;scrollbar-color:#cddde6 transparent}
.scene-grid.locked{opacity:.55}
.scene-grid::-webkit-scrollbar{width:6px}
.scene-grid::-webkit-scrollbar-thumb{border-radius:999px;background:#d6e3ea}
.scene-card{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-height:78px;padding:9px 22px 8px 9px;border:1px solid #e4edf2;border-radius:11px;background:#fff;color:#7c94a5;text-align:left;font:inherit;transition:background .16s,border-color .16s,color .16s,box-shadow .16s}
.scene-seal{flex:none;display:grid;place-items:center;width:29px;height:29px;border-radius:8px;background:#edf4f8;color:#7b9cb1;font-size:13px;line-height:1}
.scene-copy{display:flex;flex-direction:column;gap:2px;min-width:0;width:100%}
.scene-copy strong,.scene-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.scene-copy strong{font-size:11.5px;font-weight:500;line-height:1.4;color:inherit}
.scene-copy small{font-size:9.6px;line-height:1.4;color:#92a5b1}
.scene-check,.dog-check{position:absolute;right:7px;top:7px;display:grid;place-items:center;width:14px;height:14px;border:1px solid #dce7ed;border-radius:50%;background:#fbfcf9;color:transparent;font-size:8px;line-height:1}
.tone-rose .scene-seal{background:#f7f0f1;color:#a98d98}
.tone-plum .scene-seal{background:#f4eef6;color:#9582a4}
@media(hover:hover){.scene-card:hover,.scene-random:hover{background:#f4f9fb;border-color:#cfdfe9}}
.scene-card:focus-visible,.scene-random:focus-visible,.dog-card:focus-visible,.interval-segments button:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}
.scene-card.active{border-color:#b9d5e4;background:#eef6fa;color:#527b94;box-shadow:0 2px 8px #7fa6bd1a}
.scene-card.active .scene-check{background:#7fa6bd;border-color:#7fa6bd;color:#fff}
.scene-more{margin:0;text-align:center;font-size:9.3px;line-height:1.6;color:#98a9b4}

.dog-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}
.dog-grid.locked{opacity:.55}
.dog-card{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:9px 3px 8px;border:1px solid #e4edf2;border-radius:9px;background:#fff;color:#7c94a5;text-align:center;font:inherit;transition:background .16s,border-color .16s,color .16s}
.dog-avatar{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#f1f6f8;overflow:hidden;transition:background .16s}
.dog-avatar>svg{display:block;width:100%;height:100%}
.dog-shuffle{width:19px!important;height:19px!important;color:#8aa6b8}
.dog-name{max-width:100%;font-size:9.5px;font-weight:400;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dog-check{width:13px;height:13px;font-size:7px}
@media(hover:hover){.dog-card:hover{background:#f4f9fb;border-color:#cfdfe9}}
.dog-card.active{border-color:#b9d5e4;background:#eef6fa;color:#527b94}
.dog-card.active .dog-avatar{background:#e3eff6}
.dog-card.active .dog-check{background:#7fa6bd;border-color:#7fa6bd;color:#fff}

.interval-block{margin-top:12px;padding-top:11px;border-top:1px dashed #e3ecf1}
.interval-block.locked{opacity:.55}
.interval-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}
.interval-head>span{font-size:10.5px;color:#7d97a8}
.interval-head small{font-size:9.5px;line-height:1.5;color:#a3b4bf;text-align:right}
.interval-segments{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;padding:3px;border:1px solid #e2ebf0;border-radius:9px;background:#f3f7f9}
.interval-segments button{padding:7px 2px;border:0;border-radius:6px;background:transparent;color:#8ba1b1;font:10px/1.2 inherit;cursor:pointer;transition:background .16s,color .16s,box-shadow .16s}
@media(hover:hover){.interval-segments button:hover{color:#5d7f94}}
.interval-segments button.active{background:#fff;color:#54798f;box-shadow:0 1px 2px #56748a14}
.interval-segments button:disabled{opacity:.5;cursor:not-allowed}

.settings-reset{flex:0 0 auto!important;min-height:42px;padding-inline:14px;border-color:transparent!important;background:transparent!important;color:#93a9b7!important}
.settings-done{flex:0 0 132px!important;min-height:42px;margin-left:auto}
@media(hover:hover){.settings-reset:hover{background:#eef4f6!important}}
@media(max-width:520px){
  .settings-card{padding:11px 10px 12px}
  .settings-tab{min-height:33px;font-size:10.5px}
  .feature-head{padding:0 1px}
  .scene-grid{grid-template-columns:repeat(auto-fill,minmax(110px,1fr));max-height:232px}
  .scene-card{min-height:76px;padding-right:20px}
  .scene-copy strong{font-size:11px}
  .dog-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .dog-avatar{width:44px;height:44px}
  .interval-head small{font-size:9px}
  .settings-done{flex:1 1 auto!important}
}
@media(max-width:720px){
  .settings-entry{padding-left:10px}
  .settings-btn{min-height:30px;margin-left:-5px;padding:0 5px;gap:5px;font-size:10.5px}
  .settings-icon{width:13px;height:13px}
}
@media(prefers-reduced-motion:reduce){
  .settings-btn,.settings-icon,.feature-power,.power-track,.power-knob,.scene-card,.dog-card,.interval-segments button{transition:none}
}
</style>
