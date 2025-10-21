import type { LPGAStatsData } from '../types/stats'

export function getCacheKey(personId: string, year: number): string {
  return `lpga_stats_${personId}_${year}`
}

export function saveToCache(personId: string, year: number, data: LPGAStatsData): void {
  const key = getCacheKey(personId, year)
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.warn("キャッシュ保存失敗:", e)
  }
}

export function getFromCache(personId: string, year: number): LPGAStatsData | null {
  const key = getCacheKey(personId, year)
  try {
    const cached = localStorage.getItem(key)
    if (cached) {
      return JSON.parse(cached) as LPGAStatsData
    }
  } catch (e) {
    console.warn("キャッシュ読み込み失敗:", e)
  }
  return null
}

export function loadAllYearsToMemory(): Promise<void> {
  return new Promise((resolve) => {
    // メモリキャッシュの初期化ロジック
    // 既存のlocalStorageからデータを読み込む
    console.log('メモリキャッシュの初期化...')
    resolve()
  })
}
