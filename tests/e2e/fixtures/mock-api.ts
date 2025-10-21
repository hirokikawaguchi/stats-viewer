import { Page } from '@playwright/test'

export const mockLPGAAPI = async (page: Page) => {
  await page.route('https://open-api.lpga.or.jp/OWS/members/**/stats/**/json', (route) => {
    const url = route.request().url()
    const yearMatch = url.match(/\/stats\/(\d{4})\.json/)
    const playerIdMatch = url.match(/members\/(\d+)\/stats/)
    
    if (yearMatch && playerIdMatch) {
      const year = parseInt(yearMatch[1])
      // const playerId = playerIdMatch[1] // 未使用のためコメントアウト
      
      // 2022-2024年は403エラー（データなし）
      if (year < 2025) {
        route.fulfill({ status: 403 })
        return
      }
      
      // 2025年はモックデータを返す
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          jlpgatour: {
            driving_distance: '250.5',
            rate_in_regulation: '75.2',
            avg_putts: '1.8',
            rate_par_break: '20.5',
            rate_recovery: '65.0',
            fair_keep: '70.0',
            mb_point_no: '1',
            mb_point: '1967.90'
          }
        })
      })
    }
  })
}
