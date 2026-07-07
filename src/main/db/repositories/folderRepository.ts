import type { MailFolder } from '../../../shared/types/mail'
import { getDatabase, jsonDb, persistFallbackDatabase } from '../database'
import { folderSelectSql, mapFolder } from './mappers'

export const folderRepository = {
  async all(): Promise<MailFolder[]> {
    const db = getDatabase()
    if (db) {
      return db.prepare(`${folderSelectSql} ORDER BY account_id ASC, path ASC`).all().map(mapFolder)
    }

    return jsonDb.folders as MailFolder[]
  },

  async byAccount(accountId: string): Promise<MailFolder[]> {
    const db = getDatabase()
    if (db) {
      return db.prepare(`${folderSelectSql} WHERE account_id = ? ORDER BY path ASC`).all(accountId).map(mapFolder)
    }

    return (jsonDb.folders as MailFolder[]).filter((folder) => folder.accountId === accountId)
  },

  async addMany(folders: MailFolder[]): Promise<void> {
    const db = getDatabase()
    if (db) {
      const statement = db.prepare(`
        INSERT INTO folders (
          id,
          account_id,
          name,
          path,
          unread_count,
          total_count,
          icon
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(account_id, path) DO UPDATE SET
          name = excluded.name,
          unread_count = excluded.unread_count,
          total_count = excluded.total_count,
          icon = excluded.icon
      `)
      for (const folder of folders) {
        statement.run(
          folder.id,
          folder.accountId,
          folder.name,
          folder.path,
          folder.unreadCount,
          folder.totalCount,
          folder.icon ?? 'folder'
        )
      }
      return
    }

    const existing = jsonDb.folders as MailFolder[]
    const incoming = folders.filter((folder) => !existing.some((item) => item.id === folder.id))
    jsonDb.folders = [...existing, ...incoming]
    await persistFallbackDatabase()
  }
}
