import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('Focusモードテスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })
  test('Focusボタンをクリックするとチャートが拡大する', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // Focusボタンをクリック（佐久間朱莉: 1005446）
    await radarPage.clickFocusButton('1005446')
    
    // 待機（年切り替えとAuto開始のため）
    await page.waitForTimeout(1000)
    
    // Focusモードの確認
    const isInFocus = await radarPage.isInFocusMode()
    expect(isInFocus).toBe(true)
  })

  test('Focusモード時に選手情報が中央に表示される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // Focusボタンをクリック
    await radarPage.clickFocusButton('1005446')
    
    // 待機
    await page.waitForTimeout(1000)
    
    // 選手情報の取得
    const centerInfo = await radarPage.getPlayerCenterInfo()
    
    // 情報が表示される
    expect(centerInfo.visible).toBe(true)
    expect(centerInfo.name).toContain('佐久間')
  })

  test('Focusモード時に自動的に2022年に切り替わる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期状態は2025年
    await expect(radarPage.yearRadio2025).toBeChecked()
    
    // Focusボタンをクリック
    await radarPage.clickFocusButton('1005446')
    
    // 待機（年切り替え完了まで）
    await page.waitForTimeout(1500)
    
    // 2022年に切り替わっている
    await expect(radarPage.yearRadio2022).toBeChecked()
  })

  test('Focusモード時にAutoが自動的にONになる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // 初期状態はAutoがOFF
    await expect(radarPage.autoToggle).not.toBeChecked()
    
    // Focusボタンをクリック
    await radarPage.clickFocusButton('1005446')
    
    // 待機
    await page.waitForTimeout(1500)
    
    // AutoがONになっている
    await expect(radarPage.autoToggle).toBeChecked()
  })

  test('Focusボタンを再度クリックするとFocusモードが解除される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    await radarPage.goto()
    
    // Focusモードに入る
    await radarPage.clickFocusButton('1005446')
    await page.waitForTimeout(1000)
    
    // Focusモードの確認
    expect(await radarPage.isInFocusMode()).toBe(true)
    
    // 再度クリックして解除
    await radarPage.clickFocusButton('1005446')
    await page.waitForTimeout(500)
    
    // Focusモードが解除される
    expect(await radarPage.isInFocusMode()).toBe(false)
  })
})
