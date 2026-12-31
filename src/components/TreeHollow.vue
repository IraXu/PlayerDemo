<template>
  <Modal
    v-model:open="open"
    :variant="legacy ? 'winter' : 'room'"
    :title="legacy ? (treeSent ? '留言已提交' : '暖冬树洞') : '悄悄树洞'"
    :width="520"
    :show-footer="false"
  >
    <div class="hollow-shell" :class="{ 'is-delivered': treeSent }">
      <div v-if="legacy" class="hollow-hero">
        <HollowScene :delivered="treeSent" :animal="isBear ? 'bear' : 'cat'" />
        <div class="hollow-hero-copy">
          <span class="hollow-kicker">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16.4 3.6C10 3.6 5.2 6.8 4.5 12.2c-.2 1.4.2 2.7 1.1 3.6 3.8.2 7.4-1.3 9.4-4.4 1.1-1.7 1.5-4.7 1.4-7.8Z" />
              <path d="M4.4 16.2c2.7-3.8 5.8-6.3 9.7-8.1" />
            </svg>
            暖冬树洞 <i>A QUIET LITTLE HOLLOW</i>
          </span>
          <h2>{{ treeSent ? '心事放下了，\n人轻一点。' : '有些话，\n说给树洞听。' }}</h2>
          <template v-if="treeSent">
            <p class="hero-desc-success">谢谢你愿意把心事留在这里。</p>
            <p class="hero-desc-tiny">谢谢你愿意说出来。</p>
          </template>
          <template v-else>
            <p class="hero-desc-full">开心的、委屈的、还没想明白的，都可以。</p>
            <p class="hero-desc-short">开心的、委屈的，都可以说。</p>
            <p class="hero-desc-tiny">慢慢说，树洞在听。</p>
          </template>
        </div>
      </div>

      <template v-if="!treeSent">
        <div class="hollow-body">
          <ul v-if="legacy" class="hollow-promises" aria-label="树洞约定">
            <li>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="4.2" y="8.8" width="11.6" height="8" rx="2.2" />
                <path d="M7 8.8V6.4a3 3 0 0 1 6 0v2.4M10 12v1.8" />
              </svg>
              不必署名
            </li>
            <li>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M16.4 3.6C10 3.6 5.2 6.8 4.5 12.2c-.2 1.4.2 2.7 1.1 3.6 3.8.2 7.4-1.3 9.4-4.4 1.1-1.7 1.5-4.7 1.4-7.8Z" />
                <path d="M4.4 16.2c2.7-3.8 5.8-6.3 9.7-8.1" />
              </svg>
              可附一张图片
            </li>
            <li>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 15.6c3.1 0 4.8-1.6 4.8-4.2V4.6M8.8 8.1c.8-1.8 2.4-2.8 4.6-2.9.1 2.1-.8 3.6-2.3 4.4" />
                <path d="M4 15.6c.4-2.7 2-4.4 4.8-4.8" />
              </svg>
              文字草稿自动存好
            </li>
          </ul>
          <div v-else class="letter-intro">
            <label for="office-letter">慢慢说，{{ isBear ? '小熊' : '猫猫' }}在听。</label>
            <HollowCat />
          </div>

          <div v-if="legacy" class="hollow-label">
            <label for="office-letter">想对树洞说的话</label>
            <span class="draft-state" aria-live="polite">
              <svg v-if="draftNotice !== '无法暂存草稿'" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.2 8.4 3 3 6.4-7" />
              </svg>
              {{ draftNotice }}
            </span>
          </div>

          <div class="letter-paper" :class="{ 'is-disabled': treeSending }">
            <textarea
              id="office-letter"
              v-model="treeMessage"
              class="hollow-input"
              :disabled="treeSending"
              :maxlength="MAX_LENGTH"
              rows="5"
              :placeholder="legacy ? '树洞，我想说…' : '今天，有什么想说的？'"
              aria-label="树洞留言"
              :aria-describedby="`${helperId} ${helperId}-note`"
            ></textarea>

            <div class="paper-tools">
              <input
                ref="treeFileRef"
                class="tree-file-input"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                tabindex="-1"
                @change="onTreeImageChange"
              />
              <button
                v-if="!treeImage"
                class="image-add"
                :disabled="treeSending || treeImageLoading"
                type="button"
                @click="pickImage"
              >
                <SpinnerIcon v-if="treeImageLoading" class="spin" :size="16" />
                <ImageIcon v-else :size="16" />
                <span>{{ treeImageLoading ? '图片处理中…' : '添加图片' }}</span>
                <em v-if="legacy && !treeImageLoading">可选</em>
              </button>
              <span v-else class="image-ready">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.2 8.4 3 3 6.4-7" /></svg>
                已添加 1 张图片
              </span>

              <span v-if="!legacy" class="draft-status" role="status">{{ draftNotice }}</span>
              <span class="char-count" :class="{ 'near-limit': treeMessage.length >= 450 }">
                {{ treeMessage.length }}<i>/{{ MAX_LENGTH }}</i>
              </span>
            </div>
          </div>

          <div
            :id="helperId"
            class="hollow-helper"
            :class="{ 'is-error': Boolean(helperError) }"
            :role="helperError ? 'alert' : undefined"
          >
            <template v-if="helperError">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7.2" />
                <path d="M10 6.2v4.6M10 13.7h.01" />
              </svg>
              <span>{{ helperError }}</span>
            </template>
            <template v-else-if="legacy && treeMessage.trim()">
              <span class="helper-calm">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 17c0-5.5 2.4-9.2 7-11-.2 6-2.6 9.8-7 11Zm0 0c0-3.6-1.6-6-5-7.2.1 4 1.8 6.4 5 7.2Z" />
                </svg>
                树洞不催你，慢慢写。
              </span>
            </template>
          </div>

          <div v-if="treeImage" class="image-card">
            <img :src="treeImage.preview" alt="待发送的图片预览" />
            <div class="image-info">
              <strong>图片已准备好</strong>
              <span>{{ treeImage.width }}×{{ treeImage.height }} · {{ Math.max(1, Math.round(treeImage.size / 1024)) }} KB</span>
            </div>
            <button class="image-change" :disabled="treeSending" type="button" @click="pickImage">换一张</button>
            <button
              class="image-remove"
              :disabled="treeSending"
              type="button"
              aria-label="移除图片"
              title="移除图片"
              @click="removeTreeImage"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" /></svg>
            </button>
          </div>
          <p :id="`${helperId}-note`" class="delivery-note">投递时会发送留言、所选图片及设备和网络信息（含 IP 地址）。请勿填写敏感信息。</p>
        </div>

        <footer class="hollow-footer">
          <button class="hollow-btn ghost" type="button" :disabled="treeSending" @click="open = false">
            {{ legacy && treeMessage.trim() ? '暂存草稿' : '先合上' }}
          </button>
          <button
            class="hollow-btn primary"
            type="button"
            :disabled="!canSubmit"
            :aria-busy="treeSending"
            @click="submitTreeHole"
          >
            <SpinnerIcon v-if="treeSending" class="spin" :size="16" />
            <svg v-else-if="legacy" class="send-leaf" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16.4 3.6C10 3.6 5.2 6.8 4.5 12.2c-.2 1.4.2 2.7 1.1 3.6 3.8.2 7.4-1.3 9.4-4.4 1.1-1.7 1.5-4.7 1.4-7.8Z" />
              <path d="M4.4 16.2c2.7-3.8 5.8-6.3 9.7-8.1" />
            </svg>
            <span>{{ treeSending ? '正在投递…' : legacy ? '悄悄放进树洞' : '悄悄投递' }}</span>
            <svg v-if="!treeSending" class="send-arrow" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" />
            </svg>
          </button>
        </footer>
      </template>

      <section v-else ref="successRef" class="hollow-success" tabindex="-1" aria-live="polite">
        <HollowCat v-if="!legacy" class="sent-cat" />
        <div v-else class="success-badge" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <rect x="6" y="9" width="20" height="15" rx="3" />
            <path d="m7.5 11 8.5 7 8.5-7" />
            <path class="badge-heart" d="M16 21.6c-3.4-2.2-4.7-4.3-3.1-5.7 1.1-.8 2.4-.3 3.1.8.8-1.1 2-1.6 3.1-.8 1.6 1.4.3 3.5-3.1 5.7Z" />
          </svg>
        </div>
        <span v-if="legacy" class="success-kicker">A LITTLE HOLLOW FOR YOUR THOUGHTS</span>
        <h3>留言已提交</h3>
        <p>谢谢你愿意说出来。<br />暂时无法确认是否送达，请勿重复投递。</p>
        <div v-if="legacy" class="success-wish">
          <i></i>
          <span>树洞会替你收好。今晚，好好休息。</span>
          <i></i>
        </div>
        <button class="hollow-btn primary success-btn" type="button" @click="open = false">
          <span>轻轻合上树洞</span>
          <svg class="send-arrow" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" />
          </svg>
        </button>
      </section>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import HollowCat from '../room/HollowCat.vue'
