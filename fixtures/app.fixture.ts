import { test as base } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { SearchResultsPage } from '../pages/SearchResultsPage'
import { ProductPage } from '../pages/ProductPage'

type AppFixtures = {
  homePage: HomePage
  searchResultsPage: SearchResultsPage
  productPage: ProductPage
}

export const test = base.extend<AppFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page))
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page))
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page))
  }
})

export { expect } from '@playwright/test'
