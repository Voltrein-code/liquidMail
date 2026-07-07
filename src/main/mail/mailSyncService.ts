import type { AppBootstrap } from '../../shared/types/mail'
import { accountRepository } from '../db/repositories/accountRepository'
import { folderRepository } from '../db/repositories/folderRepository'
import { messageRepository } from '../db/repositories/messageRepository'
import { syncStateRepository } from '../db/repositories/syncStateRepository'
import { imapClient } from './imapClient'

export const mailSyncService = {
  async bootstrap(): Promise<AppBootstrap> {
    return {
      accounts: await accountRepository.all(),
      folders: await folderRepository.all(),
      messages: await messageRepository.all(),
      sync: await syncStateRepository.latest()
    }
  },

  async syncInbox(accountId: string): Promise<void> {
    const account = (await accountRepository.all()).find((item) => item.id === accountId)
    if (!account) throw new Error('Account not found')

    try {
      const folders = await imapClient.fetchFolders(account)
      if (folders.length > 0) await folderRepository.addMany(folders)
      await syncStateRepository.markSuccess(accountId)
    } catch (error) {
      await syncStateRepository.markError(accountId, error instanceof Error ? error.message : 'Sync failed')
      throw error
    }
  }
}
