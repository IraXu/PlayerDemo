import type { WeatherReport } from './weather.ts'

export const CACHE_KEY = 'cafe-weather-v5'
export const CACHE_TTL = 30 * 60 * 1000

export function readCachedWeather(): WeatherReport | null {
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
