import fs from 'fs'
import path from 'path'

export function readJsonFile<T>(relativePath: string): T {
  const filePath = path.resolve(process.cwd(), relativePath)
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as T
}
