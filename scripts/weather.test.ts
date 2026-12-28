import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildOutfit, rainTimes } from '../src/weather.ts'

const today = '2026-12-26'
const tomorrow = '2026-12-27'
const now = today + 'T12:15'
function forecast() {
  const time = Array.from({ length: 49 }, (_, h) => new Date(Date.UTC(2026, 11, 26, h)).toISOString().slice(0, 16))
  const zeroes = () => time.map<number | null>(() => 0)
  return { time, rain: zeroes(), showers: zeroes(), weather_code: zeroes() }
}

test('hour ending at 14:00 starts at 13:00, adjacent rain and showers merge, elapsed hours drop out', () => {
  const hourly = forecast()
  hourly.rain[12] = 1
  hourly.rain[14] = 0.1
  hourly.showers[15] = 1
  hourly.weather_code[19] = 51
  assert.deepEqual(rainTimes(hourly, today, now), ['13:00–15:00', '18:00–19:00'])
})

test('current-hour forecast and ongoing rain have different labels', () => {
  const hourly = forecast()
  hourly.showers[13] = 1
  assert.deepEqual(rainTimes(hourly, today, now), ['本小时内可能下雨，预计至 13:00'])
  assert.deepEqual(rainTimes(hourly, today, now, true), ['正在下雨，预计至 13:00'])
  assert.deepEqual(rainTimes(undefined, today, now, true), ['正在下雨'])
})

test('separate midnight-spanning rain and include the last hour tomorrow', () => {
  const hourly = forecast()
  hourly.rain[24] = hourly.rain[25] = hourly.rain[48] = 1
  assert.deepEqual(rainTimes(hourly, today, now), ['23:00–24:00'])
  assert.deepEqual(rainTimes(hourly, tomorrow, now), ['00:00–01:00', '23:00–24:00'])
})

test('outfit follows familiar Chinese layers by feels-like temperature', () => {
  const hot = buildOutfit({ feelsMax: 31, feelsMin: 25, rain: 0, wind: 8 })
  assert.equal(hot.title, '天气热，短袖短裤最凉快')
  assert.deepEqual(hot.items, ['短袖T恤', '短裤或裙装', '凉鞋'])

  const warm = buildOutfit({ feelsMax: 22, feelsMin: 18, rain: 0, wind: 8 })
  assert.deepEqual(warm.items, ['薄外套', '长袖T恤', '长裤', '运动鞋'])

  const cool = buildOutfit({ feelsMax: 8, feelsMin: 2, rain: 0, wind: 8 })
  assert.deepEqual(cool.items, ['厚外套', '厚毛衣', '长裤', '围巾', '运动鞋'])

  const freezing = buildOutfit({ feelsMax: -4, feelsMin: -8, rain: 0, wind: 8 })
  assert.deepEqual(freezing.items, ['厚羽绒服', '厚毛衣', '加绒长裤', '围巾', '帽子', '手套', '雪地靴'])
})

test('rain swaps shoes while wind and temperature swings stay in the notes', () => {
  const rainy = buildOutfit({ feelsMax: 28, feelsMin: 24, rain: 80, wind: 10 })
  assert.deepEqual(rainy.items, ['短袖T恤', '薄长裤', '防水鞋'])
  assert.match(rainy.note, /带伞/)

  const windy = buildOutfit({ feelsMax: 20, feelsMin: 12, rain: 0, wind: 32 })
  assert.match(windy.note, /风有点大/)
  assert.match(windy.note, /早晚体感差 8℃/)

  const calm = buildOutfit({ feelsMax: 24, feelsMin: 22, rain: 0, wind: 8 })
  assert.equal(calm.note, '按体感 22° 到 24° 搭配，出门刚好。')
})

test('snow alone does not trigger rain, missing samples do not imply a dry day', () => {
  const hourly = forecast()
  hourly.weather_code[15] = 75
  assert.deepEqual(rainTimes(hourly, today, now), ['今天余下时间预计无雨'])
  assert.deepEqual(rainTimes(hourly, tomorrow, now), ['全天预计无雨'])
  hourly.rain[16] = null
  hourly.time.pop()
  for (const input of [undefined, hourly]) {
    assert.deepEqual(rainTimes(input, today, now), ['暂无逐小时数据'])
    assert.deepEqual(rainTimes(input, tomorrow, now), ['暂无逐小时数据'])
  }
})