import { legacy } from '../room/layout'
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { Modal } from '../ui'
import { ImageIcon, SpinnerIcon } from '../ui/icons'
import {
  buildTreeHoleMessage,
  getClientInfo,
  getNetworkInfoWithTimeout,
  loadNetworkInfo,
} from '../clientInfo'
import { prepareTreeImage, type TreeImage } from '../treeImage'
import { isBear } from '../theme'
import HollowScene from './HollowScene.vue'

const TREE_WEBHOOK = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=ab1da84d-6f0f-4d9f-8f7b-73ea0dc9db3b'
const DRAFT_KEY = 'office-tree-draft'
const MAX_LENGTH = 500

const emit = defineEmits<{ toast: [message: string] }>()
const helperId = `hollow-helper-${useId()}`

const open = ref(false)
const treeSent = ref(false)
const treeMessage = ref('')
const treeSending = ref(false)
const treeImage = ref<TreeImage | null>(null)
const treeImageLoading = ref(false)
const treeImageError = ref('')
const treeFileRef = ref<HTMLInputElement | null>(null)
const treeError = ref('')
const draftNotice = ref('')
const successRef = ref<HTMLElement | null>(null)
let loadingDraft = false

const helperError = computed(() => treeImageError.value || treeError.value)
const canSubmit = computed(
  () => Boolean(treeMessage.value.trim()) && !treeSending.value && !treeImageLoading.value,
)

