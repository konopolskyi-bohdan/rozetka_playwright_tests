import type { FullConfig } from '@playwright/test'
import fs from 'fs'
import path from 'path'

async function globalSetup(_config: FullConfig): Promise<void> {
  const testResultsDir = path.resolve(process.cwd(), 'test-results')
  const artifactsDir = path.resolve(process.cwd(), 'artifacts')

  if (!fs.existsSync(testResultsDir)) {
    fs.mkdirSync(testResultsDir, { recursive: true })
  }

  if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, { recursive: true })
  }
}

export default globalSetup
