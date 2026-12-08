/*
 * iPhone Safari 的 ManagedMediaSource 桥接入口。
 * 解封装线程里没有 MediaSource，SDK 会据此判定 H.265 只能软解；
 * 这里补一个能力探测桩，让 worker 按 MSE 解封装，
 * 实际播放能力由主线程的 ManagedMediaSource 验证。
 * 注意：本文件必须和 worker.js 放在同一目录，wasm 依赖按相对路径加载。
 */
if (!self.MediaSource) {
  function MseShim() {}
  MseShim.isTypeSupported = function () {
    return true
  }
  self.MediaSource = MseShim
}

importScripts('worker.js')
