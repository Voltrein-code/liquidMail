import { ShieldCheck, X } from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useMailStore } from '@/store/mailStore'

export function SettingsModal() {
  const accounts = useMailStore((state) => state.accounts)
  const close = useMailStore((state) => state.closeSettings)
  const openAddAccount = useMailStore((state) => state.openAddAccount)

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/25 p-6 backdrop-blur-sm">
      <GlassPanel className="animate-fade-in w-[680px] p-5">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold">Settings</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">Accounts, privacy posture, and production integration notes.</p>
          </div>
          <GlassButton onClick={close} className="h-9 w-9 px-0">
            <X className="h-4 w-4" />
          </GlassButton>
        </div>

        <div className="grid gap-4">
          <div className="rounded-3xl bg-white/35 p-4 dark:bg-white/10">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Accounts</h3>
              <GlassButton onClick={openAddAccount}>Add account</GlassButton>
            </div>
            <div className="space-y-2">
              {accounts.map((account) => (
                <div key={account.id} className="flex items-center justify-between rounded-2xl bg-white/35 px-4 py-3 text-sm dark:bg-white/10">
                  <div>
                    <p className="font-medium">{account.displayName}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{account.email}</p>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{account.imapHost}:{account.imapPort}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white/35 p-4 dark:bg-white/10">
            <div className="flex gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-emerald-500" />
              <div>
                <h3 className="font-semibold">Security baseline</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Renderer isolation is enabled, Node integration is disabled, and all mailbox operations are routed through preload IPC contracts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}
