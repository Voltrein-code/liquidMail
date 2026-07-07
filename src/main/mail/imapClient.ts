import { ImapFlow } from 'imapflow'
import crypto from 'node:crypto'
import type { MailAccount, MailFolder, MailMessage } from '../../shared/types/mail'
import { readCredential } from '../security/credentials'

export const imapClient = {
  async fetchFolders(account: MailAccount): Promise<MailFolder[]> {
    const password = await readCredential(account.id)
    if (!password || account.imapHost.includes('example.com')) return []

    const client = new ImapFlow({
      host: account.imapHost,
      port: account.imapPort,
      secure: account.secure,
      auth: { user: account.email, pass: password }
    })

    await client.connect()
    try {
      const boxes = await client.list()
      return boxes.map((box) => ({
        id: crypto.randomUUID(),
        accountId: account.id,
        name: box.name,
        path: box.path,
        unreadCount: 0,
        totalCount: 0,
        icon: box.path.toUpperCase() === 'INBOX' ? 'inbox' : 'folder'
      }))
    } finally {
      await client.logout()
    }
  },

  async fetchInboxHeaders(): Promise<MailMessage[]> {
    return []
  }
}
