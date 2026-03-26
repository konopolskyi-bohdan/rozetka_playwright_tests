import { expect, test } from '../fixtures/app.fixture'

test.describe('Rozetka smoke', () => {
  test('home page key controls are visible', async ({ homePage }) => {
    await homePage.open()
    await expect(homePage.searchInput).toBeVisible()
    await expect(homePage.searchButton).toBeVisible()
    await expect(homePage.page.getByRole('button', { name: 'Каталог' })).toBeVisible()
  })

  test('home page has help center link', async ({ homePage }) => {
    await homePage.open()
    const helpLink = homePage.page.getByRole('link', { name: 'Довідковий центр' })
    await expect(helpLink).toBeVisible()
    await expect(helpLink).toHaveAttribute('href', /help\.rozetka\.com\.ua/)
  })
})