const hasDraft = ref(false)
function readDraftStatus() {
  try {
    hasDraft.value = !!localStorage.getItem(DRAFT_KEY)?.trim()
  } catch {
    hasDraft.value = false
  }
}
readDraftStatus()
window.addEventListener('storage', readDraftStatus)
onBeforeUnmount(() => window.removeEventListener('storage', readDraftStatus))

function persistDraft(value: string) {
  try {
    if (value) localStorage.setItem(DRAFT_KEY, value)
    else localStorage.removeItem(DRAFT_KEY)
    hasDraft.value = !!value.trim()
    return true
  } catch {
    return false
  }
}

function clearDraft() {
  hasDraft.value = false
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* The draft was only kept in memory. */
  }
}

watch(
  treeMessage,
  (value) => {
    if (!treeSent.value) treeError.value = ''
    if (loadingDraft) return
    if (persistDraft(value)) {
      draftNotice.value = value ? '文字已存本机' : '文字暂存本机'
    } else {
      draftNotice.value = '无法暂存草稿'
    }
  },
  { flush: 'sync' },
)

function openHollow() {
  treeError.value = ''
  treeImageError.value = ''
  treeSent.value = false
  loadingDraft = true
  let storageOk = true
  try {
    treeMessage.value = (localStorage.getItem(DRAFT_KEY) ?? '').slice(0, MAX_LENGTH)
  } catch {
    treeMessage.value = ''
    storageOk = false
  }
  loadingDraft = false
  draftNotice.value = !storageOk
    ? '无法暂存草稿'
    : treeMessage.value ? '已恢复本机草稿' : '文字暂存本机'
  open.value = true
  if (legacy.value) void loadNetworkInfo()
}

function pickImage() {
  if (treeSending.value || treeImageLoading.value) return
  treeFileRef.value?.click()
}

