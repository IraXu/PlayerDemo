import { execFileSync } from 'node:child_process'
import { existsSync, renameSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'

// 官方播放器文件没有压缩；在构建产物里就地压缩，源码保持原样便于比对。
const root = process.cwd()
const bin = path.join(root, 'node_modules', '.bin', 'rolldown')
const playerFiles = ['worker.js', 'hmwebplayer.js']

for (const name of playerFiles) {
  const file = path.join(root, 'dist', name)
  if (!existsSync(file)) continue
  const before = statSync(file).size
  const minified = `${file}.min`
  execFileSync(bin, [file, '-o', minified, '--minify', '--format', 'iife'], { stdio: 'ignore' })
  renameSync(minified, file)
  const after = statSync(file).size
  console.log(`minify ${name}: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`)
}

// macOS 的 Finder 会往 public 里塞 .DS_Store，Vite 会原样拷进 dist。
rmSync(path.join(root, 'dist', '.DS_Store'), { force: true })
