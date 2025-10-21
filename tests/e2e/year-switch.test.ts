import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { PlayerSidebar } from './page-objects/PlayerSidebar'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('年切り替えテスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })
  test('年を切り替えるとラジオボタンの選択が変わる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 2023年に切り替え
    await radarPage.selectYear(2023)
    
    // ラジオボタンの確認
    await expect(radarPage.yearRadio2023).toBeChecked()
    await expect(radarPage.yearRadio2025).not.toBeChecked()
  })

  test('年を切り替えても選手の選択状態が維持される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // 年を切り替え
    await radarPage.selectYear(2024)
    
    // 待機
    await page.waitForTimeout(500)
    
    // 選択状態が維持されている
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).toContain('佐久間 朱莉')
  })

  test('年を切り替えるとコンソールに切り替えログが出力される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // コンソールログを監視
    const logs: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'log') {
        logs.push(msg.text())
      }
    })
    
    // 年を切り替え
    await radarPage.selectYear(2024)
    
    // 待機
    await page.waitForTimeout(500)
    
    // ログの確認
    expect(logs.some(log => log.includes('年切り替え'))).toBe(true)
    expect(logs.some(log => log.includes('2024'))).toBe(true)
  })
})
