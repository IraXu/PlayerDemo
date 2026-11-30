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
        <div class="settings-intro">
          <span class="settings-kicker">THE LITTLE CONTROL ROOM</span>
          <p>给小猫挑一出戏，给小狗定一下来访的节奏。</p>
        </div>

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

          <div class="settings-caption">
            <p>{{ activeTab === 'cat' ? '点左下角的小猫时，演哪一出。' : '谁来探头，多久来一次。' }}</p>
            <span class="settings-current">{{ activeTab === 'cat' ? currentScene : currentDog }}</span>
          </div>

          <div v-if="activeTab === 'cat'" class="scene-grid" role="group" aria-label="选择小剧场">
            <button
              v-for="scene in sceneCards"
              :key="scene.id"
              class="scene-card"
              :class="[`tone-${scene.tone}`, { active: sceneChoice === scene.id, random: scene.id === 'random' }]"
              type="button"
              :aria-pressed="sceneChoice === scene.id"
              @click="setSceneChoice(scene.id)"
            >
              <span class="scene-seal" aria-hidden="true">{{ scene.seal }}</span>
              <span class="scene-copy"><strong>{{ scene.label }}</strong><small>{{ scene.short }}</small></span>
              <span class="scene-check" aria-hidden="true">✓</span>
            </button>
          </div>
          <template v-else>
            <div class="dog-grid" role="group" aria-label="指定狗狗">
              <button
                v-for="option in dogOptions"
                :key="option.id"
                class="dog-card"
                :class="{ active: dogChoice === option.id }"
                type="button"
                :aria-pressed="dogChoice === option.id"
                @click="setDogChoice(option.id)"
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
            <div class="interval-block">
              <div class="interval-head"><span>出现间隔</span><small>{{ intervalHint }}</small></div>
              <div class="interval-segments" role="group" aria-label="狗狗出现间隔">
                <button
                  v-for="option in dogIntervalOptions"
                  :key="option.value"
                  :class="{ active: dogInterval === option.value }"
                  type="button"
                  :aria-pressed="dogInterval === option.value"
                  @click="setDogInterval(option.value)"
                >{{ option.label }}</button>
              </div>
            </div>
          </template>
        </section>

        <p class="settings-note" :class="{ flash: note }" role="status" aria-live="polite">{{ note || defaultNote }}</p>
      </div>
      <template #footer>
        <Button class="settings-reset" @click="resetDefaults">恢复默认</Button>
        <Button class="settings-done" type="primary" @click="open = false">完成</Button>
      </template>
    </Modal>
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { Button, Modal } from '../ui'
import DogArtwork from './DogArtwork.vue'
import {
  dogIntervalOptions,
  dogOptions,
  sceneOptions,
  type SceneChoice,
} from '../companion/selection'
import {
  dogChoice,
  dogInterval,
  sceneChoice,
  setDogChoice,
  setDogInterval,
  setSceneChoice,
} from '../companion/settings'

const open = ref(false)
const activeTab = ref<'cat' | 'dog'>('cat')
// 每一出的印章字、简短说明和颜色倾向，只影响设置面板的展示。
const sceneMeta: Record<SceneChoice, { seal: string; short: string; tone: 'blue' | 'rose' | 'plum' }> = {
  random: { seal: '随', short: '每轮都会演到', tone: 'blue' },
  pet: { seal: '摸', short: '听它打呼噜', tone: 'rose' },
  nuzzle: { seal: '蹭', short: '靠过来贴贴', tone: 'rose' },
  bite: { seal: '咬', short: '轻轻咬一口', tone: 'blue' },
  grape: { seal: '葡', short: '是葡萄味哎', tone: 'plum' },
  coffee: { seal: '冰', short: '喝口冰的', tone: 'blue' },
  cry: { seal: '哭', short: '抱一会儿', tone: 'rose' },
}
const sceneCards = sceneOptions.map((option) => ({ ...option, ...sceneMeta[option.id] }))

const currentScene = computed(() => sceneOptions.find((option) => option.id === sceneChoice.value)?.label ?? '随机轮换')
const currentDog = computed(() => dogOptions.find((option) => option.id === dogChoice.value)?.label ?? '随机')
const intervalHint = computed(() => {
  const option = dogIntervalOptions.find((item) => item.value === dogInterval.value)
  return option && option.value > 0 ? `被赶走后 ${option.label}再来` : '被赶走后马上再来'
})

