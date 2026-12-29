import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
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

// 按产物内容生成 SW 版本号：任何部署变化都会换新缓存并清掉旧缓存。
function listFiles(dir, base = dir) {
  const entries = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) entries.push(...listFiles(full, base))
    else entries.push(path.relative(base, full))
  }
  return entries
}

const swFile = path.join(dist, 'sw.js')
if (existsSync(swFile)) {
  const hash = createHash('sha256')
  for (const rel of listFiles(dist).filter((file) => file !== 'sw.js').sort()) {
    hash.update(rel)
    hash.update(readFileSync(path.join(dist, rel)))
  }
  const version = hash.digest('hex').slice(0, 12)
  const sw = readFileSync(swFile, 'utf8')
  if (sw.includes('__BUILD_VERSION__')) {
    writeFileSync(swFile, sw.replaceAll('__BUILD_VERSION__', version))
    console.log(`service worker version: ${version}`)
  }
}

// macOS 的 Finder 会往 public 里塞 .DS_Store，Vite 会原样拷进 dist。
rmSync(path.join(dist, '.DS_Store'), { force: true })
