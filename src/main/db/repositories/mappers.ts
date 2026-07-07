import type { MailAccount, MailFolder, MailMessage } from '../../../shared/types/mail'

type AccountRow = {
  id: string
  email: string
  displayName: string
  imapHost: string
  imapPort: number
  smtpHost: string
  smtpPort: number
  secure: number
  createdAt: string
}

type FolderRow = {
  id: string
  accountId: string
  name: string
  path: string
  unreadCount: number
  totalCount: number
  icon: MailFolder['icon']
}

type MessageRow = {
  id: string
  accountId: string
  folderId: string
  uid: number
  from: string
  to: string
  subject: string
  preview: string
  body?: string | null
  date: string
  read: number
  starred: number
  hasAttachments: number
}

export function mapAccount(row: unknown): MailAccount {
  const value = row as AccountRow
  return {
    id: value.id,
    email: value.email,
    displayName: value.displayName,
    imapHost: value.imapHost,
    imapPort: value.imapPort,
    smtpHost: value.smtpHost,
    smtpPort: value.smtpPort,
    secure: Boolean(value.secure),
    createdAt: value.createdAt
  }
}

export function mapFolder(row: unknown): MailFolder {
  const value = row as FolderRow
  return {
    id: value.id,
    accountId: value.accountId,
    name: value.name,
    path: value.path,
    unreadCount: value.unreadCount,
    totalCount: value.totalCount,
    icon: value.icon
  }
}

export function mapMessage(row: unknown): MailMessage {
  const value = row as MessageRow
  return {
    id: value.id,
    accountId: value.accountId,
    folderId: value.folderId,
    uid: value.uid,
    from: value.from,
    to: JSON.parse(value.to) as string[],
    subject: value.subject,
    preview: value.preview,
    body: value.body ?? undefined,
    date: value.date,
    read: Boolean(value.read),
    starred: Boolean(value.starred),
    hasAttachments: Boolean(value.hasAttachments)
  }
}

export const accountSelectSql = `
  SELECT
    id,
    email,
    display_name AS displayName,
    imap_host AS imapHost,
    imap_port AS imapPort,
    smtp_host AS smtpHost,
    smtp_port AS smtpPort,
    secure,
    created_at AS createdAt
  FROM accounts
`

export const folderSelectSql = `
  SELECT
    id,
    account_id AS accountId,
    name,
    path,
    unread_count AS unreadCount,
    total_count AS totalCount,
    icon
  FROM folders
`

export const messageSelectSql = `
  SELECT
    id,
    account_id AS accountId,
    folder_id AS folderId,
    uid,
    sender AS "from",
    recipients AS "to",
    subject,
    preview,
    body,
    date,
    read,
    starred,
    has_attachments AS hasAttachments
  FROM messages
`
