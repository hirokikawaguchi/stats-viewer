import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { PlayerSidebar } from './page-objects/PlayerSidebar'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('UI状態確認テスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })

  test('初期状態の確認', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 選手が誰も選択されていないことを確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected.length).toBe(0)
    
    // 2025年が選択されていることを確認
    await expect(radarPage.yearRadio2025).toBeChecked()
    
    // Autoがoffであることを確認
    await expect(radarPage.autoToggle).not.toBeChecked()
  })

  test('選手選択後の状態確認', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 佐久間選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // DOM要素の確認
    const checkbox = page.locator('input[type="checkbox"][value="佐久間 朱莉"]')
    await expect(checkbox).toBeChecked()
    await expect(checkbox).toBeVisible()
    await expect(checkbox).toBeEnabled()
    
    // CSSクラスの確認
    const playerItem = page.locator('.player-item:has(input[value="佐久間 朱莉"])')
    await expect(playerItem).toBeVisible()
  })

  test('複数選手選択後の状態確認', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 2人の選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    await radarPage.selectPlayer('神谷 そら')
    
    // 選択状態の詳細確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).toEqual(expect.arrayContaining(['佐久間 朱莉', '神谷 そら']))
    expect(selected.length).toBe(2)
    
    // 他の選手は選択されていないことを確認
    const checkbox3 = page.locator('input[type="checkbox"][value="河本 結"]')
    await expect(checkbox3).not.toBeChecked()
  })

  test('レーダーチャートの要素確認', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // タイトルの確認
    const title = page.locator('.chart-card')
    await expect(title).toBeVisible()
    
    // canvas要素の確認
    const canvas = radarPage.radarChart.locator('canvas')
    await expect(canvas).toBeVisible({ timeout: 10000 })
    
    // canvas要素のサイズ確認
    const box = await canvas.boundingBox()
    expect(box).not.toBeNull()
    expect(box?.width).toBeGreaterThanOrEqual(100)
    expect(box?.height).toBeGreaterThanOrEqual(100)
  })
})
