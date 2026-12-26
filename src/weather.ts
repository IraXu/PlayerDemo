/**
 * 猫咖天气：默认 GPS 精确定位，失败时再用浏览器缓存 / IP 估算兜底；
 * 预报来自 Open-Meteo，多取一天用于「比前一天冷/热几度」的对比。
 */

export type WeatherIcon = 'sun' | 'moon' | 'partly' | 'cloud' | 'fog' | 'rain' | 'snow' | 'thunder'

export interface WeatherDay {
  label: string
  dateLabel: string
  icon: WeatherIcon
  text: string
  max: number
  min: number
  /** 体感最高 / 最低温（已考虑风力、湿度） */
  feelsMax: number
  feelsMin: number
  /** 当天最大风速 km/h */
  wind: number
  rain: number
  rainTimes: string[]
  /** 与前一天最高温相比：正数是更热，负数是更冷 */
  trend: { diff: number; vs: string } | null
  outfit: WeatherOutfit
}

export interface WeatherOutfit {
  title: string
  items: string[]
  note: string
}

export interface WeatherReport {
  validUntil: number
  place: string
  /** 位置来源：GPS 精确定位，或 IP 估算 */
  source: 'gps' | 'ip'
  current: {
    temp: number
    feels: number
    humidity: number
    wind: number
    text: string
    icon: WeatherIcon
  }
  days: WeatherDay[]
}

interface Coords {
  latitude: number
  longitude: number
}

interface GeoFix extends Coords {
  place: string
  at: number
}

const LOCATION_TIMEOUT = 4000
const FORECAST_TIMEOUT = 9000
const CACHE_KEY = 'cafe-weather-v5'
const CACHE_TTL = 30 * 60 * 1000
const GEO_KEY = 'cafe-geo-v1'
const GEO_TTL = 6 * 60 * 60 * 1000

const CODE_TEXT: Record<number, { text: string; icon: WeatherIcon }> = {
  0: { text: '晴', icon: 'sun' },
  1: { text: '晴间多云', icon: 'partly' },
  2: { text: '多云', icon: 'partly' },
  3: { text: '阴天', icon: 'cloud' },
  45: { text: '有雾', icon: 'fog' },
  48: { text: '雾凇', icon: 'fog' },
  51: { text: '毛毛雨', icon: 'rain' },
  53: { text: '细雨', icon: 'rain' },
  55: { text: '细雨', icon: 'rain' },
  56: { text: '冻雨', icon: 'rain' },
  57: { text: '冻雨', icon: 'rain' },
  61: { text: '小雨', icon: 'rain' },
  63: { text: '中雨', icon: 'rain' },
  65: { text: '大雨', icon: 'rain' },
  66: { text: '冻雨', icon: 'rain' },
  67: { text: '冻雨', icon: 'rain' },
  71: { text: '小雪', icon: 'snow' },
  73: { text: '中雪', icon: 'snow' },
  75: { text: '大雪', icon: 'snow' },
  77: { text: '米雪', icon: 'snow' },
  80: { text: '阵雨', icon: 'rain' },
  81: { text: '阵雨', icon: 'rain' },
  82: { text: '强阵雨', icon: 'rain' },
  85: { text: '阵雪', icon: 'snow' },
  86: { text: '强阵雪', icon: 'snow' },
  95: { text: '雷阵雨', icon: 'thunder' },
  96: { text: '雷阵雨', icon: 'thunder' },
  99: { text: '雷暴冰雹', icon: 'thunder' },
}

function describe(code: number | undefined, isDay = true) {
  const entry = CODE_TEXT[code ?? -1] ?? { text: '天气暂不明', icon: 'cloud' as WeatherIcon }
  if (!isDay && (entry.icon === 'sun' || entry.icon === 'partly')) {
    return { text: entry.text, icon: 'moon' as WeatherIcon }
  }
  return entry
}

async function fetchJson<T>(url: string, timeout: number): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(url, { signal: controller.signal, cache: 'no-store' })
    if (!response.ok) throw new Error(`请求失败：${response.status}`)
    return (await response.json()) as T
  } finally {
    clearTimeout(timer)
  }
}

