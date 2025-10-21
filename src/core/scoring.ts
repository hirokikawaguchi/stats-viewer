import * as ss from 'simple-statistics'
import type { StatsAxis, StatInfo } from '../types/stats'
import type { Player, PlayerWithScores } from '../types/player'

export const AXES: StatsAxis[] = [
  { key: 'distance', label: 'ドライビングディスタンス', apiKey: 'driving_distance', invert: false },
  { key: 'gir', label: 'パーオン率', apiKey: 'rate_in_regulation', invert: false },
  { key: 'putts', label: '平均パット数', apiKey: 'avg_putts', invert: true },
  { key: 'birdieBreak', label: 'パーブレーク率', apiKey: 'rate_par_break', invert: false },
  { key: 'scramble', label: 'スクランブル率', apiKey: 'rate_recovery', invert: false },
  { key: 'fairway', label: 'フェアウェイキープ率', apiKey: 'fair_keep', invert: false },
]

export function scoreSevenLevels(players: Player[]): PlayerWithScores[] {
  const effPlayers = players.map((p) => {
    const eff: { [key: string]: number | null } = {}
    for (const a of AXES) {
      if (p.raw === null) {
        eff[a.key] = null
      } else {
        const v = p.raw[a.key]
        eff[a.key] = typeof v === "number" ? (a.invert ? -v : v) : null
      }
    }
    return { ...p, eff }
  })

  const stat: { [key: string]: StatInfo } = {}
  for (const a of AXES) {
    const vals = effPlayers
      .map((p) => p.eff[a.key])
      .filter((v): v is number => v !== null)
    const sorted = [...vals].sort((a, b) => a - b)
    stat[a.key] = { 
      count: vals.length,
      min: Math.min(...vals),
      max: Math.max(...vals),
      sorted
    }
  }

  function percentileToScore(value: number | null, statInfo: StatInfo): number | null {
    if (!Number.isFinite(value)) {
      return null
    }
    
    if (statInfo.count === 0) return 4
    
    const percentile = ss.quantileRank(statInfo.sorted, value as number)
    const score = Math.round(percentile * 6) + 1
    return Math.min(7, Math.max(1, score))
  }

  return players.map((p) => {
    const scores: { [key: string]: number | null } = {}
    for (const a of AXES) {
      if (p.raw === null) {
        scores[a.key] = null
      } else {
        const vEff = typeof p.raw[a.key] === "number"
          ? a.invert ? -p.raw[a.key] : p.raw[a.key]
          : null
        scores[a.key] = percentileToScore(vEff, stat[a.key])
      }
    }
    return { 
      ...p, 
      scores, 
      eff: effPlayers.find(ep => ep.name === p.name)?.eff || {},
      stat: JSON.parse(JSON.stringify(stat)) 
    } as PlayerWithScores
  })
}
