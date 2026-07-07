import type { MailMessage } from '../../../shared/types/mail'
import { getDatabase, jsonDb, persistFallbackDatabase } from '../database'
import { mapMessage, messageSelectSql } from './mappers'

export const messageRepository = {
  async all(): Promise<MailMessage[]> {
    const db = getDatabase()
    if (db) {
      return db.prepare(`${messageSelectSql} ORDER BY date DESC`).all().map(mapMessage)
    }

    return jsonDb.messages as MailMessage[]
  },

  async byFolder(folderId: string): Promise<MailMessage[]> {
    const db = getDatabase()
    if (db) {
      return db.prepare(`${messageSelectSql} WHERE folder_id = ? ORDER BY date DESC`).all(folderId).map(mapMessage)
    }

    return (jsonDb.messages as MailMessage[]).filter((message) => message.folderId === folderId)
  },

  async loadBody(messageId: string): Promise<MailMessage> {
    const db = getDatabase()
    if (db) {
      db.prepare('UPDATE messages SET read = 1 WHERE id = ?').run(messageId)
      const message = db.prepare(`${messageSelectSql} WHERE id = ?`).get(messageId)
      if (!message) throw new Error('Message not found')
      return mapMessage(message)
    }

    const messages = jsonDb.messages as MailMessage[]
    const message = messages.find((item) => item.id === messageId)
    if (!message) throw new Error('Message not found')
    message.read = true
    await persistFallbackDatabase()
    return message
  },

  async addMany(messages: MailMessage[]): Promise<void> {
    const db = getDatabase()
    if (db) {
      const statement = db.prepare(`
        INSERT INTO messages (
          id,
          account_id,
          folder_id,
          uid,
          sender,
          recipients,
          subject,
          preview,
          body,
          date,
          read,
          starred,
          has_attachments
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(account_id, folder_id, uid) DO UPDATE SET
          sender = excluded.sender,
          recipients = excluded.recipients,
          subject = excluded.subject,
          preview = excluded.preview,
          body = COALESCE(excluded.body, messages.body),
          date = excluded.date,
          read = excluded.read,
          starred = excluded.starred,
          has_attachments = excluded.has_attachments
      `)
      for (const message of messages) {
        statement.run(
          message.id,
          message.accountId,
          message.folderId,
          message.uid,
          message.from,
          JSON.stringify(message.to),
          message.subject,
          message.preview,
          message.body ?? null,
          message.date,
          message.read ? 1 : 0,
          message.starred ? 1 : 0,
          message.hasAttachments ? 1 : 0
        )
      }
      return
    }

    const existing = jsonDb.messages as MailMessage[]
    const incoming = messages.filter((message) => !existing.some((item) => item.id === message.id))
    jsonDb.messages = [...existing, ...incoming]
    await persistFallbackDatabase()
  }
}
