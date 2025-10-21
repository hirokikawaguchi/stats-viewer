import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { PlayerSidebar } from './page-objects/PlayerSidebar'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('選手選択インタラクションテスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })

  test('佐久間選手を選択するとチェックボックスがONになる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // チェックボックスの状態を確認
    const checkbox = page.locator('input[type="checkbox"][value="佐久間 朱莉"]')
    await expect(checkbox).toBeChecked()
  })

  test('佐久間選手と神谷そらを選択できる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 2人の選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    await radarPage.selectPlayer('神谷 そら')
    
    // 両方のチェックボックスがONになっていることを確認
    const checkbox1 = page.locator('input[type="checkbox"][value="佐久間 朱莉"]')
    const checkbox2 = page.locator('input[type="checkbox"][value="神谷 そら"]')
    
    await expect(checkbox1).toBeChecked()
    await expect(checkbox2).toBeChecked()
    
    // 選択状態の確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).toContain('佐久間 朱莉')
    expect(selected).toContain('神谷 そら')
    expect(selected.length).toBe(2)
  })
})
