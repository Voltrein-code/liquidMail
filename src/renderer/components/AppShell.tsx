import { Plus, Search, Settings } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { ThemeToggle } from './ThemeToggle'
import { SyncStatus } from './SyncStatus'
import { GlassButton } from './ui/GlassButton'
import { MessageList } from '@/features/messages/MessageList'
import { MessageViewer } from '@/features/messages/MessageViewer'
import { ComposerWindow } from '@/features/composer/ComposerWindow'
import { AddAccountForm } from '@/features/accounts/AddAccountForm'
import { SettingsModal } from '@/features/settings/SettingsModal'
import { useMailStore } from '@/store/mailStore'

export function AppShell() {
  const search = useMailStore((state) => state.search)
  const setSearch = useMailStore((state) => state.setSearch)
  const openComposer = useMailStore((state) => state.openComposer)
  const openSettings = useMailStore((state) => state.openSettings)
  const isComposerOpen = useMailStore((state) => state.isComposerOpen)
  const isAddAccountOpen = useMailStore((state) => state.isAddAccountOpen)
  const isSettingsOpen = useMailStore((state) => state.isSettingsOpen)

  return (
    <main className="liquid-bg h-screen w-screen p-4 text-slate-900 dark:text-white">
      <div className="drag-region flex h-14 items-center justify-between px-3 pl-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-300">LiquidMail</p>
          <h1 className="text-xl font-semibold">Focus inbox</h1>
        </div>
        <div className="no-drag flex items-center gap-3">
          <div className="glass flex h-10 items-center gap-2 rounded-2xl px-3">
            <Search className="h-4 w-4 text-slate-500 dark:text-slate-300" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search loaded mail"
              className="w-64 border-0 bg-transparent p-0 text-sm outline-none placeholder:text-slate-500 focus:ring-0 dark:placeholder:text-slate-400"
            />
          </div>
          <SyncStatus />
          <ThemeToggle />
          <GlassButton onClick={openSettings} className="h-10 w-10 px-0" title="Settings">
            <Settings className="h-4 w-4" />
          </GlassButton>
          <GlassButton onClick={openComposer} variant="primary">
            <Plus className="h-4 w-4" />
            Compose
          </GlassButton>
        </div>
      </div>

      <div className="grid h-[calc(100vh-5rem)] grid-cols-[280px_minmax(320px,420px)_1fr] gap-4">
        <Sidebar />
        <MessageList />
        <MessageViewer />
      </div>

      {isComposerOpen && <ComposerWindow />}
      {isAddAccountOpen && <AddAccountForm />}
      {isSettingsOpen && <SettingsModal />}
    </main>
  )
}
