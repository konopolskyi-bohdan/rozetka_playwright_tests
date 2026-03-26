import { expect, test } from '../fixtures/app.fixture'
import { readJsonFile } from '../utils/jsonUtils'

type SearchData = {
  queries: string[]
  negativeQueries: string[]
}

type LinksData = {
  supportLinks: Array<{ name: string; pattern: string }>
  socialLinks: string[]
}

const searchData = readJsonFile<SearchData>('testData/searchData.json')
const linksData = readJsonFile<LinksData>('testData/linksData.json')

test.describe('Rozetka home scenarios', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open()
  })

  test('header core controls are ready', async ({ homePage }) => {
    await expect(homePage.logoLink).toBeVisible()
    await expect(homePage.catalogButton).toBeVisible()
    await expect(homePage.searchInput).toBeVisible()
    await expect(homePage.searchButton).toBeVisible()
  })

  test('search field accepts text and keeps value', async ({ homePage }) => {
    await homePage.typeInSearch(searchData.queries[0])
    await expect(homePage.searchInput).toHaveValue(searchData.queries[0])
    await expect(homePage.clearSearchButton).toBeVisible()
  })

  test('search can be cleared by control', async ({ homePage }) => {
    await homePage.typeInSearch('телефон')
    await homePage.clearSearch()
    await expect(homePage.searchInput).toHaveValue('')
  })

  test('voice search button is available', async ({ homePage }) => {
    await expect(homePage.voiceSearchButton).toBeVisible()
    await expect(homePage.voiceSearchButton).toBeEnabled()
  })

  test('search placeholder matches expected text', async ({ homePage }) => {
    await expect(homePage.searchInput).toHaveAttribute('placeholder', /Я шукаю/i)
  })

  test('comparison entry opens comparison page', async ({ homePage }) => {
    await expect(homePage.comparisonLink).toBeVisible()
    await expect(homePage.comparisonLink).toHaveAttribute('href', /comparison/)
    await expect(homePage.comparisonLink).toBeEnabled()
  })

  test('cart trigger is present and clickable', async ({ homePage }) => {
    await expect(homePage.cartButton).toBeVisible()
    await expect(homePage.cartButton).toBeEnabled()
  })

  test('help center link points to support portal', async ({ homePage }) => {
    const helpCenterDomain = linksData.supportLinks.find(link => link.name === 'helpCenter')?.pattern ?? 'help.rozetka.com.ua'
    await expect(homePage.helpCenterLink).toBeVisible()
    await expect(homePage.helpCenterLink).toHaveAttribute('href', new RegExp(helpCenterDomain.replace('.', '\\.')))
  })

  test('chat link points to telegram bot', async ({ homePage }) => {
    const chatDomain = linksData.supportLinks.find(link => link.name === 'chat')?.pattern ?? 't.me'
    await expect(homePage.chatLink).toBeVisible()
    await expect(homePage.chatLink).toHaveAttribute('href', new RegExp(chatDomain.replace('.', '\\.')))
  })

  test('stores link opens retail locations page', async ({ homePage }) => {
    await homePage.openStores()
    await expect(homePage.page).toHaveURL(/retail/)
  })

  test('tracking link opens order tracking page', async ({ homePage }) => {
    await homePage.openTracking()
    await expect(homePage.page).toHaveURL(/tracking/)
    await expect(homePage.page.locator('body')).toBeVisible()
  })

  test('sign-in call to action is visible', async ({ homePage }) => {
    await expect(homePage.signInButton).toBeVisible()
    await expect(homePage.signInButton).toBeEnabled()
  })

  test('app download links are present', async ({ homePage }) => {
    await expect(homePage.appStoreLink).toBeVisible()
    await expect(homePage.googlePlayLink).toBeVisible()
  })

  test('social block title is visible', async ({ homePage }) => {
    await expect(homePage.socialTitle).toBeVisible()
    await expect(homePage.tiktokLink).toBeVisible()
    await expect(homePage.telegramLink).toBeVisible()
  })

  test('facebook and youtube links are visible', async ({ homePage }) => {
    await expect(homePage.facebookLink).toBeVisible()
    await expect(homePage.youtubeLink).toBeVisible()
  })

  test('instagram and x links are visible', async ({ homePage }) => {
    await expect(homePage.instagramLink).toBeVisible()
    await expect(homePage.xLink).toBeVisible()
  })

  test('viber link points to viber domain', async ({ homePage }) => {
    await expect(homePage.viberLink).toBeVisible()
    await expect(homePage.viberLink).toHaveAttribute('href', /viber\.com|invite\.viber\.com/)
  })

  test('about link opens company page', async ({ homePage }) => {
    await homePage.openAbout()
    await expect(homePage.page).toHaveURL(/pages\/about/)
  })

  test('contacts link opens contacts page', async ({ homePage }) => {
    await homePage.openContacts()
    await expect(homePage.page).toHaveURL(/contacts/)
  })

  test('vacancies link opens careers page', async ({ homePage }) => {
    await homePage.openVacancies()
    await expect(homePage.page).toHaveURL(/careers/)
  })

  test('support block title is present', async ({ homePage }) => {
    await expect(homePage.supportTitle).toBeVisible()
    await expect(homePage.helpCenterLink).toBeVisible()
    await expect(homePage.chatLink).toBeVisible()
  })
})