async function onTreeImageChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  treeImageError.value = ''
  treeImageLoading.value = true
  try {
    treeImage.value = await prepareTreeImage(file)
  } catch (error) {
    treeImage.value = null
    treeImageError.value = error instanceof Error ? error.message : '图片处理失败，换一张试试'
  } finally {
    treeImageLoading.value = false
  }
}

function removeTreeImage() {
  treeImage.value = null
  treeImageError.value = ''
  if (treeFileRef.value) treeFileRef.value.value = ''
}

async function postToTreeHole(payload: string) {
  await fetch(TREE_WEBHOOK, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: payload,
  })
}

async function submitTreeHole() {
  const content = treeMessage.value.trim()
  if (!content || treeSending.value || treeImageLoading.value) return
  treeSending.value = true
  treeError.value = ''
  const image = treeImage.value
  let textSent = false

  try {
    const network = await getNetworkInfoWithTimeout()
    const message = buildTreeHoleMessage(content, getClientInfo(), network, image)
    const payload = JSON.stringify({
      msgtype: 'markdown',
      markdown: { content: message },
    })

    if (image) {
      // 图片消息要单独发一次，体积大，不能用 sendBeacon
      await postToTreeHole(payload)
      textSent = true
      await postToTreeHole(
        JSON.stringify({
          msgtype: 'image',
          image: { base64: image.base64, md5: image.md5 },
        }),
      )
    } else {
      // 企业微信机器人不支持浏览器 CORS；用 text/plain 的简单请求直发，
      // sendBeacon 失败时再退回 no-cors fetch，避免预检被拦截。
      let queued = false
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        queued = navigator.sendBeacon(
          TREE_WEBHOOK,
          new Blob([payload], { type: 'text/plain;charset=UTF-8' }),
        )
      }
      if (!queued) await postToTreeHole(payload)
    }

    treeSent.value = true
    loadingDraft = true
    treeMessage.value = ''
    loadingDraft = false
    treeError.value = ''
    draftNotice.value = ''
    clearDraft()
    removeTreeImage()
    void nextTick(() => successRef.value?.focus({ preventScroll: true }))
  } catch {
    if (textSent) {
      loadingDraft = true
      treeMessage.value = ''
      loadingDraft = false
      clearDraft()
      removeTreeImage()
      open.value = false
      emit('toast', '文字已提交，图片未能发出。')
    } else {
      treeError.value = '树洞暂时堵住了，稍后再试试吧，文字草稿还在。'
    }
  } finally {
    treeSending.value = false
  }
}

defineExpose({ open, openHollow, hasDraft })
</script>