type Location = Coords & { place: string; source: 'gps' | 'ip' }

async function locate(): Promise<Location> {
  // 1. 默认先调用 GPS 精确定位（未授权时浏览器会弹窗询问）
  if (gpsAvailable()) {
    try {
      const coords = await gpsCoords(9000, true)
      const place = await reversePlace(coords)
      writeGeoFix({ ...coords, place, at: Date.now() })
      return { ...coords, place, source: 'gps' }
    } catch {
      /* 定位失败 / 拒绝授权：退到缓存或 IP 估算 */
    }
  }

  // 2. 近期成功过的 GPS 坐标兜底
  const saved = readGeoFix()
  if (saved) {
    return { latitude: saved.latitude, longitude: saved.longitude, place: saved.place, source: 'gps' }
  }

  // 3. IP 估算（辅助方式）
  const providers: (() => Promise<(Coords & { city?: string; region?: string }) | null>)[] = [
    async () => {
      const data = await fetchJson<{
        success?: boolean
        latitude?: number
        longitude?: number
        city?: string
        region?: string
      }>('https://ipwho.is/?fields=success,latitude,longitude,city,region', LOCATION_TIMEOUT)
      if (!data?.success) return null
      return toCoords(data.latitude, data.longitude, data.city, data.region)
    },
    async () => {
      const data = await fetchJson<{
        latitude?: string
        longitude?: string
        city?: string
        region?: string
      }>('https://get.geojs.io/v1/ip/geo.json', LOCATION_TIMEOUT)
      return toCoords(data?.latitude, data?.longitude, data?.city, data?.region)
    },
    async () => {
      const data = await fetchJson<{
        latitude?: number
        longitude?: number
        city?: string
        region?: string
      }>('https://ipapi.co/json/', LOCATION_TIMEOUT)
      return toCoords(data?.latitude, data?.longitude, data?.city, data?.region)
    },
  ]

  for (const provider of providers) {
    try {
      const found = await provider()
      if (!found) continue
      const place = await reversePlace(found, found.city, found.region)
      return { latitude: found.latitude, longitude: found.longitude, place, source: 'ip' }
    } catch {
      /* 换下一个定位来源 */
    }
  }

  throw new Error('暂时定位不到当前位置')
}

export function gpsAvailable() {
  return typeof navigator !== 'undefined' && 'geolocation' in navigator
}

function gpsCoords(timeout: number, highAccuracy: boolean): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (!gpsAvailable()) {
      reject(new Error('设备不支持定位'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      }),
      (error) => reject(error),
      { enableHighAccuracy: highAccuracy, timeout, maximumAge: 5 * 60 * 1000 },
    )
  })
}

function readGeoFix(): GeoFix | null {
  try {
    const raw = localStorage.getItem(GEO_KEY)
    if (!raw) return null
    const fix = JSON.parse(raw) as GeoFix
    if (typeof fix?.latitude !== 'number' || typeof fix?.longitude !== 'number' || !fix?.place) return null
    if (Date.now() - fix.at > GEO_TTL) return null
    return fix
  } catch {
    return null
  }
}

function writeGeoFix(fix: GeoFix) {
  try {
    localStorage.setItem(GEO_KEY, JSON.stringify(fix))
  } catch {
    /* 隐私模式下忽略 */
  }
}

/** 用户主动点「精确定位」：申请 GPS，成功后清掉天气缓存，下次加载用新坐标。 */
export async function locateWithGps(): Promise<GeoFix> {
  const coords = await gpsCoords(12000, true)
  const place = await reversePlace(coords)
  const fix: GeoFix = { ...coords, place, at: Date.now() }
  writeGeoFix(fix)
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    /* ignore */
  }
  return fix
}

/** 各家接口的经纬度类型不统一，统一转成数字。 */
function toCoords(lat: unknown, lon: unknown, city?: string, region?: string) {
  if (lat === null || lat === undefined || lat === '' || lon === null || lon === undefined || lon === '') {
    return null
  }
  const latitude = Number(lat)
  const longitude = Number(lon)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
  return { latitude, longitude, city, region }
}

