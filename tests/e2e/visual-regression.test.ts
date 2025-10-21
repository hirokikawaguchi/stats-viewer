import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('ビジュアルリグレッションテスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })

  test('初期状態のスナップショット', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 画面全体のスナップショット
    await expect(page).toHaveScreenshot('initial-state.png', {
      fullPage: true,
      animations: 'disabled'
    })
  })

  test('佐久間選手選択時のスナップショット', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 佐久間選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // チャートの更新を待つ
    await page.waitForTimeout(1000)
    
    // 画面全体のスナップショット
    await expect(page).toHaveScreenshot('sakuma-selected.png', {
      fullPage: true,
      animations: 'disabled'
    })
    
    // レーダーチャート部分のスナップショット
    await expect(radarPage.radarChart).toHaveScreenshot('sakuma-radar-chart.png', {
      animations: 'disabled'
    })
  })

  test('佐久間選手と神谷そら選択時のスナップショット', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 2人の選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    await page.waitForTimeout(500)
    await radarPage.selectPlayer('神谷 そら')
    
    // チャートの更新を待つ
    await page.waitForTimeout(1000)
    
    // 画面全体のスナップショット
    await expect(page).toHaveScreenshot('two-players-selected.png', {
      fullPage: true,
      animations: 'disabled'
    })
    
    // レーダーチャート部分のスナップショット
    await expect(radarPage.radarChart).toHaveScreenshot('two-players-radar-chart.png', {
      animations: 'disabled'
    })
    
    // サイドバー部分のスナップショット
    const sidebar = page.locator('#sidebar')
    await expect(sidebar).toHaveScreenshot('two-players-sidebar.png')
  })

  test('選手リスト部分のスナップショット', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期化を待つ
    await page.waitForTimeout(3000)
    
    // 選手リストのスナップショット
    await expect(radarPage.playerList).toHaveScreenshot('player-list.png')
  })
})
