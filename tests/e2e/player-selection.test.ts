import { test, expect } from '@playwright/test'
import { RadarChartPage } from './page-objects/RadarChartPage'
import { PlayerSidebar } from './page-objects/PlayerSidebar'
import { mockLPGAAPI } from './fixtures/mock-api'

test.describe('選手選択テスト', () => {
  test.beforeEach(async ({ page }) => {
    await mockLPGAAPI(page)
  })
  test('選手を選択するとチェックボックスがONになる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // 選択状態の確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).toContain('佐久間 朱莉')
  })

  test('複数の選手を選択できる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 複数選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    await radarPage.selectPlayer('神谷 そら')
    
    // 選択状態の確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).toContain('佐久間 朱莉')
    expect(selected).toContain('神谷 そら')
    expect(selected.length).toBe(2)
  })

  test('選手の選択を解除できる', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 選手を選択
    await radarPage.selectPlayer('佐久間 朱莉')
    
    // 選択を解除
    await radarPage.unselectPlayer('佐久間 朱莉')
    
    // 選択状態の確認
    const selected = await sidebar.getSelectedPlayerNames()
    expect(selected).not.toContain('佐久間 朱莉')
  })

  test('データなし選手に「（データなし）」ラベルが表示される', async ({ page }) => {
    const radarPage = new RadarChartPage(page)
    const sidebar = new PlayerSidebar(page)
    await radarPage.goto()
    
    // 2022年に切り替え（データなし状態にする）
    await radarPage.selectYear(2022)
    
    // 待機（データ取得完了まで）
    await page.waitForTimeout(1000)
    
    // データなしラベルの確認（403エラーになる選手）
    const playerNames = await sidebar.getPlayerNames()
    
    // 少なくとも1人はデータなしラベルが表示される
    let hasNoDataLabel = false
    for (const name of playerNames) {
      if (await sidebar.hasNoDataLabel(name)) {
        hasNoDataLabel = true
        break
      }
    }
    expect(hasNoDataLabel).toBe(true)
  })
})
