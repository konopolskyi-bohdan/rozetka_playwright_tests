import { expect, type Locator, type Page } from '@playwright/test'

export class SearchResultsPage {
  readonly page: Page
  readonly goodsTiles: Locator
  readonly firstGoodsLink: Locator
  readonly firstGoodsTitle: Locator

  constructor(page: Page) {
    this.page = page
    this.goodsTiles = page.locator('rz-product-tile')
    this.firstGoodsLink = page.locator('a.goods-tile__heading').first()
    this.firstGoodsTitle = page.locator('a.goods-tile__heading span').first()
  }

  async waitForResults(): Promise<void> {
    await expect(this.goodsTiles.first()).toBeVisible()
  }

  async openFirstProduct(): Promise<string> {
    const title = (await this.firstGoodsTitle.textContent())?.trim() ?? ''
    await this.firstGoodsLink.click()
    return title
  }
}
