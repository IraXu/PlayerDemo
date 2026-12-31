import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

// 官方播放器文件没有压缩；在构建产物里就地压缩，源码保持原样便于比对。
const root = process.cwd()
const dist = path.join(root, 'dist')
const bin = path.join(root, 'node_modules', '.bin', 'rolldown')
const playerFiles = ['worker.js', 'hmwebplayer.js']

for (const name of playerFiles) {
  const file = path.join(dist, name)
  if (!existsSync(file)) continue
  const before = statSync(file).size
  const minified = `${file}.min`
  execFileSync(bin, [file, '-o', minified, '--minify', '--format', 'iife'], { stdio: 'ignore' })
  renameSync(minified, file)
  const after = statSync(file).size
  console.log(`minify ${name}: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`)
}

// 解码器 wasm 用 wasm-opt -Oz 再压一轮；失败时保留原文件，不影响构建。
const wasmBin = path.join(root, 'node_modules', '.bin', 'wasm-opt')
const wasmTargets = [
  { name: 'audiodec.wasm', flags: ['-Oz'] },
  {
    name: 'videodec_simd.wasm',
    flags: [
      '-Oz',
      '--enable-simd',
      '--enable-bulk-memory',
      '--enable-mutable-globals',
      '--enable-nontrapping-float-to-int',
      '--enable-sign-ext',
      '--enable-reference-types',
      '--enable-multivalue',
    ],
  },
  { name: 'hmbusiness.wasm', flags: ['-Oz'] },
]

if (existsSync(wasmBin)) {
  for (const { name, flags } of wasmTargets) {
    const file = path.join(dist, name)
    if (!existsSync(file)) continue
    const before = statSync(file).size
    const optimized = `${file}.opt`
    try {
      execFileSync(wasmBin, [...flags, file, '-o', optimized], { stdio: 'pipe' })
      const after = statSync(optimized).size
      if (after > 0 && after <= before) {
        renameSync(optimized, file)
        console.log(`wasm-opt ${name}: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`)
      } else {
        rmSync(optimized, { force: true })
      }
    } catch {
      rmSync(optimized, { force: true })
      console.warn(`wasm-opt skipped ${name}`)
    }
  }
}

// 按产物内容生成 SW 版本号：任何部署变化都会换新页面缓存并清掉旧页面缓存。
function listFiles(dir, base = dir) {
  const entries = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) entries.push(...listFiles(full, base))
    else entries.push(path.relative(base, full))
  }
  return entries
}

// 播放器运行时文件单独算版本：页面更新不会让用户重新下载几 MB 解码器
const PLAYER_RUNTIME_FILES = [
  'hmwebplayer.js',
  'worker.js',
  'mms-worker.js',
  'videodec_simd.wasm',
  'audiodec.wasm',
  'hmbusiness.wasm',
]

const swFile = path.join(dist, 'sw.js')
if (existsSync(swFile)) {
  // v2.0.1 首次切换到独立目录，即使文件内容相同也不能复用旧版缓存。
  const playerHash = createHash('sha256').update('player-directory-v1\0')
  const manifestFiles = []
  let playerTotalBytes = 0
  for (const name of PLAYER_RUNTIME_FILES) {
    const file = path.join(dist, name)
    const bytes = readFileSync(file)
    playerHash.update(name)
    playerHash.update(bytes)
    const size = bytes.length
    const integrity = 'sha256-' + createHash('sha256').update(bytes).digest('base64')
    manifestFiles.push({ name, size, integrity })
    playerTotalBytes += size
  }
  const playerVersion = playerHash.digest('hex').slice(0, 12)
  // 首次打开新版页面时旧 SW 可能仍在控制页面。全套组件使用新路径，避免命中旧 SW 和 HTTP 缓存。
  // 根目录文件保留给升级前已打开的页面。
  const directory = `player/${playerVersion}/`
  mkdirSync(path.join(dist, directory), { recursive: true })
  for (const file of manifestFiles) {
    copyFileSync(path.join(dist, file.name), path.join(dist, directory, file.name))
    file.name = directory + file.name
  }
  const index = path.join(dist, 'index.html')
  writeFileSync(index, readFileSync(index, 'utf8').replace('</head>', `<meta name="player-directory" content="${directory}"></head>`))

  // 设置页先从当前 SW 读取清单，手动重新下载时再请求独立清单。
  const playerManifest = JSON.stringify({
    version: playerVersion,
    totalBytes: playerTotalBytes,
    files: manifestFiles,
  })
  writeFileSync(path.join(dist, 'player-assets.json'), playerManifest)

  const hash = createHash('sha256')
  for (const rel of listFiles(dist).filter((file) => file !== 'sw.js').sort()) {
    hash.update(rel)
    hash.update(readFileSync(path.join(dist, rel)))
  }
  const version = hash.digest('hex').slice(0, 12)

  let sw = readFileSync(swFile, 'utf8')
  sw = sw.replace('/* __PLAYER_MANIFEST__ */ null', playerManifest)
  if (sw.includes('__BUILD_VERSION__')) {
    sw = sw.replaceAll('__BUILD_VERSION__', version)
    console.log(`service worker version: ${version}`)
  }
  if (sw.includes('__PLAYER_VERSION__')) {
    sw = sw.replaceAll('__PLAYER_VERSION__', playerVersion)
    console.log(`service worker player version: ${playerVersion}`)
  }
  writeFileSync(swFile, sw)
}

// macOS 的 Finder 会往 public 里塞 .DS_Store，Vite 会原样拷进 dist。
rmSync(path.join(dist, '.DS_Store'), { force: true })
