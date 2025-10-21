import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { PlayerSidebar } from './page-objects/PlayerSidebar'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('基本表示テスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })
  test('ページが正常に読み込まれる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // アプリケーションの初期化を待つ
    await page.waitForTimeout(3000)
    
    // タイトルの確認
    await expect(page).toHaveTitle(/LPGA Stats Viewer/)
    
    // 主要要素の存在確認
    await expect(radarPage.playerList).toBeVisible()
    
    // レーダーチャートのcanvas要素が表示されるまで待つ
    const canvas = radarPage.radarChart.locator('canvas')
    await expect(canvas).toBeVisible({ timeout: 10000 })
  })

  test('選手リストが表示される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // アプリケーションの初期化を待つ
    await page.waitForTimeout(2000)
    
    // 選手リストの取得
    const playerNames = await sidebar.getPlayerNames()
    
    // 最低1人以上の選手が表示される
    expect(playerNames.length).toBeGreaterThan(0)
    
    // 特定の選手名が含まれる（佐久間朱莉）
    expect(playerNames).toContain('佐久間 朱莉')
  })

  test('年選択ラジオボタンが4つ表示される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // アプリケーションの初期化を待つ
    await page.waitForTimeout(2000)
    
    await expect(radarPage.yearRadio2022).toBeVisible()
    await expect(radarPage.yearRadio2023).toBeVisible()
    await expect(radarPage.yearRadio2024).toBeVisible()
    await expect(radarPage.yearRadio2025).toBeVisible()
    
    // 初期状態は2025年が選択されている
    await expect(radarPage.yearRadio2025).toBeChecked()
  })

  test('レーダーチャートが表示される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // アプリケーションの初期化を待つ
    await page.waitForTimeout(3000)
    
    // EChartsのcanvas要素が存在し、適切なサイズを持つ
    const canvas = radarPage.radarChart.locator('canvas')
    await expect(canvas).toBeVisible({ timeout: 10000 })
    
    // canvas要素のサイズを確認
    const canvasElement = await canvas.elementHandle()
    const width = await canvasElement?.evaluate(el => el.width)
    const height = await canvasElement?.evaluate(el => el.height)
    
    expect(width).toBeGreaterThan(0)
    expect(height).toBeGreaterThan(0)
  })
})
