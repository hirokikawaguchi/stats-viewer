import { Page, Locator } from '@playwright/test'

export class PlayerSidebar {
  readonly page: Page
  readonly sidebar: Locator
  
  constructor(page: Page) {
    this.page = page
    this.sidebar = page.locator('#sidebar')
  }

  async getPlayerItems() {
    return await this.sidebar.locator('.player-item').all()
  }

  async getPlayerNames() {
    const items = await this.getPlayerItems()
    const names: string[] = []
    for (const item of items) {
      const name = await item.locator('.player-name').textContent()
      if (name) names.push(name.replace('（データなし）', '').trim())
    }
    return names
  }

  async getSelectedPlayerNames() {
    const checked = await this.page.locator('#player-list input[type="checkbox"]:checked').all()
    const names: string[] = []
    for (const checkbox of checked) {
      const value = await checkbox.getAttribute('value')
      if (value) names.push(value)
    }
    return names
  }

  async hasNoDataLabel(playerName: string) {
    const item = this.page.locator(`.player-item:has(input[value="${playerName}"])`)
    const noDataLabel = item.locator('.no-data-label')
    return await noDataLabel.isVisible()
  }
}
