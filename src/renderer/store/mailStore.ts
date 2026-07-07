import { create } from 'zustand'
import type { AddAccountInput, ComposeInput, MailAccount, MailFolder, MailMessage, SyncState, ThemeMode } from '@shared/types/mail'

type Toast = {
  id: string
  title: string
  description?: string
  tone?: 'default' | 'error' | 'success'
}

type MailStore = {
  accounts: MailAccount[]
  folders: MailFolder[]
  messages: MailMessage[]
  sync: SyncState
  selectedAccountId?: string
  selectedFolderId?: string
  selectedMessageId?: string
  search: string
  theme: ThemeMode
  isComposerOpen: boolean
  isAddAccountOpen: boolean
  isSettingsOpen: boolean
  isLoading: boolean
  toasts: Toast[]
  bootstrap: () => Promise<void>
  selectFolder: (folderId: string) => void
  selectMessage: (messageId: string) => Promise<void>
  setSearch: (search: string) => void
  setTheme: (theme: ThemeMode) => void
  openComposer: () => void
  closeComposer: () => void
  openAddAccount: () => void
  closeAddAccount: () => void
  openSettings: () => void
  closeSettings: () => void
  addAccount: (input: AddAccountInput) => Promise<void>
  syncMailbox: () => Promise<void>
  sendMessage: (input: ComposeInput) => Promise<void>
  toast: (toast: Omit<Toast, 'id'>) => void
  dismissToast: (id: string) => void
}

export const useMailStore = create<MailStore>((set, get) => ({
  accounts: [],
  folders: [],
  messages: [],
  sync: { isSyncing: false },
  search: '',
  theme: (localStorage.getItem('liquidmail-theme') as ThemeMode | null) ?? 'dark',
  isComposerOpen: false,
  isAddAccountOpen: false,
  isSettingsOpen: false,
  isLoading: false,
  toasts: [],

  bootstrap: async () => {
    set({ isLoading: true })
    try {
      const data = await window.liquidMail.bootstrap()
      set({
        ...data,
        selectedAccountId: data.accounts[0]?.id,
        selectedFolderId: data.folders[0]?.id,
        selectedMessageId: data.messages[0]?.id,
        isLoading: false
      })
    } catch (error) {
      set({ isLoading: false })
      get().toast({ title: 'Could not load mailbox', description: messageFromError(error), tone: 'error' })
    }
  },

  selectFolder: (folderId) => {
    const firstMessage = get().messages.find((message) => message.folderId === folderId)
    set({ selectedFolderId: folderId, selectedMessageId: firstMessage?.id })
  },

  selectMessage: async (messageId) => {
    set({ selectedMessageId: messageId })
    try {
      const loaded = await window.liquidMail.loadMessage(messageId)
      set({
        messages: get().messages.map((message) => message.id === loaded.id ? loaded : message)
      })
    } catch (error) {
      get().toast({ title: 'Could not open message', description: messageFromError(error), tone: 'error' })
    }
  },

  setSearch: (search) => set({ search }),
  setTheme: (theme) => {
    localStorage.setItem('liquidmail-theme', theme)
    set({ theme })
  },
  openComposer: () => set({ isComposerOpen: true }),
  closeComposer: () => set({ isComposerOpen: false }),
  openAddAccount: () => set({ isAddAccountOpen: true }),
  closeAddAccount: () => set({ isAddAccountOpen: false }),
  openSettings: () => set({ isSettingsOpen: true }),
  closeSettings: () => set({ isSettingsOpen: false }),

  addAccount: async (input) => {
    set({ isLoading: true })
    try {
      const data = await window.liquidMail.addAccount(input)
      set({ ...data, selectedAccountId: data.accounts.at(-1)?.id, isAddAccountOpen: false, isLoading: false })
      get().toast({ title: 'Account added', description: 'Mock data saved locally.', tone: 'success' })
    } catch (error) {
      set({ isLoading: false })
      get().toast({ title: 'Account setup failed', description: messageFromError(error), tone: 'error' })
    }
  },

  syncMailbox: async () => {
    const accountId = get().selectedAccountId
    if (!accountId) return
    set({ sync: { ...get().sync, isSyncing: true } })
    try {
      const data = await window.liquidMail.syncMailbox(accountId)
      set({ ...data })
      get().toast({ title: 'Mailbox synced', tone: 'success' })
    } catch (error) {
      set({ sync: { isSyncing: false, error: messageFromError(error) } })
      get().toast({ title: 'Sync failed', description: messageFromError(error), tone: 'error' })
    }
  },

  sendMessage: async (input) => {
    try {
      await window.liquidMail.sendMessage(input)
      set({ isComposerOpen: false })
      get().toast({ title: 'Message sent', description: 'SMTP is mocked for demo accounts.', tone: 'success' })
    } catch (error) {
      get().toast({ title: 'Send failed', description: messageFromError(error), tone: 'error' })
    }
  },

  toast: (toast) => {
    const id = crypto.randomUUID()
    set({ toasts: [...get().toasts, { id, ...toast }] })
    window.setTimeout(() => get().dismissToast(id), 3600)
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((toast) => toast.id !== id) })
}))

function messageFromError(error: unknown): string {
  return error instanceof Error ? error.message : 'Unexpected error'
}
