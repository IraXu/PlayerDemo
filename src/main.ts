import { createApp } from 'vue'
import App from './App.vue'
import './styles.css'
import { layout } from './room/layout'
import { loadView } from './room/views'

void loadView(layout.value).then(
  initialView => createApp(App, { initialView }).mount('#app'),
  () => {
    const retry = document.createElement('button')
    retry.textContent = '界面加载失败，点此刷新重试'
    retry.onclick = () => location.reload()
    document.querySelector('.boot')?.replaceChildren(retry)
  },
)

// 只在生产环境注册，开发时避免缓存干扰热更新
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  async function checkUpdate() {
    try {
      const registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        updateViaCache: 'none',
      })
      if (registration.active && !registration.installing && !registration.waiting) {
        await registration.update()
      }
    } catch {
      // 离线、浏览器禁用或安装失败，下次联网/打开页面再检查。
    }
  }
  // 图片等非关键资源可能加载较慢，页面挂载后即可在后台检查。
  void checkUpdate()
  window.addEventListener('online', checkUpdate)
}
