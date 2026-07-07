import { RefreshCw } from 'lucide-react'
import { useMailStore } from '@/store/mailStore'
import { GlassButton } from './ui/GlassButton'

export function SyncStatus() {
  const sync = useMailStore((state) => state.sync)
  const syncMailbox = useMailStore((state) => state.syncMailbox)

  return (
    <GlassButton onClick={syncMailbox} className="text-xs">
      <RefreshCw className={sync.isSyncing ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} />
      {sync.isSyncing ? 'Syncing' : sync.lastSyncedAt ? 'Synced' : 'Sync'}
    </GlassButton>
  )
}
