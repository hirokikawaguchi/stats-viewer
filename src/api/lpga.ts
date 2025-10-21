import type { StatsResponse, LPGAStatsData } from '../types/stats'

export async function fetchPlayerStats(personId: string, year: number = 2025): Promise<StatsResponse> {
  try {
    const url = `https://open-api.lpga.or.jp/OWS/members/${personId}/stats/${year}.json`
    const response = await fetch(url, { method: "GET", mode: "cors" })
    
    if (response.status === 403) {
      return { success: false, error: 'DATA_NOT_AVAILABLE' }
    }
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    
    const data: LPGAStatsData = await response.json()
    return { success: true, data }
  } catch (error) {
    console.error("API取得失敗:", error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export async function fetchAllPlayersStats(
  playerIds: string[], 
  year: number = 2025
): Promise<Map<string, StatsResponse>> {
  const results = new Map<string, StatsResponse>()
  const apiPromises: Promise<{ id: string; res: StatsResponse }>[] = []
  
  for (const id of playerIds) {
    if (!id) continue
    
    // メモリキャッシュチェック
    const memCached = STATS_CACHE[year]?.[id]
    if (memCached !== undefined) {
      if (memCached === null) {
        results.set(id, { success: false, error: 'DATA_NOT_AVAILABLE', fromCache: true })
      } else {
        results.set(id, { success: true, data: memCached, fromCache: true })
      }
      continue
    }
    
    // メモリになければAPI取得（並列化）
    apiPromises.push(
      fetchPlayerStats(id, year).then(res => ({ id, res }))
    )
  }
  
  // API呼び出しを並列実行
  if (apiPromises.length > 0) {
    const apiResults = await Promise.all(apiPromises)
    apiResults.forEach(({ id, res }) => {
      results.set(id, res)
    })
  }
  
  return results
}

// グローバル変数（後で適切に管理する）
declare global {
  var STATS_CACHE: { [year: number]: { [playerId: string]: LPGAStatsData | null } }
}
