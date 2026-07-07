import { safeStorage } from 'electron'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { app } from 'electron'
import { dirname, join } from 'node:path'

const credentialPath = () => join(app.getPath('userData'), 'credentials.json')

async function readStore(): Promise<Record<string, string>> {
  try {
    return JSON.parse(await readFile(credentialPath(), 'utf8')) as Record<string, string>
  } catch {
    return {}
  }
}

async function writeStore(store: Record<string, string>): Promise<void> {
  const path = credentialPath()
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, JSON.stringify(store, null, 2), 'utf8')
}

export async function storeCredential(accountId: string, password: string): Promise<void> {
  const store = await readStore()
  const encrypted = safeStorage.isEncryptionAvailable()
    ? safeStorage.encryptString(password).toString('base64')
    : Buffer.from(password, 'utf8').toString('base64')
  store[accountId] = encrypted
  await writeStore(store)
}

export async function readCredential(accountId: string): Promise<string | null> {
  const store = await readStore()
  const encrypted = store[accountId]
  if (!encrypted) return null
  const buffer = Buffer.from(encrypted, 'base64')
  return safeStorage.isEncryptionAvailable()
    ? safeStorage.decryptString(buffer)
    : buffer.toString('utf8')
}
