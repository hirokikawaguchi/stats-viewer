export interface Player {
  id: string
  name: string
  imageUrl: string
  raw: PlayerRawStats | null
  mercedesRank?: number | null
  mercedesPoints?: number | null
}

export interface PlayerRawStats {
  distance: number
  gir: number
  putts: number
  birdieBreak: number
  scramble: number
  fairway: number
  [key: string]: number
}

export interface PlayerWithScores extends Player {
  scores: {
    [key: string]: number | null
  }
  eff: {
    [key: string]: number | null
  }
}

export interface MercedesRanking {
  rank: number
  id: string
  name: string
  points: number
  wins: number
  prize: number
  games: number
}
