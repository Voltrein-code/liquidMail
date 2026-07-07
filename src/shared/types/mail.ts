export type ThemeMode = 'light' | 'dark'

export type MailAccount = {
  id: string
  email: string
  displayName: string
  imapHost: string
  imapPort: number
  smtpHost: string
  smtpPort: number
  secure: boolean
  createdAt: string
}

export type AddAccountInput = {
  email: string
  displayName: string
  password: string
  imapHost: string
  imapPort: number
  smtpHost: string
  smtpPort: number
  secure: boolean
}

export type MailFolder = {
  id: string
  accountId: string
  name: string
  path: string
  unreadCount: number
  totalCount: number
  icon?: 'inbox' | 'sent' | 'drafts' | 'archive' | 'trash' | 'folder'
}

export type MailMessage = {
  id: string
  accountId: string
  folderId: string
  uid: number
  from: string
  to: string[]
  subject: string
  preview: string
  body?: string
  date: string
  read: boolean
  starred: boolean
  hasAttachments: boolean
}

export type ComposeInput = {
  accountId: string
  to: string
  subject: string
  body: string
}

export type SyncState = {
  isSyncing: boolean
  lastSyncedAt?: string
  error?: string
}

export type AppBootstrap = {
  accounts: MailAccount[]
  folders: MailFolder[]
  messages: MailMessage[]
  sync: SyncState
}

export type IpcResult<T> = {
  ok: true
  data: T
} | {
  ok: false
  error: string
}
