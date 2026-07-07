import type { MailAccount, MailFolder, MailMessage } from '../../../shared/types/mail'
import { getDatabase, jsonDb, persistFallbackDatabase } from '../database'
import { accountSelectSql } from './mappers'
import { folderRepository } from './folderRepository'
import { messageRepository } from './messageRepository'
import { syncStateRepository } from './syncStateRepository'

const now = new Date()

export async function seedMockData(): Promise<void> {
  const db = getDatabase()
  if (db && db.prepare(`SELECT COUNT(*) AS count FROM (${accountSelectSql})`).get()) {
    const row = db.prepare('SELECT COUNT(*) AS count FROM accounts').get() as { count: number }
    if (row.count > 0) return
  }

  if (jsonDb.accounts.length > 0) return

  const account: MailAccount = {
    id: 'acc-demo',
    email: 'hello@liquidmail.app',
    displayName: 'Liquid Demo',
    imapHost: 'imap.example.com',
    imapPort: 993,
    smtpHost: 'smtp.example.com',
    smtpPort: 465,
    secure: true,
    createdAt: now.toISOString()
  }

  const folders: MailFolder[] = [
    { id: 'folder-inbox', accountId: account.id, name: 'Inbox', path: 'INBOX', unreadCount: 3, totalCount: 8, icon: 'inbox' },
    { id: 'folder-sent', accountId: account.id, name: 'Sent', path: 'Sent', unreadCount: 0, totalCount: 4, icon: 'sent' },
    { id: 'folder-drafts', accountId: account.id, name: 'Drafts', path: 'Drafts', unreadCount: 0, totalCount: 2, icon: 'drafts' },
    { id: 'folder-archive', accountId: account.id, name: 'Archive', path: 'Archive', unreadCount: 0, totalCount: 12, icon: 'archive' }
  ]

  const subjects = [
    'Welcome to LiquidMail',
    'Design review notes',
    'Your weekly product pulse',
    'Invoice draft for approval',
    'New sign-in from macOS',
    'Roadmap sync tomorrow',
    'A softer way to manage email',
    'Build artifacts are ready'
  ]

  const messages: MailMessage[] = subjects.map((subject, index) => ({
    id: `msg-${index + 1}`,
    accountId: account.id,
    folderId: 'folder-inbox',
    uid: index + 1,
    from: index % 2 === 0 ? 'Mira Stone <mira@northstar.dev>' : 'Alex Kim <alex@studio.blue>',
    to: [account.email],
    subject,
    preview: 'A clean mock message with enough texture to make the MVP feel alive and useful.',
    body: `<p>Hi there,</p><p>This is a polished mock email for the LiquidMail MVP. The layout, local storage boundary, IPC contracts, and service seams are ready for real IMAP/SMTP integration.</p><p>Everything in the renderer talks through preload, keeping Node APIs out of the UI.</p>`,
    date: new Date(now.getTime() - index * 1000 * 60 * 60 * 5).toISOString(),
    read: index > 2,
    starred: index === 1,
    hasAttachments: index === 3
  }))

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
    await folderRepository.addMany(folders)
    await messageRepository.addMany(messages)
    await syncStateRepository.markSuccess(account.id, now.toISOString())
    return
  }

  jsonDb.accounts = [account]
  jsonDb.folders = folders
  jsonDb.messages = messages
  jsonDb.syncState = { [account.id]: { lastSyncedAt: now.toISOString() } }
  await persistFallbackDatabase()
}
