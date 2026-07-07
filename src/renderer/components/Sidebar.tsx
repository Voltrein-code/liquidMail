import { Settings, UserPlus } from 'lucide-react'
import { AccountSwitcher } from '@/features/accounts/AccountSwitcher'
import { FolderList } from '@/features/folders/FolderList'
import { useMailStore } from '@/store/mailStore'
import { GlassButton } from './ui/GlassButton'
import { GlassPanel } from './ui/GlassPanel'

export function Sidebar() {
  const openAddAccount = useMailStore((state) => state.openAddAccount)
  const openSettings = useMailStore((state) => state.openSettings)

  return (
    <GlassPanel className="flex min-h-0 flex-col p-4">
      <AccountSwitcher />
      <div className="mt-4 flex gap-2">
        <GlassButton onClick={openAddAccount} className="flex-1">
          <UserPlus className="h-4 w-4" />
          Account
        </GlassButton>
        <GlassButton onClick={openSettings} className="h-10 w-10 px-0">
          <Settings className="h-4 w-4" />
        </GlassButton>
      </div>
      <FolderList />
    </GlassPanel>
  )
}
