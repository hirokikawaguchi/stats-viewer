import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('Auto年切り替えテスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })
  test('AutoスイッチをONにすると年が自動的に切り替わる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 2022年に切り替え
    await radarPage.selectYear(2022)
    await page.waitForTimeout(500)
    
    // AutoをON
    await radarPage.enableAutoRotation()
    
    // 初期状態は2022年
    await expect(radarPage.yearRadio2022).toBeChecked()
    
    // 3.5秒待機（3秒表示 + 0.5秒フェード）
    await page.waitForTimeout(3500)
    
    // 2023年に切り替わっている
    await expect(radarPage.yearRadio2023).toBeChecked()
  })

  test('Autoスイッチをまた切ると年の自動切り替えが停止する', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 2022年に切り替えてAutoをON
    await radarPage.selectYear(2022)
    await page.waitForTimeout(500)
    await radarPage.enableAutoRotation()
    
    // 1秒待機
    await page.waitForTimeout(1000)
    
    // AutoをOFF
    await radarPage.disableAutoRotation()
    
    // 現在の年を記録
    const currentYear = await radarPage.yearRadio2022.isChecked() ? 2022 : 
                       await radarPage.yearRadio2023.isChecked() ? 2023 : 
                       await radarPage.yearRadio2024.isChecked() ? 2024 : 2025
    
    // 5秒待機（切り替わらないことを確認）
    await page.waitForTimeout(5000)
    
    // 年が変わっていない
    const yearRadio = page.locator(`input[name="year"][value="${currentYear}"]`)
    await expect(yearRadio).toBeChecked()
  })

  test('年が2025まで切り替わった後、2022に戻る', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 2024年に切り替えてAutoをON
    await radarPage.selectYear(2024)
    await page.waitForTimeout(500)
    await radarPage.enableAutoRotation()
    
    // 2025年に切り替わるまで待機（3.5秒）
    await page.waitForTimeout(3500)
    await expect(radarPage.yearRadio2025).toBeChecked()
    
    // さらに待機して2022年に戻ることを確認（3.5秒）
    await page.waitForTimeout(3500)
    await expect(radarPage.yearRadio2022).toBeChecked()
  })
})
