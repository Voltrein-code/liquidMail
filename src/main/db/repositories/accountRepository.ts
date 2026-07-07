import crypto from 'node:crypto'
import type { MailAccount } from '../../../shared/types/mail'
import { getDatabase, jsonDb, persistFallbackDatabase } from '../database'
import { accountSelectSql, mapAccount } from './mappers'

type AddAccountRecord = Omit<MailAccount, 'id' | 'createdAt'>

export const accountRepository = {
  async all(): Promise<MailAccount[]> {
    const db = getDatabase()
    if (db) {
      return db.prepare(`${accountSelectSql} ORDER BY created_at ASC`).all().map(mapAccount)
    }

    return jsonDb.accounts as MailAccount[]
  },

  async add(input: AddAccountRecord): Promise<MailAccount> {
    const account: MailAccount = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date().toISOString()
    }

    const db = getDatabase()
    if (db) {
      db.prepare(`
        INSERT INTO accounts (
          id,
          email,
          display_name,
          imap_host,
          imap_port,
          smtp_host,
          smtp_port,
          secure,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        account.id,
        account.email,
        account.displayName,
        account.imapHost,
        account.imapPort,
        account.smtpHost,
        account.smtpPort,
        account.secure ? 1 : 0,
        account.createdAt
      )
      return account
    }

    jsonDb.accounts = [...jsonDb.accounts, account]
    await persistFallbackDatabase()
    return account
  }
}
