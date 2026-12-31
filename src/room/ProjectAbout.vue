<template>
  <article class="about-project">
    <div class="story">
      <AboutShore class="shore" />
      <section class="letter">
        <h3>设计初衷</h3>
        <p>
          <span v-for="line in intent" :key="line[0]"
            ><span v-for="part in line" :key="part">{{ part }}</span></span
          >
        </p>
      </section>
    </div>
    <section class="history">
      <h3>更新日志</h3>
      <ol tabindex="0" aria-label="更新日志">
        <li v-for="entry in changes" :key="entry.date + entry.title">
          <time :datetime="entry.date">{{ entry.date.replaceAll('-', '.') }}</time>
          <strong>{{ entry.title }}</strong>
          <p v-for="paragraph in Array.isArray(entry.detail) ? entry.detail : [entry.detail]" :key="paragraph">
            {{ paragraph }}
          </p>
        </li>
      </ol>
    </section>
  </article>
</template>
<script setup lang="ts">
import AboutShore from './AboutShore.vue'

const intent = [
  ['从一段直播开始，', '隔着屏幕，', '十七也能陪猫猫', '一起晒太阳，', '等他喝水、睡觉、伸懒腰；'],
  ['希望十七能在陪猫、逗猫时', '忘却一切其他烦恼；'],
  ['祝愿十七一直开心～'],
]
// 按 main 的提交日期归纳面向访客的变化，同一轮改动用完成当天的日期。
const changes = [
  {
    date: '2026-12-31',
    title: 'v2.0.2 · 摸摸小猫，看看海',
    detail: [
      '轻点新版首页椅子上的小猫，它会蹭蹭头、摆摆尾巴，送你一颗小爱心。点按时也不会再出现方框了。',
      '窗外的海景跟着本地时间变换，从清晨、白天到黄昏、星夜。猫咖小憩里可以一眼看到猫签打卡进度、最近查过的天气和树洞草稿提醒，还能接着玩刚才的游戏。',
      '点下逗猫棒，猫猫伸爪的同时就开始连接直播，少等一会儿就能见到它。新旧界面也会按需加载，首次打开更轻快。',
      '全屏看猫时，3 秒没有操作，控制栏就会自动收起。轻点画面或移动鼠标就能唤回，手机上轻点画面也不会再退出全屏。',
    ],
  },
  {
    date: '2026-12-31',
    title: 'v2.0.1 · 优化播放体验',
    detail: [
      '看猫时，如果迟迟没有画面，播放器会更快切换到兼容模式，并记住这次选择，减少下次打开时的等待。',
      '直播画面长时间卡住时，播放器会自动尝试重连。',
      '已缓存过播放器组件时，联网打开新版后会自动下载并校验新组件，完成后清理旧缓存。以后只更新页面时，无需重复下载组件。',
      '设置能查看播放器组件的缓存进度和占用空间。遇到黑屏或加载异常时，也可以手动重新下载。',
    ],
  },
  {
    date: '2026-12-30',
    title: '风格焕新',
    detail:
      '超万行代码变更，逗猫室步入 2.0 时代～UI/UX和交互体验全面焕新！电脑端和手机端完全独立的布局。希望十七能喜欢，希望十七能多来逗猫！',
  },
  {
    date: '2026-12-29',
    title: '和猫玩',
    detail: '猫咖里多了一间游戏室。玩法提示可以收起，离开再回来还能接着玩。',
  },
  {
    date: '2026-12-28',
    title: '出门前，抽一支签',
    detail: '今日猫签换了新画面。猫爪气象能按位置查看降雨时段，也会给出穿搭建议。',
  },
  {
    date: '2026-12-25',
    title: '猫咖的第一个冬天',
    detail: '小猫穿上节日装扮，窗外可以滚雪球、堆雪人。冬日雪景也能单独关闭。',
  },
  { date: '2026-12-23', title: '信里有照片了', detail: '除了文字，信箱里的来信也可以带上照片。' },
  {
    date: '2026-12-16',
    title: '留住直播里的瞬间',
    detail: '直播可以截图了。想边忙边看时，还能把画面缩成悬浮小窗。',
  },
  { date: '2026-12-08', title: '上班猫登场', detail: '小剧场新添「上班猫一拳」，让小猫替你捶一捶毛绒熊。' },
  {
    date: '2026-11-30',
    title: '狗狗来串门',
    detail: '小剧场能指定剧目或随机轮换，也能挑选来访的狗狗，决定它多久再来。',
  },
  {
    date: '2026-11-26',
    title: '长按小猫，翻开信箱',
    detail: '留言按日期收进日历，想重读哪天的信，点一下就能找到。',
  },
  { date: '2026-11-23', title: '小剧场开演', detail: '小狐狸带着声音来找猫玩。逗猫室也能添加到手机主屏幕了。' },
  { date: '2026-11-20', title: '小熊日', detail: '11 月 20 日，小熊第一次接过小猫的班。' },
  {
    date: '2026-11-18',
    title: '等猫的几分钟',
    detail: '有了今日猫签、陪伴小猫和悄悄树洞，写心事时还可以附一张图。',
  },
  { date: '2026-11-17', title: '逗猫室开张', detail: '打开直播，第一次隔着屏幕和猫互动。' },
]
</script>
<style scoped>
.about-project {
  --accent: var(--blue, #54798f);
  max-width: 560px;
  margin: 0 auto;
  color: var(--ink, #304d64);
  text-align: left;
}
.shore {
  display: block;
  width: 100%;
  border-radius: 14px;
}
section {
  margin: 24px 5px 0;
}
.about-project h3 {
  font-size: 18px;
  line-height: 1.45;
  font-weight: 700;
  color: inherit;
  margin: 0 0 12px;
  letter-spacing: 0.04em;
}
.about-project p {
  margin: 0;
  color: inherit;
  font-size: 15px;
  line-height: 1.95;
  text-wrap: pretty;
}
.letter p {
  font-family: 'Songti SC', 'STSong', 'Noto Serif CJK SC', serif;
  font-size: 16px;
  letter-spacing: 0.02em;
}
.letter span span {
  display: inline-block;
}
.letter p > span {
  display: block;
}
.letter p > span + span {
  margin-top: 8px;
}
.letter p > span:last-child {
  font-weight: 650;
  color: var(--accent);
  width: fit-content;
  position: relative;
}
.letter p > span:last-child::after {
  content: '';
  position: absolute;
  right: 1em;
  bottom: -3px;
  width: 4.1em;
  height: 4px;
  border-top: 2px solid #f18a57;
  border-radius: 50%;
  transform: rotate(-2deg);
}
.history {
  margin-top: 30px;
  padding-top: 22px;
  border-top: 1px solid #d2e1e9;
}
ol {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
}
li {
  position: relative;
  padding: 0 0 22px 23px;
}
li:not(:last-child)::before {
  content: '';
  position: absolute;
  inset: 9px auto -9px 4px;
  border-left: 1px solid #c4dce9;
}
li::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #afcddf;
}
li:first-child::after {
  background: var(--accent);
  box-shadow: 0 0 0 4px #dfedf6;
}
time {
  display: block;
  margin-bottom: 5px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  line-height: 17px;
}
strong {
  font-size: 16px;
}
.about-project li p {
  margin-top: 4px;
  color: #48617a;
  font-size: 14px;
  line-height: 1.75;
}
@media (min-width: 761px) and (min-height: 541px) {
  .ui-modal .about-project {
    display: grid;
    grid-template-columns: 1.08fr 1fr;
    gap: clamp(24px, 3vw, 38px);
    max-width: none;
  }
  .letter {
    margin: 24px 0 0;
  }
  .history {
    display: flex;
    flex-direction: column;
    contain: size;
    margin: 0;
    border: 0;
    border-left: 1px solid #d2e1e9;
    padding: 0 0 0 clamp(24px, 3vw, 38px);
  }
  .history h3 {
    margin-bottom: 14px;
  }
  .history ol {
    overflow-y: auto;
    overscroll-behavior: contain;
    margin: 0 -14px 0 -5px;
    padding: 5px 14px 14px 5px;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
    mask-image: linear-gradient(black calc(100% - 22px), transparent);
  }
  .history ol:is(:hover, :focus-visible) {
    scrollbar-color: #b9d3e4 transparent;
  }
  .history ol::-webkit-scrollbar {
    width: 5px;
  }
  .history ol::-webkit-scrollbar-thumb {
    border-radius: 8px;
  }
  .history ol:is(:hover, :focus-visible)::-webkit-scrollbar-thumb {
    background: #b9d3e4;
  }
  .history ol:focus-visible {
    outline-offset: -2px;
  }
  .history li:last-child {
    padding-bottom: 10px;
  }
}
</style>

<style>
/* Keep the frame and back button still. Short desktop windows scroll inside the frame. */
@media (min-width: 761px) {
  .ui-modal:has(.about-project) {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .ui-modal:has(.about-project) > .nested {
    flex: none;
    padding: clamp(6px, 5svh - 21px, 14px) 24px;
  }
  .ui-modal:has(.about-project) > .ui-modal-body {
    overflow-y: auto;
    overscroll-behavior: contain;
    margin: 0 12px clamp(12px, 6svh - 20px, 24px);
    padding: 0 18px 6px;
    scrollbar-width: thin;
    scrollbar-color: #bfd6e5 transparent;
  }
}
@media (min-width: 761px) and (min-height: 541px) {
  .ui-modal:has(.about-project) {
    width: min(896px, calc(100vw - 64px)) !important;
  }
  .ui-modal:has(.about-project) > .ui-modal-body {
    padding: 0 24px 10px;
  }
}
</style>
