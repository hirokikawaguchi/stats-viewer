import { MercedesRanking } from '../types/player'

export const MERCEDES_DATA_2025: MercedesRanking[] = [
  { rank: 1, id: "1005446", name: "佐久間 朱莉", points: 1967.90, wins: 3, prize: 159061767, games: 29 },
  { rank: 2, id: "1005400", name: "神谷 そら", points: 1644.31, wins: 2, prize: 114520000, games: 27 },
  { rank: 3, id: "1002999", name: "河本 結", points: 1480.70, wins: 2, prize: 109296106, games: 24 },
  { rank: 4, id: "1007211", name: "菅 楓華", points: 1335.36, wins: 1, prize: 76947880, games: 28 },
  { rank: 5, id: "1004992", name: "山下 美夢有", points: 1231.99, wins: 0, prize: 4500000, games: 1 },
  { rank: 6, id: "1004258", name: "金澤 志奈", points: 1200.00, wins: 0, prize: 0, games: 0 },
  { rank: 7, id: "1006728", name: "荒木 優奈", points: 1100.00, wins: 0, prize: 0, games: 0 },
  { rank: 8, id: "1006785", name: "小林 光希", points: 1000.00, wins: 0, prize: 0, games: 0 },
  { rank: 9, id: "1007103", name: "入谷 響", points: 900.00, wins: 0, prize: 0, games: 0 },
  { rank: 10, id: "1006684", name: "ウー チャイェン", points: 800.00, wins: 0, prize: 0, games: 0 },
  { rank: 11, id: "1006452", name: "仲村 果乃", points: 700.00, wins: 0, prize: 0, games: 0 },
  { rank: 12, id: "1007125", name: "髙野 愛姫", points: 600.00, wins: 0, prize: 0, games: 0 },
  { rank: 13, id: "1005447", name: "稲垣 那奈子", points: 500.00, wins: 0, prize: 0, games: 0 },
  { rank: 14, id: "1006036", name: "都 玲華", points: 400.00, wins: 0, prize: 0, games: 0 }
]

export function getMercedesData(): MercedesRanking[] {
  return MERCEDES_DATA_2025
}
