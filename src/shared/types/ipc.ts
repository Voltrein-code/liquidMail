import type { AddAccountInput, AppBootstrap, ComposeInput, MailMessage } from './mail'

export const IPC_CHANNELS = {
  appBootstrap: 'app:bootstrap',
  accountAdd: 'account:add',
  mailSync: 'mail:sync',
  messageLoad: 'message:load',
  messageSend: 'message:send'
} as const

export type LiquidMailApi = {
  bootstrap: () => Promise<AppBootstrap>
  addAccount: (input: AddAccountInput) => Promise<AppBootstrap>
  syncMailbox: (accountId: string) => Promise<AppBootstrap>
  loadMessage: (messageId: string) => Promise<MailMessage>
  sendMessage: (input: ComposeInput) => Promise<{ queued: boolean }>
}
