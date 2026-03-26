import { expect, type Locator, type Page } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly searchInput: Locator
  readonly searchButton: Locator
  readonly catalogButton: Locator
  readonly logoLink: Locator
  readonly comparisonLink: Locator
  readonly cartButton: Locator
  readonly helpCenterLink: Locator
  readonly chatLink: Locator
  readonly storesLink: Locator
  readonly trackingLink: Locator
  readonly signInButton: Locator
  readonly appStoreLink: Locator
  readonly googlePlayLink: Locator
  readonly tiktokLink: Locator
  readonly telegramLink: Locator
  readonly facebookLink: Locator
  readonly youtubeLink: Locator
  readonly instagramLink: Locator
  readonly xLink: Locator
  readonly viberLink: Locator
  readonly aboutLink: Locator
  readonly contactsLink: Locator
  readonly vacanciesLink: Locator
  readonly clearSearchButton: Locator
  readonly voiceSearchButton: Locator
  readonly supportTitle: Locator
  readonly socialTitle: Locator

  constructor(page: Page) {
    this.page = page
    this.searchInput = page.locator('input[name="search"]')
    this.searchButton = page.getByRole('button', { name: 'Знайти' })
    this.catalogButton = page.getByRole('button', { name: 'Каталог' })
    this.logoLink = page.getByRole('link', { name: 'Rozetka Logo' })
    this.comparisonLink = page.getByRole('link', { name: 'Списки порівнянь' })
    this.cartButton = page.getByRole('button', { name: 'Відкрити корзину' })
    this.helpCenterLink = page.getByRole('link', { name: 'Довідковий центр' }).first()
    this.chatLink = page.getByRole('link', { name: 'Чат з ROZETKA' }).first()
    this.storesLink = page.getByRole('link', { name: 'Магазини Rozetka' }).first()
    this.trackingLink = page.getByRole('link', { name: 'Відстежити посилку' }).first()
    this.signInButton = page.getByRole('button', { name: 'Увійдіть в особистий кабінет' })
    this.appStoreLink = page.getByRole('link', { name: /AppStore|Додаток для iOS/i }).first()
    this.googlePlayLink = page.getByRole('link', { name: /Google Play|Додаток для Android/i }).first()
    this.tiktokLink = page.getByRole('link', { name: 'TikTok' }).first()
    this.telegramLink = page.getByRole('link', { name: 'Telegram' }).first()
    this.facebookLink = page.getByRole('link', { name: 'Facebook' }).first()
    this.youtubeLink = page.getByRole('link', { name: 'YouTube' }).first()
    this.instagramLink = page.getByRole('link', { name: 'Instagram' }).first()
    this.xLink = page.getByRole('link', { name: 'X' }).first()
    this.viberLink = page.getByRole('link', { name: 'Viber' }).first()
    this.aboutLink = page.getByRole('link', { name: 'Про нас' }).first()
    this.contactsLink = page.getByRole('link', { name: 'Контакти' }).first()
    this.vacanciesLink = page.getByRole('link', { name: 'Вакансії' }).first()
    this.clearSearchButton = page.getByRole('button', { name: 'Очистити пошук' })
    this.voiceSearchButton = page.getByRole('button', { name: 'Голосовий пошук' })
    this.supportTitle = page.getByText('Довідковий центр').first()
    this.socialTitle = page.getByText('Ми в соціальних мережах').first()
  }

  async open(): Promise<void> {
    await this.page.goto('/')
    await expect(this.searchInput).toBeVisible()
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query)
    await this.searchInput.press('Enter')
  }

  async typeInSearch(query: string): Promise<void> {
    await this.searchInput.click()
    await this.searchInput.fill('')
    await this.searchInput.pressSequentially(query)
  }

  async clearSearch(): Promise<void> {
    await this.clearSearchButton.click()
  }

  async openComparison(): Promise<void> {
    await this.comparisonLink.click()
  }

  async openTracking(): Promise<void> {
    await this.trackingLink.click()
  }

  async openStores(): Promise<void> {
    await this.storesLink.click()
  }

  async openAbout(): Promise<void> {
    await this.aboutLink.click()
  }

  async openContacts(): Promise<void> {
    await this.contactsLink.click()
  }

  async openVacancies(): Promise<void> {
    await this.vacanciesLink.click()
  }
}
