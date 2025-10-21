export interface StatsAxis {
  key: string
  label: string
  apiKey: string
  invert: boolean
}

export interface StatsResponse {
  success: boolean
  data?: LPGAStatsData
  error?: string
  fromCache?: boolean
}

export interface LPGAStatsData {
  jlpgatour: {
    driving_distance: string
    rate_in_regulation: string
    avg_putts: string
    rate_par_break: string
    rate_recovery: string
    fair_keep: string
    mb_point_no?: string
    mb_point?: string
    [key: string]: string | undefined
  }
}

export interface StatInfo {
  count: number
  min: number
  max: number
  sorted: number[]
}
