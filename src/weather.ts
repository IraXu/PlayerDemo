/**
 * 猫咖天气：IP 定位 + Open-Meteo 免费预报。
 * 只取今天和明天，配一句今天该穿什么。
 */

export type WeatherIcon = 'sun' | 'moon' | 'partly' | 'cloud' | 'fog' | 'rain' | 'snow' | 'thunder'

export interface WeatherDay {
  label: string
  dateLabel: string
  icon: WeatherIcon
  text: string
  max: number
  min: number
  rain: number
  outfit: WeatherOutfit
}

export interface WeatherOutfit {
  title: string
  items: string[]
  note: string
}

export interface WeatherReport {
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
const CACHE_KEY = 'cafe-weather-v2'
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
  // 1. 之前用 GPS 定位过，且还在有效期内
  const saved = readGeoFix()
  if (saved) {
    return { latitude: saved.latitude, longitude: saved.longitude, place: saved.place, source: 'gps' }
  }

  // 2. 浏览器已经授权定位：静默取 GPS，失败或超时再退回 IP
  if (gpsAvailable() && (await geoPermission()) === 'granted') {
    try {
      const coords = await gpsCoords(6000, false)
      const place = await reversePlace(coords)
      writeGeoFix({ ...coords, place, at: Date.now() })
      return { ...coords, place, source: 'gps' }
    } catch {
      /* 退回 IP 估算 */
    }
  }

  // 3. IP 估算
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

  // 4. IP 接口都不可用时，再询问浏览器自带的定位
  try {
    const precise = await gpsCoords(8000, true)
    const place = await reversePlace(precise)
    writeGeoFix({ ...precise, place, at: Date.now() })
    return { ...precise, place, source: 'gps' }
  } catch {
    throw new Error('暂时定位不到当前位置')
  }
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

async function geoPermission(): Promise<PermissionState | 'unknown'> {
  try {
    const status = await navigator.permissions.query({ name: 'geolocation' as PermissionName })
    return status.state
  } catch {
    return 'unknown'
  }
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

function buildOutfit(feels: number, day: Pick<WeatherDay, 'max' | 'min' | 'rain'>): WeatherOutfit {
  const t = Math.round(feels)
  let title: string
  let items: string[]
  if (t >= 30) {
    title = '清凉一点，短袖就够'
    items = ['短袖', '短裤或裙装', '凉鞋']
  } else if (t >= 26) {
    title = '轻薄透气，别捂着'
    items = ['短袖', '薄长裤', '透气鞋']
  } else if (t >= 22) {
    title = '薄长袖，早晚备一层'
    items = ['薄长袖', '长裤', '薄外套']
  } else if (t >= 18) {
    title = '衬衫配薄外套刚刚好'
    items = ['衬衫或卫衣', '薄外套', '长裤']
  } else if (t >= 13) {
    title = '毛衣时间，外套随身'
    items = ['毛衣或卫衣', '外套', '长裤']
  } else if (t >= 8) {
    title = '穿暖一点，外套要有分量'
    items = ['厚毛衣', '大衣或薄羽绒', '长裤']
  } else if (t >= 3) {
    title = '冷，羽绒服安排上'
    items = ['羽绒服', '厚长裤', '围巾']
  } else {
    title = '很冷，把自己裹好'
    items = ['厚羽绒服', '加绒长裤', '帽子围巾手套']
  }

  const notes: string[] = []
  if (day.rain >= 60) notes.push('有雨，带把伞，鞋子选防水的。')
  else if (day.rain >= 30) notes.push('可能飘点雨，包里放把折叠伞。')
  const swing = Math.round(day.max - day.min)
  if (swing >= 8) notes.push(`早晚温差 ${swing}℃，出门带件外套。`)
  else if (swing >= 5) notes.push(`早晚差 ${swing}℃，加一件薄的更稳妥。`)
  if (!notes.length) notes.push('温度挺省心，轻松出门就好。')

  return { title, items, note: notes.slice(0, 2).join('') }
}

async function fetchWeather(): Promise<WeatherReport> {
  const location = await locate()
  const forecast = await fetchJson<{
    current?: {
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
      precipitation_probability_max?: (number | null)[]
    }
  }>(
    'https://api.open-meteo.com/v1/forecast'
      + `?latitude=${location.latitude}&longitude=${location.longitude}`
      + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day'
      + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
      + '&timezone=auto&forecast_days=2',
    FORECAST_TIMEOUT,
  )

  const daily = forecast.daily
  if (!daily?.time || daily.time.length < 2 || !daily.weather_code || daily.weather_code.length < 2) {
    throw new Error('天色暂时读不出来')
  }

  const currentCode = forecast.current?.weather_code
  const currentDesc = describe(currentCode, forecast.current?.is_day !== 0)
  const temp = forecast.current?.temperature_2m
  const feels = forecast.current?.apparent_temperature ?? temp

  const days: WeatherDay[] = daily.time.slice(0, 2).map((iso, index) => {
    const code = daily.weather_code?.[index]
    const { text, icon } = describe(code)
    const day = {
      label: index === 0 ? '今天' : '明天',
      dateLabel: formatDate(iso),
      icon,
      text,
      max: Math.round(daily.temperature_2m_max?.[index] ?? 0),
      min: Math.round(daily.temperature_2m_min?.[index] ?? 0),
      rain: Math.round(daily.precipitation_probability_max?.[index] ?? 0),
    }
    // 今天参考当下的体感，明天用最高/最低温的中间值
    const base = index === 0 ? (feels ?? temp ?? day.max) : (day.max + day.min) / 2
    return { ...day, outfit: buildOutfit(base, day) }
  })

  return {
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
    if (Date.now() - parsed.at > CACHE_TTL) return null
    const days = parsed.report.days
    if (!Array.isArray(days) || days.length < 2 || !days[0]?.outfit?.items?.length) return null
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