/** 把坐标反查成中文地名；失败时退回 IP 接口给的英文城市名。 */
async function reversePlace({ latitude, longitude }: Coords, city?: string, region?: string) {
  try {
    const geo = await fetchJson<{
      city?: string
      locality?: string
      principalSubdivision?: string
      countryName?: string
    }>(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=zh`,
      LOCATION_TIMEOUT,
    )
    const name = geo.city || geo.locality
    const area = geo.principalSubdivision && geo.principalSubdivision !== name ? geo.principalSubdivision : ''
    if (name) return [name, area].filter(Boolean).join(' · ')
    if (geo.countryName) return geo.countryName
  } catch {
    /* 用 IP 城市名兜底 */
  }
  return [city, region].filter(Boolean).join(' · ') || '当前位置'
}

function formatDate(iso: string) {
  const date = new Date(`${iso}T12:00:00`)
  const weekday = new Intl.DateTimeFormat('zh-CN', { weekday: 'short' }).format(date)
  return `${date.getMonth() + 1}/${date.getDate()} ${weekday}`
}

interface OutfitContext {
  /** 白天体感最高温 */
  feelsMax: number
  /** 早晚体感最低温 */
  feelsMin: number
  rain: number
  wind: number
}

/**
 * 穿衣建议：先按白天体感最高温定主体（上衣 + 外层 + 下装），
 * 再按早晚体感最低温补围巾/帽子/手套，雨天换防水鞋、大风天在提醒里标注。
 */
function buildOutfit({ feelsMax, feelsMin, rain, wind }: OutfitContext): WeatherOutfit {
  const hi = Math.round(feelsMax)
  const lo = Math.round(feelsMin)

  let title: string
  let top: string
  let bottom: string
  let outer = ''
  let shoes = '休闲鞋'

  if (hi >= 30) {
    title = '清凉一点，短袖就够'
    top = '短袖'
    bottom = '短裤或裙装'
    shoes = '凉鞋'
  } else if (hi >= 26) {
    title = '轻薄透气，别捂着'
    top = '短袖'
    bottom = '薄长裤'
    shoes = '透气鞋'
  } else if (hi >= 22) {
    top = '薄长袖'
    bottom = '长裤'
    if (lo <= 19) {
      title = '薄长袖，早晚备一层'
      outer = '薄外套'
    } else {
      title = '薄长袖，清爽刚好'
    }
  } else if (hi >= 18) {
    title = '衬衫配薄外套刚刚好'
    top = '衬衫'
    bottom = '长裤'
    outer = '薄外套'
  } else if (hi >= 13) {
    title = '毛衣时间，外套随身'
    top = '毛衣'
    bottom = '长裤'
    outer = '外套'
  } else if (hi >= 8) {
    title = '穿暖一点，外套要有分量'
    top = '厚毛衣'
    bottom = '长裤'
    outer = '厚外套'
  } else if (hi >= 3) {
    title = '冷，羽绒服安排上'
    top = '毛衣'
    bottom = '加绒长裤'
    outer = '羽绒服'
  } else if (hi >= -2) {
    title = '很冷，把自己裹好'
    top = '厚毛衣'
    bottom = '加绒长裤'
    outer = '厚羽绒服'
  } else {
    title = '严寒，从头裹到脚'
    top = '厚毛衣'
    bottom = '加绒长裤'
    outer = '厚羽绒服'
  }

  if (rain >= 50) shoes = '防水鞋'

  // 按「外层 > 上衣 > 下装 > 配件 > 鞋」排优先级，最多 5 件（界面一行 5 个图标）。
  const items: string[] = []
  if (outer) items.push(outer)
  // 严寒时把有限的图标位让给围巾、帽子、手套，上衣写在标题里。
  if (hi >= -2) items.push(top)
  items.push(bottom)

  const tail: string[] = []
  if (lo <= 3) tail.push('围巾')
  if (lo <= -2) tail.push('帽子')
  if (lo <= -6) tail.push('手套')
  if (shoes) tail.push(shoes)
  for (const piece of tail) {
    if (items.length >= 5) break
    items.push(piece)
  }

  const notes: string[] = []
  if (rain >= 60) notes.push('有雨，带把伞，鞋子选防水的。')
  else if (rain >= 30) notes.push('可能飘点雨，包里放把折叠伞。')
  if (wind >= 28) notes.push('风有点大，外套选防风一点的。')
  const swing = Math.max(0, Math.round(hi - lo))
  if (swing >= 8) notes.push(`早晚体感差 ${swing}℃，记得叠穿。`)
  else if (swing >= 5) notes.push(`早晚体感差 ${swing}℃，备一层薄的。`)
  if (!notes.length) notes.push(`按体感 ${hi}° 到 ${lo}° 搭配，出门刚好。`)

  return { title, items, note: notes.slice(0, 2).join('') }
}

interface HourlyRain {
  time?: string[]
  rain?: (number | null)[]
  showers?: (number | null)[]
  weather_code?: (number | null)[]
}

/** 逐小时雨量是截至该整点的上一小时累计值。直接使用预报地的本地时间。 */
export function rainTimes(hourly: HourlyRain | undefined, date: string, now: string, raining = false): string[] {
  const times = hourly?.time
  const currentHour = now.slice(0, 13) + ':00'
  const start = date === now.slice(0, 10) ? currentHour : date + 'T00:00'
  const first = times?.indexOf(start) ?? -1
  const windows: { from: string; to: string }[] = []
  let complete = false
  let missing = false
  if (times && hourly && first >= 0) {
    for (let i = first + 1; i < times.length; i++) {
      const from = times[i - 1]
      const to = times[i]
      const midnight = to.slice(0, 10) !== date
      const rain = hourly.rain?.[i]
      const showers = hourly.showers?.[i]
      const code = hourly.weather_code?.[i]
      const icon = code == null ? undefined : CODE_TEXT[code]?.icon
      const rainyCode = icon === 'rain' || icon === 'thunder'
      if ((rain ?? 0) > 0 || (showers ?? 0) > 0 || rainyCode) {
        const previous = windows.at(-1)
        if (previous?.to === from) previous.to = to
        else windows.push({ from, to })
      } else if (rain == null || showers == null) {
        missing = true
      }
      if (midnight) {
        complete = to.endsWith('T00:00')
        break
      }
    }
  }
  const labels = windows.map(({ from, to }) => {
    const begin = from === currentHour ? (raining ? '正在下雨，预计至 ' : '本小时内可能下雨，预计至 ') : from.slice(11, 16) + '–'
    return begin + (to.startsWith(date) ? to.slice(11, 16) : '24:00')
  })
  if (raining && windows[0]?.from !== currentHour) labels.unshift('正在下雨')
  if (labels.length) return labels
  if (!complete || missing) return ['暂无逐小时数据']
  return [date === now.slice(0, 10) ? '今天余下时间预计无雨' : '全天预计无雨']
}

async function fetchWeather(): Promise<WeatherReport> {
  const location = await locate()
  const forecast = await fetchJson<{
    utc_offset_seconds?: number
    hourly?: HourlyRain
    current?: {
      time?: string
      rain?: number
      showers?: number
      temperature_2m?: number
      apparent_temperature?: number
      relative_humidity_2m?: number
      wind_speed_10m?: number
      weather_code?: number
      is_day?: number
    }
    daily?: {
      time?: string[]
      weather_code?: number[]
      temperature_2m_max?: number[]
      temperature_2m_min?: number[]
      apparent_temperature_max?: number[]
      apparent_temperature_min?: number[]
      wind_speed_10m_max?: number[]
      precipitation_probability_max?: (number | null)[]
    }
  }>(
    'https://api.open-meteo.com/v1/forecast'
      + `?latitude=${location.latitude}&longitude=${location.longitude}`
      + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day,rain,showers'
      + '&hourly=rain,showers,weather_code'
      + '&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,wind_speed_10m_max'
      // 多取后天 00:00 的累计值，覆盖明天 23:00–24:00。
      + '&timezone=auto&past_days=1&forecast_days=3',
    FORECAST_TIMEOUT,
  )

  const daily = forecast.daily
  if (!daily?.time || daily.time.length < 3 || !daily.weather_code || daily.weather_code.length < 3) {
    throw new Error('天色暂时读不出来')
  }

  const currentCode = forecast.current?.weather_code
  const currentDesc = describe(currentCode, forecast.current?.is_day !== 0)
  const temp = forecast.current?.temperature_2m
  const feels = forecast.current?.apparent_temperature ?? temp
  const now = Date.now()
  const localTime = now + (forecast.utc_offset_seconds ?? 0) * 1000
  const localIso = forecast.current?.time ?? new Date(localTime).toISOString()
  const raining = currentDesc.icon === 'rain' || currentDesc.icon === 'thunder'
    || (forecast.current?.rain ?? 0) > 0 || (forecast.current?.showers ?? 0) > 0

  // 只展示今天和明天，并用前一天做对比。
  const days: WeatherDay[] = daily.time.slice(1, 3).map((iso, offset) => {
    const index = offset + 1
    const code = daily.weather_code?.[index]
    const { text, icon } = describe(code)
    const max = Math.round(daily.temperature_2m_max?.[index] ?? 0)
    const min = Math.round(daily.temperature_2m_min?.[index] ?? 0)
    const feelsMax = Math.round(daily.apparent_temperature_max?.[index] ?? max)
    const feelsMin = Math.round(daily.apparent_temperature_min?.[index] ?? min)
    const rain = Math.round(daily.precipitation_probability_max?.[index] ?? 0)
    const wind = Math.round(daily.wind_speed_10m_max?.[index] ?? 0)
    const day = {
      label: offset === 0 ? '今天' : '明天',
      dateLabel: formatDate(iso),
      icon,
      text,
      max,
      min,
      feelsMax,
      feelsMin,
      wind,
      rain,
      rainTimes: rainTimes(forecast.hourly, iso, localIso, offset === 0 && raining),
    }
    const prevMax = daily.temperature_2m_max?.[index - 1]
    const trend = typeof prevMax === 'number' && Number.isFinite(prevMax)
      ? { diff: day.max - Math.round(prevMax), vs: offset === 0 ? '昨天' : '今天' }
      : null
    return { ...day, trend, outfit: buildOutfit({ feelsMax, feelsMin, rain, wind }) }
  })

  return {
    validUntil: now + Math.min(CACHE_TTL, 3600000 - localTime % 3600000),
    place: location.place,
    source: location.source,
    current: {
      temp: Math.round(temp ?? days[0]!.max),
      feels: Math.round(feels ?? temp ?? days[0]!.max),
      humidity: Math.round(forecast.current?.relative_humidity_2m ?? 0),
      wind: Math.round(forecast.current?.wind_speed_10m ?? 0),
      text: currentDesc.text,
      icon: currentDesc.icon,
    },
    days,
  }
}

function readCache(): WeatherReport | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { at?: number; report?: WeatherReport }
    if (!parsed?.report || typeof parsed.at !== 'number') return null
    if (Date.now() - parsed.at > CACHE_TTL || !(parsed.report.validUntil > Date.now())) return null
    const days = parsed.report.days
    if (!Array.isArray(days) || days.length < 2 || !days[0]?.outfit?.items?.length) return null
    if (!('trend' in days[0]) || !days.every(day => Array.isArray(day.rainTimes))) return null
    if (typeof days[0].feelsMax !== 'number' || typeof days[0].feelsMin !== 'number' || typeof days[0].wind !== 'number') return null
    return parsed.report
  } catch {
    return null
  }
}

function writeCache(report: WeatherReport) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), report }))
  } catch {
    /* 隐私模式下忽略 */
  }
}

let inflight: Promise<WeatherReport> | null = null

/** 缓存 30 分钟；force 用于「再试一次」。 */
export function loadWeather(force = false): Promise<WeatherReport> {
  if (inflight) return inflight
  if (force) {
    try {
      localStorage.removeItem(CACHE_KEY)
    } catch {
      /* ignore */
    }
  } else {
    const cached = readCache()
    if (cached) return Promise.resolve(cached)
  }
  inflight = fetchWeather()
    .then((report) => {
      writeCache(report)
      return report
    })
    .finally(() => {
      inflight = null
    })
  return inflight
}
