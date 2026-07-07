import { contextBridge, ipcRenderer } from 'electron'
import { IPC_CHANNELS, type LiquidMailApi } from '../shared/types/ipc'
import type { AddAccountInput, ComposeInput } from '../shared/types/mail'

const api: LiquidMailApi = {
  bootstrap: () => ipcRenderer.invoke(IPC_CHANNELS.appBootstrap),
  addAccount: (input: AddAccountInput) => ipcRenderer.invoke(IPC_CHANNELS.accountAdd, input),
  syncMailbox: (accountId: string) => ipcRenderer.invoke(IPC_CHANNELS.mailSync, accountId),
  loadMessage: (messageId: string) => ipcRenderer.invoke(IPC_CHANNELS.messageLoad, messageId),
  sendMessage: (input: ComposeInput) => ipcRenderer.invoke(IPC_CHANNELS.messageSend, input)
}

contextBridge.exposeInMainWorld('liquidMail', api)

declare global {
  interface Window {
    liquidMail: LiquidMailApi
  }
}
