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

    <Modal :open="open" @update:open="closeSettings" :title="about ? '关于' : '设置'" :show-footer="!about" :width="560">
      <template v-if="about" #header><AboutHeader @back="about = false" /></template>
      <ProjectAbout v-if="about" />
      <div v-else class="settings-panel">
        <section class="settings-card">
          <div class="settings-tabs" role="group" aria-label="设置分类">
            <button class="settings-tab" :class="{ active: activeTab === 'cat' }" type="button" :aria-pressed="activeTab === 'cat'" @click="activeTab = 'cat'">
              <svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5.5 10.2 5.1 5.3q0-.9.9-.3L9.6 7.5q2.4-.8 4.8 0l3.6-2.5q.9-.6.9.3l-.4 4.9c2.6 6.5-.9 8.9-6.5 8.9s-9.1-2.4-6.5-8.9Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M9.4 14q-.8-1.1-1.6 0m7.4 0q-.8-1.1-1.6 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
              <span>首页小剧场</span>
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
            <button class="settings-tab" :class="{ active: activeTab === 'holiday' }" type="button" :aria-pressed="activeTab === 'holiday'" @click="activeTab = 'holiday'">
              <svg class="tab-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.4 14 9l5.6 2L14 13l-2 5.6L10 13l-5.6-2L10 9Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                <path d="M18.6 15.4 19.4 18l2.6.8-2.6.8-.8 2.6-.8-2.6L15.2 19l2.6-.8Z" fill="currentColor" opacity=".45"/>
              </svg>
              <span>节日限定</span>
            </button>
          </div>

          <div v-if="activeTab === 'cat'" class="feature-panel">
            <div class="feature-head">
              <div class="feature-title">
                <strong>首页小剧场</strong>
                <small>{{ homeTheaterEnabled ? '点小猫时演一出' : '已关闭，小猫会暂时躲起来' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: homeTheaterEnabled }"
                type="button"
                role="switch"
                :aria-checked="homeTheaterEnabled"
                :aria-label="'首页小剧场开关'"
                @click="toggleTheater"
              >
                <span class="power-track"><span class="power-knob"/></span>
              </button>
            </div>

            <div
              class="scene-grid"
              :class="{ locked: !homeTheaterEnabled }"
              role="group"
              :aria-label="homeTheaterEnabled ? '选择首页小剧场' : '选择首页小剧场，选择后自动开启'"
            >
              <button
                v-for="scene in sceneCards"
                :key="scene.id"
                class="scene-card"
                :class="{ active: sceneChoice === scene.id }"
                type="button"
                :aria-pressed="sceneChoice === scene.id"
                :title="scene.desc"
                :aria-label="`${scene.label}：${scene.desc}`"
                @click="chooseScene(scene.id)"
              >
                <span class="scene-seal" :class="`tone-${scene.tone}`" aria-hidden="true">{{ scene.seal }}</span>
                <span class="scene-copy"><strong>{{ scene.label }}</strong><small>{{ scene.short }}</small></span>
                <span class="scene-check" aria-hidden="true">✓</span>
              </button>
            </div>
            <p class="scene-more">持续更新中...</p>
          </div>
          <div v-else-if="activeTab === 'dog'" class="feature-panel">
            <div class="feature-head">
              <div class="feature-title">
                <strong>狗狗来访</strong>
                <small>{{ dogEnabled ? '偶尔来探头，逗它一下' : '已关闭，小狗不会再来' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: dogEnabled }"
                type="button"
                role="switch"
                :aria-checked="dogEnabled"
                :aria-label="'狗狗来访开关'"
                @click="toggleDogs"
              >
                <span class="power-track"><span class="power-knob"/></span>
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
          <div v-else class="feature-panel">
            <div class="feature-head">
              <div class="feature-title">
                <strong>冬日雪景</strong>
                <small>{{ showSnow ? '窗外飘雪，还能滚雪球堆雪人' : '已关闭，画面不再下雪' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: showSnow }"
                type="button"
                role="switch"
                :aria-checked="showSnow"
                aria-label="冬日雪景开关"
                @click="toggleSnow"
              >
                <span class="power-track"><span class="power-knob"/></span>
              </button>
            </div>

            <div class="feature-head holiday-theme-head">
              <div class="feature-title">
                <strong>节日主题限定</strong>
                <small>{{ holidayThemeEnabled ? '节日期间，小猫换上限定的装扮' : '已关闭，小猫一直保持日常装扮' }}</small>
              </div>
              <button
                class="feature-power"
                :class="{ on: holidayThemeEnabled }"
                type="button"
                role="switch"
                :aria-checked="holidayThemeEnabled"
                aria-label="节日主题限定开关"
                @click="toggleHolidayTheme"
              >
                <span class="power-track"><span class="power-knob"/></span>
              </button>
            </div>

            <div class="holiday-list" :class="{ locked: !holidayThemeEnabled }" role="group" aria-label="节日限定装扮">
              <div
                v-for="outfit in holidayOutfits"
                :key="outfit.id"
                class="holiday-card"
                :class="{ active: holidayOutfit?.id === outfit.id }"
              >
                <span class="holiday-seal" aria-hidden="true">{{ outfit.seal }}</span>
                <span class="holiday-copy">
                  <strong>{{ outfit.label }}小猫</strong>
                  <small>{{ outfit.dateLabel }} · {{ holidayStateLabel(outfit) }}</small>
                </span>
                <span class="holiday-actions">
                  <button
                    class="holiday-action"
                    type="button"
                    :disabled="!holidayThemeEnabled"
                    :aria-pressed="holidayPreview === outfit.id"
                    @click="toggleHolidayPreview(outfit.id)"
                  >{{ holidayPreview === outfit.id ? '收起' : '试穿' }}</button>
                  <button class="holiday-action go" type="button" @click="openHolidayPage(outfit)">看页面 ↗</button>
                </span>
              </div>
            </div>
            <p class="scene-more">节日期间点小猫，就能去看限定页面。</p>
          </div>
        </section>
        <div class="classic-links">
          <button class="to-seaside" @click="open = false; emit('switch')">界面风格<span>切换新版 ⇄</span></button>
          <PlayerCacheSetting />
          <button class="open-about" @click="about = true">关于<span>→</span></button>
        </div>
      </div>
      <template #footer>
        <ResetPreferences />
        <Button class="settings-done" type="primary" @click="open = false">完成</Button>
      </template>
    </Modal>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useBackLayer } from '../room/layout'
import ResetPreferences from '../room/ResetPreferences.vue'
import AboutHeader from '../room/AboutHeader.vue'
import ProjectAbout from '../room/ProjectAbout.vue'
import { Button, Modal } from '../ui'
import DogArtwork from './DogArtwork.vue'
import PlayerCacheSetting from './PlayerCacheSetting.vue'
import {
  dogIntervalOptions,
  dogOptions,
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
  setHomeTheaterEnabled,
  homeTheaterEnabled,
} from '../companion/settings'
import {
  daysUntilHoliday,
  holidayOutfit,
  holidayOutfits,
  holidayPageUrl,
  holidayPreview,
  holidayThemeEnabled,
  isHolidayToday,
  setHolidayThemeEnabled,
  setSnowEnabled,
  showSnow,
  toggleHolidayPreview,
  type HolidayOutfit,
} from '../companion/holiday'

const emit = defineEmits<{ switch: [] }>()
const open = ref(false)
const about = ref(false)
function closeSettings() {
  if (about.value) about.value = false
  else open.value = false
}
useBackLayer(() => open.value, () => { open.value = false }, { includeClassic: true })
useBackLayer(() => about.value, () => { about.value = false }, { includeClassic: true })
const activeTab = ref<'cat' | 'dog' | 'holiday'>('cat')
// 场景的展示信息集中在 selection.ts，新增剧目时这里不用再改。
const sceneCards = sceneOptions

function toggleTheater() {
  setHomeTheaterEnabled(!homeTheaterEnabled.value)
}
function toggleDogs() {
  setDogEnabled(!dogEnabled.value)
}
function chooseScene(id: SceneChoice) {
  // 关闭状态下点任一剧目，顺手把功能打开，少一步操作。
  if (!homeTheaterEnabled.value) setHomeTheaterEnabled(true)
  setSceneChoice(id)
}
function chooseDog(id: DogChoice) {
  if (!dogEnabled.value) setDogEnabled(true)
  setDogChoice(id)
}
function toggleSnow() {
  setSnowEnabled(!showSnow.value)
}
function toggleHolidayTheme() {
  setHolidayThemeEnabled(!holidayThemeEnabled.value)
}
/** 节日卡片上的状态：试穿 / 今天换装 / 还有几天 */
function holidayStateLabel(outfit: HolidayOutfit) {
  if (holidayPreview.value === outfit.id) return '试穿中'
  if (isHolidayToday(outfit)) return '今天换装'
  return `还有 ${daysUntilHoliday(outfit)} 天`
}
function openHolidayPage(outfit: HolidayOutfit) {
  window.open(holidayPageUrl(outfit), '_blank', 'noopener')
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

.classic-links > :deep(button){display:flex;align-items:center;justify-content:space-between;width:100%;padding:12px 6px;min-height:46px;color:inherit;background:none;border:0;border-top:1px solid #15304d20}
.classic-links span{font-size:13px}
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

.feature-panel{display:grid;gap:8px;margin-top:10px}
.feature-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 2px}
.holiday-theme-head{margin-top:4px;padding-top:12px;border-top:1px dashed #e3ecf1}
.feature-title{display:flex;align-items:baseline;gap:8px;min-width:0}
.feature-title strong{flex:none;font-size:12.5px;font-weight:500;line-height:1.4;color:#5d7c8f}
.feature-title small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9.8px;line-height:1.5;color:#8499a7}
.feature-power{flex:none;display:inline-flex;align-items:center;padding:6px 0;border:0;border-radius:8px;background:transparent;color:#8aa2b1;font:10px/1 inherit;cursor:pointer;transition:color .16s}
.power-track{position:relative;width:36px;height:20px;border-radius:999px;background:#d5e1e8;transition:background .2s}
.power-knob{position:absolute;left:2.5px;top:2.5px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #4f6b7a3d;transition:transform .22s cubic-bezier(.3,1.3,.4,1)}
.feature-power.on .power-track{background:#6f9fb7}
.feature-power.on .power-knob{transform:translateX(16px)}
.feature-power:focus-visible{outline:2px solid #9fbfd5;outline-offset:3px}
@media(hover:hover){.feature-power:hover{color:#5d7f94}}

.scene-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px;max-height:210px;overflow-y:auto;overscroll-behavior:contain;padding:1px 3px 1px 1px;scrollbar-width:thin;scrollbar-color:#cddde6 transparent}
.scene-grid.locked{opacity:.55}
.scene-grid::-webkit-scrollbar{width:6px}
.scene-grid::-webkit-scrollbar-thumb{border-radius:999px;background:#d6e3ea}
.scene-card{position:relative;display:flex;align-items:center;gap:6px;min-height:48px;padding:6px 14px 6px 6px;border:1px solid #e4edf2;border-radius:10px;background:#fff;color:#7c94a5;text-align:left;font:inherit;transition:background .16s,border-color .16s,color .16s,box-shadow .16s}
.scene-seal{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:7px;background:#edf4f8;color:#7b9cb1;font-size:11px;line-height:1}
.scene-copy{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.scene-copy strong,.scene-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.scene-copy strong{font-size:11px;font-weight:500;line-height:1.35;color:inherit}
.scene-copy small{font-size:9px;line-height:1.4;color:#92a5b1}
.scene-check,.dog-check{position:absolute;right:5px;top:5px;display:grid;place-items:center;width:12px;height:12px;border:1px solid #dce7ed;border-radius:50%;background:#fbfcf9;color:transparent;font-size:7px;line-height:1}
.tone-rose .scene-seal{background:#f7f0f1;color:#a98d98}
.tone-plum .scene-seal{background:#f4eef6;color:#9582a4}
@media(hover:hover){.scene-card:hover{background:#f4f9fb;border-color:#cfdfe9}}
.scene-card:focus-visible,.dog-card:focus-visible,.interval-segments button:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}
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

.holiday-list{display:grid;gap:7px}
.holiday-list.locked{opacity:.55}
.holiday-card{display:flex;align-items:center;gap:9px;padding:8px 9px;border:1px solid #e4edf2;border-radius:10px;background:#fff;transition:background .16s,border-color .16s}
.holiday-card.active{border-color:#e6cdc6;background:#fdf6f2}
.holiday-seal{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#f8efec;color:#b3736c;font-size:11px;line-height:1}
.holiday-copy{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.holiday-copy strong,.holiday-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.holiday-copy strong{font-size:11px;font-weight:500;line-height:1.35;color:#7c94a5}
.holiday-copy small{font-size:9px;line-height:1.4;color:#92a5b1}
.holiday-actions{display:flex;flex:none;gap:4px}
.holiday-action{padding:5px 8px;border:1px solid #e2ebf0;border-radius:7px;background:#f8fbfc;color:#7d97a8;font:9.5px/1 inherit;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s,color .16s}
@media(hover:hover){.holiday-action:hover:not(:disabled){background:#eff6f9;border-color:#cfdfe9;color:#54798f}}
.holiday-action:disabled{opacity:.5;cursor:not-allowed}
.holiday-action.go{background:#fdf6f2;border-color:#eedad3;color:#b0736c}
@media(hover:hover){.holiday-action.go:hover{background:#fbeee8;border-color:#e5c9c0}}
.holiday-action:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}

.settings-done{flex:0 0 132px!important;min-height:42px;margin-left:auto}
@media(max-width:520px){
  .settings-card{padding:11px 10px 12px}
  .settings-tab{min-height:33px;font-size:10.5px;gap:4px;padding-inline:4px;min-width:84px}
  .feature-head{padding:0 1px}
  .scene-grid{grid-template-columns:repeat(2,minmax(0,1fr));max-height:220px}
  .scene-card{min-height:48px}
  .dog-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .dog-avatar{width:44px;height:44px}
  .interval-head small{font-size:9px}
  .holiday-card{gap:7px;padding:7px 8px}
  .holiday-action{padding:5px 6px}
  .settings-done{flex:1 1 auto!important}
}
@media(max-width:720px){
  .settings-entry{padding-left:10px}
  .settings-btn{min-height:30px;margin-left:-5px;padding:0 5px;gap:5px;font-size:10.5px}
  .settings-icon{width:13px;height:13px}
}
@media(prefers-reduced-motion:reduce){
  .settings-btn,.settings-icon,.feature-power,.power-track,.power-knob,.scene-card,.dog-card,.interval-segments button,.holiday-card,.holiday-action{transition:none}
}
</style>