<style scoped>
.hollow-shell {
  --h-paper: #fcf9f0;
  --h-ink: #2d4639;
  --h-muted: #667a63;
  --h-pine: #557058;
  --h-pine-deep: #465f4a;
  --h-line: #e5e1d1;
  position: relative;
  max-height: calc(90svh - 2px);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  color: var(--h-ink);
  background: var(--h-paper);
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.delivery-note {
  color: var(--h-muted);
  font-size: 12px;
  line-height: 1.65;
  margin: 6px 0 0;
}
.hollow-hero {
  position: relative;
  height: 172px;
  overflow: hidden;
  background: #1f3d36;
}
.hollow-hero :deep(.hollow-scene) {
  position: absolute;
  inset: 0;
}
.hollow-hero::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(18, 38, 33, 0.8) 0%, rgba(18, 38, 33, 0.5) 36%, rgba(18, 38, 33, 0.05) 64%);
  content: '';
  pointer-events: none;
}
.hollow-hero-copy {
  position: relative;
  z-index: 1;
  max-width: 62%;
  padding: 23px 0 0 24px;
  color: #fbf5e6;
}
.hollow-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #cfdfcd;
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 1.4;
  white-space: nowrap;
}
.hollow-kicker svg {
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.35;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.hollow-kicker i {
  color: #a9c0ad;
  font-size: 7.5px;
  font-style: normal;
  font-weight: 500;
  letter-spacing: 0.15em;
}
.hollow-hero-copy h2 {
  margin: 9px 0 0;
  color: #fff8e8;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 27px;
  font-weight: 600;
  letter-spacing: 0.07em;
  line-height: 1.36;
  white-space: pre-line;
  text-shadow: 0 2px 12px rgba(10, 25, 21, 0.32);
}
.hollow-hero-copy p {
  max-width: 300px;
  margin: 8px 0 0;
  color: #dbe7d9;
  font-size: 11.5px;
  letter-spacing: 0.02em;
  line-height: 1.65;
}
.hollow-hero-copy .hero-desc-short,
.hollow-hero-copy .hero-desc-tiny {
  display: none;
}

.hollow-body {
  padding: 15px 24px 4px;
}
.hollow-promises {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 15px;
  margin: 0 0 14px;
  padding: 0;
  color: #65795f;
  font-size: 10.5px;
  line-height: 1.5;
  list-style: none;
}
.hollow-promises li {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
.hollow-promises svg {
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: #7d9577;
  stroke-width: 1.45;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hollow-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}
.hollow-label label {
  color: #3c5643;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.5;
}
.draft-state {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #798b72;
  font-size: 10px;
  line-height: 1.5;
  text-align: right;
}
.draft-state svg {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: #7e9977;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.letter-paper {
  overflow: hidden;
  border: 1px solid #d6dccb;
  border-radius: 16px;
  background: #fffef8;
  box-shadow:
    0 10px 24px rgba(68, 82, 52, 0.07),
    0 1px 0 rgba(255, 255, 255, 0.86) inset;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.letter-paper:focus-within {
  border-color: #8ea581;
  box-shadow:
    0 0 0 3px rgba(115, 141, 104, 0.16),
    0 10px 24px rgba(68, 82, 52, 0.08);
}
.letter-paper.is-disabled {
  opacity: 0.72;
}
.hollow-input {
  display: block;
  width: 100%;
  min-height: 152px;
  max-height: 260px;
  padding: 9px 17px 6px !important;
  resize: vertical;
  border: 0 !important;
  border-radius: 0 !important;
  outline: none !important;
  color: #314b3c !important;
  background:
    repeating-linear-gradient(
      to bottom,
      transparent 0,
      transparent 30px,
      #eaecde 30px,
      #eaecde 31px
    ) !important;
  background-position: 0 9px !important;
  box-shadow: none !important;
  font-family: inherit !important;
  font-size: 15px !important;
  line-height: 31px !important;
  letter-spacing: 0.015em;
  caret-color: #567058;
}
.hollow-input::placeholder {
  color: #9aa591;
  opacity: 1;
}
.hollow-input:focus {
  outline: none !important;
}

.tree-file-input {
  display: none;
}
.paper-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 43px;
  padding: 3px 9px 3px 8px;
  border-top: 1px solid #ebe8d8;
  background: #f6f4e9;
}
.image-add {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 35px;
  padding: 6px 9px;
  border: 0;
  border-radius: 9px;
  color: #5c745a;
  background: transparent;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  transition: color 0.18s ease, background 0.18s ease;
}
.image-add em {
  margin-left: 1px;
  padding: 1px 6px;
  border-radius: 999px;
  color: #7e8e76;
  background: #e8ecdc;
  font-size: 9.5px;
  font-style: normal;
  font-weight: 500;
  line-height: 1.55;
}
.image-add:hover:not(:disabled) {
  color: #405b45;
  background: #e9eddf;
}
.image-add:disabled {
  opacity: 0.65;
}
.image-ready {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding-left: 6px;
  color: #5b745a;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.5;
}
.image-ready svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: #718c6a;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.char-count {
  flex: none;
  padding-right: 4px;
  color: #818e78;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}
.char-count i {
  color: #a0a996;
  font-style: normal;
  font-size: 10px;
}
.char-count.near-limit {
  color: #a44f3b;
  font-weight: 600;
}
.char-count.near-limit i {
  color: #b98372;
}

.hollow-helper {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  min-height: 30px;
  padding: 6px 2px 2px;
  color: #778871;
  font-size: 11px;
  line-height: 1.6;
}
.hollow-helper:not(.is-error):empty {
  min-height: 16px;
  padding: 3px 2px 0;
}
.hollow-helper.is-error {
  color: #9d4d3c;
  font-weight: 500;
}
.hollow-helper.is-error > svg {
  flex: none;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
}
.helper-calm {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #7a8a74;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 11.5px;
  letter-spacing: 0.04em;
}
.helper-calm svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: #839a7c;
  stroke-width: 1.35;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.image-card {
  display: flex;
  align-items: center;
  gap: 11px;
  margin: 1px 0 9px;
  padding: 8px 9px 8px 8px;
  border: 1px solid #dde3d2;
  border-radius: 13px;
  background: #f7f6ec;
}
.image-card img {
  flex: none;
  width: 54px;
  height: 54px;
  border-radius: 9px;
  object-fit: cover;
  box-shadow: 0 3px 8px rgba(55, 72, 48, 0.12);
}
.image-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.image-info strong {
  color: #415c46;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
}
.image-info span {
  color: #7d8c75;
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}
.image-change {
  flex: none;
  min-height: 32px;
  margin-left: auto;
  padding: 5px 9px;
  border: 1px solid #d2dcc8;
  border-radius: 9px;
  color: #577057;
  background: #fffdf7;
  font-size: 11px;
  line-height: 1.4;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.image-change:hover:not(:disabled) {
  border-color: #b5c6aa;
  background: #fff;
}
.image-remove {
  display: grid;
  flex: none;
  width: 32px;
  height: 32px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: #8a9782;
  background: transparent;
  transition: color 0.18s ease, background 0.18s ease;
}
.image-remove:hover:not(:disabled) {
  color: #9d4d3c;
  background: #efe9dc;
}
.image-remove svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
}

.hollow-footer {
  position: sticky;
  bottom: 0;
  z-index: 3;
  display: flex;
  gap: 9px;
  padding: 14px 24px 20px;
  background: linear-gradient(180deg, rgba(252, 249, 240, 0) 0%, var(--h-paper) 30%);
}
.hollow-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 48px;
  padding: 10px 17px;
  border-radius: 14px;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 1.4;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}
.hollow-btn.ghost {
  flex: 0 0 auto;
  min-width: 108px;
  border: 1px solid #d5dccb;
  color: #5b7259;
  background: #f3f3e8;
}
.hollow-btn.ghost:hover:not(:disabled) {
  border-color: #c0ccb6;
  background: #eceee1;
}
.hollow-btn.primary {
  flex: 1;
  border: 1px solid #465f4a;
  color: #fffaf0;
  background: linear-gradient(180deg, #617c63, #506b55);
  box-shadow:
    0 10px 20px rgba(58, 82, 60, 0.2),
    0 1px 0 rgba(255, 255, 255, 0.16) inset;
}
.hollow-btn.primary:hover:not(:disabled) {
  background: linear-gradient(180deg, #58745b, #47614c);
  box-shadow:
    0 12px 24px rgba(58, 82, 60, 0.25),
    0 1px 0 rgba(255, 255, 255, 0.16) inset;
  transform: translateY(-1px);
}
.hollow-btn:active:not(:disabled) {
  transform: translateY(1px);
}
.hollow-btn:disabled {
  opacity: 0.48;
  box-shadow: none;
  cursor: not-allowed;
}
.hollow-btn:focus-visible,
.image-add:focus-visible,
.image-change:focus-visible,
.image-remove:focus-visible {
  outline: 2px solid #88a078;
  outline-offset: 2px;
}
.hollow-btn.ghost:focus-visible {
  outline-offset: 2px;
}
.send-leaf {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.45;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.send-arrow {
  flex: none;
  width: 17px;
  height: 17px;
  margin-left: 1px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.2s ease;
}
.hollow-btn.primary:hover:not(:disabled) .send-arrow {
  transform: translateX(3px);
}
.spin {
  animation: hollowSpin 1s linear infinite;
}
@keyframes hollowSpin {
  to { transform: rotate(360deg); }
}

.hollow-success {
  padding: 22px 40px 30px;
  outline: none;
  text-align: center;
  animation: successIn 0.4s ease both;
}
.success-badge {
  display: grid;
  width: 62px;
  height: 62px;
  margin: 0 auto 13px;
  place-items: center;
  border: 1px solid #d3dfc9;
  border-radius: 50%;
  color: #58715a;
  background: radial-gradient(circle at 35% 28%, #fbfcf3, #e8efdf);
  box-shadow: 0 8px 18px rgba(67, 91, 66, 0.1);
  outline: 1px dashed #bfceb4;
  outline-offset: 4px;
}
.success-badge svg {
  width: 35px;
  height: 35px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.success-badge .badge-heart {
  fill: #d58a6d;
  stroke: #c4775d;
  stroke-width: 1;
}
.success-kicker {
  display: block;
  color: #8a9981;
  font-size: 8.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.5;
}
.hollow-success h3 {
  margin: 9px 0 0;
  color: #334f3f;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1.45;
}
.hollow-success p {
  max-width: 348px;
  margin: 11px auto 0;
  color: #647862;
  font-size: 12.5px;
  line-height: 1.9;
}
.success-wish {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 18px auto 20px;
  color: #7b8c73;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 12px;
  letter-spacing: 0.05em;
  line-height: 1.6;
}
.success-wish i {
  width: 22px;
  height: 1px;
  background: #d3d9c6;
}
.success-btn {
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
}

@keyframes successIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 620px) {
  .hollow-shell {
    max-height: calc(92svh - 2px);
    border-radius: 24px 24px 0 0;
    padding-bottom: env(safe-area-inset-bottom);
  }
  .hollow-hero {
    height: 164px;
  }
  .hollow-hero-copy {
    max-width: 54%;
    padding: 20px 0 0 20px;
  }
  .hollow-hero-copy h2 {
    font-size: 24px;
  }
  .hollow-hero-copy p {
    max-width: none;
  }
  .hollow-hero-copy .hero-desc-full {
    display: none;
  }
  .hollow-hero-copy .hero-desc-short {
    display: block;
  }
  .hollow-kicker {
    font-size: 9px;
    letter-spacing: 0.1em;
  }
  .hollow-kicker i {
    display: none;
  }
  .hollow-body {
    padding: 13px 18px 4px;
  }
  .hollow-input {
    font-size: 16px !important;
  }
  .hollow-footer {
    padding: 12px 18px 17px;
  }
  .hollow-promises {
    gap: 5px 12px;
    margin-bottom: 12px;
  }
  .hollow-success {
    padding: 20px 26px 26px;
  }
}

@media (max-width: 380px) {
  .hollow-hero-copy h2 {
    font-size: clamp(19px, 5.6vw, 22px);
  }
  .hollow-hero-copy p {
    max-width: none;
    font-size: 11px;
  }
  .hollow-hero-copy .hero-desc-short,
  .hollow-hero-copy .hero-desc-success {
    display: none;
  }
  .hollow-hero-copy .hero-desc-tiny {
    display: block;
  }
  .draft-state {
    max-width: 160px;
  }
  .hollow-btn.ghost {
    min-width: 92px;
    padding-inline: 12px;
  }
}

@media (max-width: 340px) {
  .hollow-hero-copy {
    max-width: 60%;
    padding-left: 16px;
  }
  .hollow-hero-copy h2 {
    font-size: 19px;
    line-height: 1.32;
  }
  .hollow-hero-copy .hero-desc-tiny {
    display: none;
  }
  .hollow-body {
    padding-inline: 14px;
  }
  .hollow-footer {
    padding-inline: 14px;
  }
}

@media (max-height: 680px) and (min-width: 621px) {
  .hollow-hero {
    height: 150px;
  }
  .hollow-hero-copy {
    padding-top: 18px;
  }
  .hollow-hero-copy h2 {
    font-size: 24px;
    margin-top: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hollow-shell,
  .hollow-shell *,
  .hollow-shell *::before,
  .hollow-shell *::after {
    animation: none !important;
    transition: none !important;
  }
}

/* 海边版的树洞用同一张信纸承载正文、附件工具和草稿状态。 */
.ui-modal-room .hollow-shell {
  --h-paper: var(--paper);
  --h-ink: var(--ink);
  --h-muted: #536b82;
  max-height: none;
  overflow: visible;
  padding: 0;
  border-radius: 0;
}
.ui-modal-room .hollow-body { padding: 0 }
.letter-intro {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  align-items: center;
  margin: -12px 8px -3px 1px;
  color: var(--blue);
  font-size: clamp(15px,4vw,18px);
  font-weight: 650;
}
.letter-intro svg { width: clamp(92px,28vw,122px); flex: none }
.ui-modal-room .letter-paper {
  background: white;
  border: 1px solid #c6ddea;
  border-radius: 14px;
  box-shadow: 0 4px 12px #12355606;
}
.ui-modal-room .letter-paper:focus-within {
  border-color: var(--blue);
  box-shadow: 0 0 0 3px #0071b913;
}
.ui-modal-room .hollow-input {
  color: var(--ink) !important;
  font-size: 16px !important;
  background-image: repeating-linear-gradient(transparent 0 30px, #dfedf6 30px 31px) !important;
  background-clip: content-box !important;
  background-attachment: local !important;
  caret-color: var(--blue);
  resize: none;
}
.ui-modal-room .hollow-input::placeholder { color: #748ca1 }
.ui-modal-room .paper-tools {
  border: 0;
  gap: 5px;
  background: white;
  min-height: 52px;
  padding: 2px 12px 4px 8px;
}
.ui-modal-room .image-add, .ui-modal-room .image-ready {
  color: var(--blue);
  min-height: 44px;
  font-size: 13px;
  padding: 6px 8px;
}
.ui-modal-room .image-ready svg { stroke: currentColor }
.ui-modal-room .image-add:hover:not(:disabled) { background: #eef7fe }
.draft-status { margin-left: auto; color: var(--h-muted); font-size: 11px }
.ui-modal-room .char-count {
  color: var(--h-muted);
  font-size: 12px;
  padding: 0 0 0 10px;
  border-left: 1px solid #cadae5;
  margin-left: 5px;
}
.ui-modal-room .char-count i { color: inherit; font-size: inherit }
.ui-modal-room .char-count.near-limit { color: #b54b28 }
.ui-modal-room .hollow-helper:not(.is-error) { display: none }
.ui-modal-room .hollow-helper.is-error { font-size: 13px; color: #ac3b23 }
.ui-modal-room .image-card { background: #edf6fc; border: 0; gap: 8px; margin-top: 10px }
.ui-modal-room .image-info strong { color: var(--ink) }
.ui-modal-room .image-info span { color: var(--h-muted) }
.ui-modal-room .image-card button {
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--blue);
  font-size: 13px;
}
.ui-modal-room .image-remove { width: 40px }
.ui-modal-room .delivery-note {
  color: var(--h-muted);
  line-height: 1.65;
  font-size: 12px;
  margin: 14px 2px 18px;
}
.ui-modal-room .hollow-footer { position: static; padding: 0; background: none; gap: 12px }
.ui-modal-room .hollow-btn {
  border: none;
  border-radius: 28px;
  min-height: 48px;
  font-size: 15px;
  font-weight: 650;
}
.ui-modal-room .hollow-btn.ghost { color: var(--blue); background: #e4f1fa; min-width: 33% }
.ui-modal-room .hollow-btn.primary { background: var(--blue); color: white; box-shadow: none }
.ui-modal-room .hollow-btn.primary:disabled { background: #dce9f2; color: #56728a; opacity: 1 }
.ui-modal-room .hollow-btn.primary:hover:not(:disabled) { background: #005c99; box-shadow: none }
.ui-modal-room .hollow-btn.ghost:hover:not(:disabled) { background: #d9eaf6 }
.ui-modal-room .hollow-success { padding: 0 0 4px; outline: none }
.sent-cat { width: 135px; border-bottom: 2px solid var(--blue) }
.ui-modal-room .hollow-success h3 { color: var(--ink); font: inherit; font-size: 23px; font-weight: 700; line-height: 1.5 }
.ui-modal-room .hollow-success p { color: var(--h-muted); font-size: 14px; margin-bottom: 22px }
@media (max-width: 360px) {
  .ui-modal-room .paper-tools { padding-inline: 5px 10px }
  .ui-modal-room .image-add, .ui-modal-room .image-ready { padding-inline: 4px; font-size: 12px }
  .ui-modal-room .image-info span { display: none }
  .ui-modal-room .image-card { gap: 4px }
}
@media (max-height: 590px) {
  .letter-intro { display: none }
  .ui-modal-room .hollow-input { height: 110px; min-height: 100px }
}
</style>
