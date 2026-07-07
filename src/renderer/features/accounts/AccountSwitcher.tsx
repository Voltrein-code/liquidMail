import { Mail } from 'lucide-react'
import { useMailStore } from '@/store/mailStore'

export function AccountSwitcher() {
  const account = useMailStore((state) => state.accounts.find((item) => item.id === state.selectedAccountId))

  return (
    <div className="rounded-3xl bg-white/35 p-4 dark:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/20 text-sky-700 dark:text-sky-200">
          <Mail className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{account?.displayName ?? 'Welcome'}</p>
          <p className="truncate text-xs text-slate-600 dark:text-slate-300">{account?.email ?? 'Add your first mailbox'}</p>
        </div>
      </div>
    </div>
  )
}
