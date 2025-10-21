import { describe, test, expect } from 'vitest'
import { scoreSevenLevels } from '../../src/core/scoring'
import type { Player } from '../../src/types/player'

describe('scoreSevenLevels', () => {
  test('正常なデータでスコア計算が正しく動作する', () => {
    const players: Player[] = [
      {
        id: '1',
        name: 'テスト選手1',
        imageUrl: '',
        raw: {
          distance: 250.5,
          gir: 75.2,
          putts: 1.8,
          birdieBreak: 20.5,
          scramble: 65.0,
          fairway: 70.0
        }
      }
    ]
    
    const result = scoreSevenLevels(players)
    expect(result[0].scores).toBeDefined()
    expect(result[0].scores.distance).toBeGreaterThanOrEqual(1)
    expect(result[0].scores.distance).toBeLessThanOrEqual(7)
  })
  
  test('nullデータでエラーが発生しない', () => {
    const players: Player[] = [
      { id: '1', name: 'データなし選手', imageUrl: '', raw: null }
    ]
    
    expect(() => scoreSevenLevels(players)).not.toThrow()
    const result = scoreSevenLevels(players)
    expect(result[0].scores.distance).toBeNull()
  })
})
