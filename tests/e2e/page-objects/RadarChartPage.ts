import { Page, Locator } from '@playwright/test'

export class RadarChartPage {
  readonly page: Page
  readonly playerList: Locator
  readonly radarChart: Locator
  readonly yearRadio2022: Locator
  readonly yearRadio2023: Locator
  readonly yearRadio2024: Locator
  readonly yearRadio2025: Locator
  readonly autoToggle: Locator
  readonly chartCard: Locator
  
  constructor(page: Page) {
    this.page = page
    this.playerList = page.locator('#player-list')
    this.radarChart = page.locator('#radar')
    this.yearRadio2022 = page.locator('input[name="year"][value="2022"]')
    this.yearRadio2023 = page.locator('input[name="year"][value="2023"]')
    this.yearRadio2024 = page.locator('input[name="year"][value="2024"]')
    this.yearRadio2025 = page.locator('input[name="year"][value="2025"]')
    this.autoToggle = page.locator('#auto-year-toggle')
    this.chartCard = page.locator('.chart-card')
  }

  async goto() {
    await this.page.goto('/')
  }

  async selectPlayer(playerName: string) {
    const checkbox = this.page.locator(`input[type="checkbox"][value="${playerName}"]`)
    await checkbox.check()
  }

  async unselectPlayer(playerName: string) {
    const checkbox = this.page.locator(`input[type="checkbox"][value="${playerName}"]`)
    await checkbox.uncheck()
  }

  async selectYear(year: number) {
    const radio = this.page.locator(`input[name="year"][value="${year}"]`)
    await radio.check()
  }

  async enableAutoRotation() {
    await this.autoToggle.check()
  }

  async disableAutoRotation() {
    await this.autoToggle.uncheck()
  }

  async clickFocusButton(playerId: string) {
    const focusBtn = this.page.locator(`.focus-btn[data-pid="${playerId}"]`)
    await focusBtn.click()
  }

  async isInFocusMode(): Promise<boolean> {
    return await this.chartCard.evaluate((el) => el.classList.contains('focus-mode'))
  }

  async getPlayerCenterInfo() {
    const centerInfo = this.page.locator('.player-center-info')
    return {
      visible: await centerInfo.isVisible(),
      name: await centerInfo.locator('.player-name-large').textContent(),
      rank: await centerInfo.locator('.stat-label:has-text("順位") + .stat-value').textContent(),
      points: await centerInfo.locator('.stat-label:has-text("ポイント") + .stat-value').textContent(),
    }
  }
}
