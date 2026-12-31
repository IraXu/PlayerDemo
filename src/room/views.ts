// 每个入口独立生成预加载依赖，避免两条 import 共用同一份样式清单。
const loaders = {
  classic: () => import('./classic'),
  seaside: () => import('./seaside'),
}

export function loadView(layout: keyof typeof loaders) {
  return loaders[layout]()
}

export type RoomView = Awaited<ReturnType<typeof loadView>>
