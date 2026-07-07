export type Migration = {
  id: number
  name: string
  sql: string
}

export const migrations: Migration[] = [
  {
    id: 1,
    name: 'initial_mail_schema',
    sql: `
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS accounts (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        display_name TEXT NOT NULL,
        imap_host TEXT NOT NULL,
        imap_port INTEGER NOT NULL,
        smtp_host TEXT NOT NULL,
        smtp_port INTEGER NOT NULL,
        secure INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS folders (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        path TEXT NOT NULL,
        unread_count INTEGER NOT NULL DEFAULT 0,
        total_count INTEGER NOT NULL DEFAULT 0,
        icon TEXT NOT NULL DEFAULT 'folder',
        UNIQUE(account_id, path)
      );

      CREATE TABLE IF NOT EXISTS messages (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        folder_id TEXT NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
        uid INTEGER NOT NULL,
        sender TEXT NOT NULL,
        recipients TEXT NOT NULL,
        subject TEXT NOT NULL,
        preview TEXT NOT NULL,
        body TEXT,
        date TEXT NOT NULL,
        read INTEGER NOT NULL DEFAULT 0,
        starred INTEGER NOT NULL DEFAULT 0,
        has_attachments INTEGER NOT NULL DEFAULT 0,
        UNIQUE(account_id, folder_id, uid)
      );

      CREATE TABLE IF NOT EXISTS sync_state (
        account_id TEXT PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
        last_synced_at TEXT,
        error TEXT
      );
    `
  },
  {
    id: 2,
    name: 'mail_indexes',
    sql: `
      CREATE INDEX IF NOT EXISTS idx_folders_account_id ON folders(account_id);
      CREATE INDEX IF NOT EXISTS idx_messages_folder_date ON messages(folder_id, date DESC);
      CREATE INDEX IF NOT EXISTS idx_messages_account_uid ON messages(account_id, uid);
      CREATE INDEX IF NOT EXISTS idx_messages_search ON messages(subject, sender, preview);
    `
  }
]
