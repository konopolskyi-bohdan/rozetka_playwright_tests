import { expect, type Locator, type Page } from '@playwright/test'

export class ProductPage {
  readonly page: Page
  readonly title: Locator
  readonly buyButton: Locator

  constructor(page: Page) {
    this.page = page
    this.title = page.locator('h1.product__title')
    this.buyButton = page.locator('button.buy-button, button[data-testid="buy-button"], button').filter({ hasText: 'Купити' }).first()
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.title).toBeVisible()
    await expect(this.buyButton).toBeVisible()
  }

  async getTitle(): Promise<string> {
    return (await this.title.textContent())?.trim() ?? ''
  }
}