const defaultNote = '正在表演的小猫和小狗不会被打断，下一次出场时按新设置来。'
const note = ref('')
let noteTimer: ReturnType<typeof setTimeout> | null = null
function flashNote(text: string) {
  note.value = text
  if (noteTimer) clearTimeout(noteTimer)
  noteTimer = setTimeout(() => {
    note.value = ''
    noteTimer = null
  }, 1800)
}
function resetDefaults() {
  setSceneChoice('random')
  setDogChoice('random')
  setDogInterval(0)
  flashNote('已经恢复成默认设置')
}
onBeforeUnmount(() => {
  if (noteTimer) clearTimeout(noteTimer)
})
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
.settings-intro{padding:0 3px 1px}
.settings-kicker{display:block;font-size:8px;letter-spacing:.14em;color:#a0b1b9}
.settings-intro p{margin:6px 0 0;font-size:11px;line-height:1.8;color:#8ba2b1}

.settings-card{padding:12px 13px 14px;border:1px solid #e2ebf0;border-radius:12px;background:#fbfcf9}
.settings-tabs{display:flex;gap:3px;padding:3px;border:1px solid #e2ebf0;border-radius:10px;background:#f2f7f9;overflow-x:auto;scrollbar-width:none}
.settings-tabs::-webkit-scrollbar{display:none}
.settings-tab{flex:1 1 0;min-width:88px;display:flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 8px;border:0;border-radius:7px;background:transparent;color:#8ba1b1;font:11px/1.2 inherit;cursor:pointer;transition:background .16s,color .16s,box-shadow .16s}
.settings-tab>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tab-icon{flex:none;width:16px;height:16px}
@media(hover:hover){.settings-tab:hover{color:#5d7f94}}
.settings-tab.active{background:#fff;color:#54798f;box-shadow:0 1px 2px #56748a14}
.settings-tab:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}
.settings-caption{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:11px 2px 9px}
.settings-caption p{margin:0;font-size:10px;line-height:1.5;color:#9db0bc}
.settings-current{flex:none;max-width:122px;padding:3px 8px;border:1px solid #dde8ee;border-radius:999px;background:#f4f9fb;color:#7e9caf;font-size:9.5px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.scene-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.scene-card{position:relative;display:flex;align-items:center;gap:8px;min-height:50px;padding:7px 22px 7px 9px;border:1px solid #e4edf2;border-radius:9px;background:#fff;color:#7c94a5;text-align:left;font:inherit;transition:background .16s,border-color .16s,color .16s}
.scene-card.random{grid-column:1/-1}
.scene-seal{flex:none;display:grid;place-items:center;width:29px;height:29px;border-radius:8px;background:#edf4f8;color:#7b9cb1;font-size:13px;line-height:1}
.scene-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.scene-copy strong,.scene-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.scene-copy strong{font-size:11.5px;font-weight:400;line-height:1.4;color:inherit}
.scene-copy small{font-size:9.5px;line-height:1.4;color:#a3b4bf}
.scene-check,.dog-check{position:absolute;right:7px;top:7px;display:grid;place-items:center;width:14px;height:14px;border:1px solid #dce7ed;border-radius:50%;background:#fbfcf9;color:transparent;font-size:8px;line-height:1}
.tone-rose .scene-seal{background:#f7f0f1;color:#a98d98}
.tone-plum .scene-seal{background:#f4eef6;color:#9582a4}
@media(hover:hover){.scene-card:hover{background:#f4f9fb;border-color:#cfdfe9}}
.scene-card:focus-visible,.dog-card:focus-visible,.interval-segments button:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}
.scene-card.active{border-color:#b9d5e4;background:#eef6fa;color:#527b94}
.scene-card.active .scene-check{background:#7fa6bd;border-color:#7fa6bd;color:#fff}

.dog-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}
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
.interval-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}
.interval-head>span{font-size:10.5px;color:#7d97a8}
.interval-head small{font-size:9.5px;line-height:1.5;color:#a3b4bf;text-align:right}
.interval-segments{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;padding:3px;border:1px solid #e2ebf0;border-radius:9px;background:#f3f7f9}
.interval-segments button{padding:7px 2px;border:0;border-radius:6px;background:transparent;color:#8ba1b1;font:10px/1.2 inherit;cursor:pointer;transition:background .16s,color .16s,box-shadow .16s}
@media(hover:hover){.interval-segments button:hover{color:#5d7f94}}
.interval-segments button.active{background:#fff;color:#54798f;box-shadow:0 1px 2px #56748a14}

.settings-note{margin:0;padding:0 4px;text-align:center;font-size:10px;line-height:1.7;color:#9cafbb;transition:color .2s}
.settings-note.flash{color:#6f8f7d}

.settings-reset{flex:0 0 auto!important;min-height:42px;padding-inline:14px;border-color:transparent!important;background:transparent!important;color:#93a9b7!important}
.settings-done{flex:0 0 132px!important;min-height:42px;margin-left:auto}
@media(hover:hover){.settings-reset:hover{background:#eef4f6!important}}
@media(max-width:520px){
  .settings-card{padding:11px 10px 12px}
  .settings-tab{min-height:33px;font-size:10.5px}
  .settings-caption{margin:10px 1px 8px}
  .scene-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .scene-card{min-height:50px;padding-right:20px}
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
  .settings-btn,.settings-icon,.scene-card,.dog-card,.interval-segments button{transition:none}
}
</style>
