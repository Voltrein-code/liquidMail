import { app } from 'electron'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { seedMockData } from './repositories/mockData'
import { runMigrations } from './migrator'
import type { DatabaseConnection } from './types'

type JsonDatabase = {
  accounts: unknown[]
  folders: unknown[]
  messages: unknown[]
  syncState: Record<string, unknown>
}

const fallbackPath = () => join(app.getPath('userData'), 'liquidmail-dev-db.json')

export let jsonDb: JsonDatabase = {
  accounts: [],
  folders: [],
  messages: [],
  syncState: {}
}

let sqliteDb: DatabaseConnection | null = null

export async function initializeDatabase(): Promise<void> {
  try {
    const Database = (await import('better-sqlite3')).default as unknown as { new (path: string): DatabaseConnection }
    const dbPath = join(app.getPath('userData'), 'liquidmail.sqlite')
    sqliteDb = new Database(dbPath)
    runMigrations(sqliteDb)
  } catch {
    await loadFallbackDatabase()
  }

  await seedMockData()
}

export function getDatabase(): DatabaseConnection | null {
  return sqliteDb
}

export async function loadFallbackDatabase(): Promise<void> {
  try {
    const raw = await readFile(fallbackPath(), 'utf8')
    jsonDb = JSON.parse(raw) as JsonDatabase
  } catch {
    await persistFallbackDatabase()
  }
}

export async function persistFallbackDatabase(): Promise<void> {
  const path = fallbackPath()
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, JSON.stringify(jsonDb, null, 2), 'utf8')
}
