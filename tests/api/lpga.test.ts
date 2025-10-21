import { describe, test, expect, vi } from 'vitest'
import { fetchPlayerStats } from '../../src/api/lpga'

describe('fetchPlayerStats', () => {
  test('403エラーを適切にハンドリングする', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      status: 403,
      ok: false
    }))
    
    const result = await fetchPlayerStats('1000000', 2022)
    expect(result.success).toBe(false)
    expect(result.error).toBe('DATA_NOT_AVAILABLE')
  })
  
  test('正常なAPIレスポンスを処理する', async () => {
    const mockData = {
      jlpgatour: {
        driving_distance: '250.5',
        rate_in_regulation: '75.2'
      }
    }
    
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      json: () => Promise.resolve(mockData)
    }))
    
    const result = await fetchPlayerStats('1000000', 2025)
    expect(result.success).toBe(true)
    expect(result.data).toEqual(mockData)
  })
})
