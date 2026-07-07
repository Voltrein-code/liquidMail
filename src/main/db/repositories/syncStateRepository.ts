import type { SyncState } from '../../../shared/types/mail'
import { getDatabase, jsonDb, persistFallbackDatabase } from '../database'

type SyncStateRow = {
  accountId: string
  lastSyncedAt?: string | null
  error?: string | null
}

export const syncStateRepository = {
  async latest(): Promise<SyncState> {
    const db = getDatabase()
    if (db) {
      const row = db.prepare(`
        SELECT
          account_id AS accountId,
          last_synced_at AS lastSyncedAt,
          error
        FROM sync_state
        ORDER BY last_synced_at DESC
        LIMIT 1
      `).get() as SyncStateRow | undefined

      return {
        isSyncing: false,
        lastSyncedAt: row?.lastSyncedAt ?? undefined,
        error: row?.error ?? undefined
      }
    }

    const states = Object.values(jsonDb.syncState) as Array<{ lastSyncedAt?: string; error?: string }>
    const latest = states.find(Boolean)
    return {
      isSyncing: false,
      lastSyncedAt: latest?.lastSyncedAt,
      error: latest?.error
    }
  },

  async markSuccess(accountId: string, lastSyncedAt = new Date().toISOString()): Promise<void> {
    const db = getDatabase()
    if (db) {
      db.prepare(`
        INSERT INTO sync_state (account_id, last_synced_at, error)
        VALUES (?, ?, NULL)
        ON CONFLICT(account_id) DO UPDATE SET
          last_synced_at = excluded.last_synced_at,
          error = NULL
      `).run(accountId, lastSyncedAt)
      return
    }

    jsonDb.syncState = {
      ...jsonDb.syncState,
      [accountId]: { lastSyncedAt, error: undefined }
    }
    await persistFallbackDatabase()
  },

  async markError(accountId: string, error: string): Promise<void> {
    const db = getDatabase()
    if (db) {
      db.prepare(`
        INSERT INTO sync_state (account_id, last_synced_at, error)
        VALUES (?, NULL, ?)
        ON CONFLICT(account_id) DO UPDATE SET
          error = excluded.error
      `).run(accountId, error)
      return
    }

    jsonDb.syncState = {
      ...jsonDb.syncState,
      [accountId]: { lastSyncedAt: undefined, error }
    }
    await persistFallbackDatabase()
  }
}
