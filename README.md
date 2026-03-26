# Rozetka Playwright Tests

End-to-end Playwright test project for Rozetka using POM, fixtures, test data, utilities, and setup files.

## Tech Stack

- TypeScript
- Playwright

## Project Structure

- `tests` - test scenarios
- `pages` - Page Object classes
- `fixtures` - custom Playwright fixtures
- `testData` - JSON test data
- `utils` - helper functions
- `setup` - global setup and environment config

## Installation

```bash
npm install
npx playwright install chromium
```

## Run Tests

```bash
npm test
```

Run a specific spec file:

```bash
npx playwright test tests/home-smoke.spec.ts
```

Run tests in UI mode:

```bash
npm run test:ui
```

## Reports

Open HTML report after test execution:

```bash
npm run report
```

## Notes

- `globalSetup` is configured in `playwright.config.ts`
- Part of the assertions uses values from `testData/*.json`
- Main test style: short scenario-based smoke tests
