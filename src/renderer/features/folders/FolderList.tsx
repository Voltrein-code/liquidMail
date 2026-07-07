import { Archive, FileText, Folder, Inbox, Send, Trash2 } from 'lucide-react'
import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import { useMailStore } from '@/store/mailStore'
import type { MailFolder } from '@shared/types/mail'

const icons = {
  inbox: Inbox,
  sent: Send,
  drafts: FileText,
  archive: Archive,
  trash: Trash2,
  folder: Folder
}

export function FolderList() {
  const allFolders = useMailStore((state) => state.folders)
  const selectedAccountId = useMailStore((state) => state.selectedAccountId)
  const selectedFolderId = useMailStore((state) => state.selectedFolderId)
  const selectFolder = useMailStore((state) => state.selectFolder)
  const folders = useMemo(
    () => allFolders.filter((folder) => folder.accountId === selectedAccountId),
    [allFolders, selectedAccountId]
  )

  return (
    <div className="mt-6 min-h-0 flex-1 overflow-auto">
      <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Folders</p>
      <div className="space-y-2">
        {folders.map((folder) => (
          <FolderRow
            key={folder.id}
            folder={folder}
            selected={folder.id === selectedFolderId}
            onClick={() => selectFolder(folder.id)}
          />
        ))}
      </div>
    </div>
  )
}

function FolderRow({ folder, selected, onClick }: { folder: MailFolder; selected: boolean; onClick: () => void }) {
  const Icon = icons[folder.icon ?? 'folder']

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm transition-all',
        selected ? 'bg-white/65 shadow-sm dark:bg-white/15' : 'hover:bg-white/35 dark:hover:bg-white/10'
      )}
    >
      <Icon className="h-4 w-4 text-slate-500 dark:text-slate-300" />
      <span className="flex-1 font-medium">{folder.name}</span>
      {folder.unreadCount > 0 && (
        <span className="rounded-full bg-sky-500 px-2 py-0.5 text-xs font-semibold text-white">{folder.unreadCount}</span>
      )}
    </button>
  )
}
