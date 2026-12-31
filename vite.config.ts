import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'

// 在入口模块执行前请求所选界面。只遍历静态依赖，样式仍由 Vite 在切换界面时应用。
function preloadRoom(): Plugin {
  let base: string
  return {
    name: 'preload-room',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml(html, { bundle, chunk }) {
      if (!bundle || !chunk) return
      const outputs = bundle
      function dependencies(entry: string) {
        const files = new Set<string>()
        function visit(file: string) {
          const item = outputs[file]
          if (item?.type !== 'chunk' || files.has(file)) return
          files.add(file)
          item.imports.forEach(visit)
          item.viteMetadata?.importedCss.forEach(css => files.add(css))
        }
        visit(entry)
        return files
      }
      const shared = dependencies(chunk.fileName)
      function assets(layout: string) {
        const entry = Object.values(outputs).find(item =>
          item.type === 'chunk' && item.facadeModuleId?.endsWith('/room/' + layout + '.ts'),
        )
        if (!entry) throw new Error('找不到界面入口 ' + layout)
        return [...dependencies(entry.fileName)]
          .filter(file => !shared.has(file))
          .map(file => base + file)
      }
      const urls = JSON.stringify({ classic: assets('classic'), seaside: assets('seaside') })
      // 与 layout.ts 使用相同的默认值。CSS 预加载的跨域模式须与 Vite 的 stylesheet 一致。
      const script = `<script>
        (() => {
          let layout = 'classic'
          try {
            if (localStorage.getItem('shiqi-room-layout') === 'seaside') layout = 'seaside'
          } catch {}
          for (const href of (${urls})[layout]) {
            const link = document.createElement('link')
            link.href = href
            link.crossOrigin = ''
            if (href.endsWith('.css')) {
              link.rel = 'preload'
              link.as = 'style'
            } else {
              link.rel = 'modulepreload'
            }
            document.head.appendChild(link)
          }
        })()
      </script>`
      return html.replace('<!-- preload-room -->', script)
    },
  }
}

export default defineConfig(({ command }) => {
  return {
    // 同一份静态包可部署到 OSS 根目录、任意子目录或 GitHub Pages。
    base: command === 'build' ? './' : '/',
    plugins: [vue(), preloadRoom()],
    // 合并多个弹窗共享的小模块，避免首屏为每个图标单独发起请求。
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'shared',
                test: /node_modules\/@vue\/|plugin-vue:export-helper|src\/(ui\/icons\.ts|room\/layout\.ts|components\/TeaserWand\.vue)/,
              },
              { name: 'room-art', test: /src\/room\/(RoomIcon|ActivityArt)\.vue/ },
            ],
          },
        },
      },
    },
    server: { host: '127.0.0.1', port: 5273 },
  }
})
