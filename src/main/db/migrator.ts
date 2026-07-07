import { migrations } from './migrations'
import type { DatabaseConnection } from './types'

export function runMigrations(db: DatabaseConnection): void {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `)

  const appliedRows = db.prepare('SELECT id FROM schema_migrations').all() as Array<{ id: number }>
  const appliedIds = new Set(appliedRows.map((row) => row.id))

  for (const migration of migrations) {
    if (appliedIds.has(migration.id)) continue

    db.exec('BEGIN')
    try {
      db.exec(migration.sql)
      db.prepare('INSERT INTO schema_migrations (id, name, applied_at) VALUES (?, ?, ?)')
        .run(migration.id, migration.name, new Date().toISOString())
      db.exec('COMMIT')
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
  }
}
