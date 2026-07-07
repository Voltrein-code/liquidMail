import { ipcMain } from 'electron'
import { IPC_CHANNELS } from '../../shared/types/ipc'
import type { AddAccountInput, ComposeInput } from '../../shared/types/mail'
import { addAccountSchema } from '../../shared/schemas/account'
import { accountRepository } from '../db/repositories/accountRepository'
import { messageRepository } from '../db/repositories/messageRepository'
import { storeCredential } from '../security/credentials'
import { mailSyncService } from '../mail/mailSyncService'
import { smtpClient } from '../mail/smtpClient'

export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.appBootstrap, async () => mailSyncService.bootstrap())

  ipcMain.handle(IPC_CHANNELS.accountAdd, async (_event, rawInput: AddAccountInput) => {
    const input = addAccountSchema.parse(rawInput)
    const account = await accountRepository.add({
      email: input.email,
      displayName: input.displayName,
      imapHost: input.imapHost,
      imapPort: input.imapPort,
      smtpHost: input.smtpHost,
      smtpPort: input.smtpPort,
      secure: input.secure
    })
    await storeCredential(account.id, input.password)
    return mailSyncService.bootstrap()
  })

  ipcMain.handle(IPC_CHANNELS.mailSync, async (_event, accountId: string) => {
    await mailSyncService.syncInbox(accountId)
    return mailSyncService.bootstrap()
  })

  ipcMain.handle(IPC_CHANNELS.messageLoad, async (_event, messageId: string) => {
    return messageRepository.loadBody(messageId)
  })

  ipcMain.handle(IPC_CHANNELS.messageSend, async (_event, input: ComposeInput) => {
    await smtpClient.send(input)
    return { queued: true }
  })
}
