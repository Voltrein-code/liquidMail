import { X } from 'lucide-react'
import { useMailStore } from '@/store/mailStore'
import { cn } from '@/lib/utils'

export function ToastViewport() {
  const toasts = useMailStore((state) => state.toasts)
  const dismiss = useMailStore((state) => state.dismissToast)

  return (
    <div className="pointer-events-none fixed right-6 top-6 z-50 flex w-80 flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'glass pointer-events-auto animate-fade-in rounded-2xl p-4 text-sm text-slate-900 dark:text-white',
            toast.tone === 'error' && 'border-rose-400/40',
            toast.tone === 'success' && 'border-emerald-400/40'
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold">{toast.title}</p>
              {toast.description && <p className="mt-1 text-slate-600 dark:text-slate-300">{toast.description}</p>}
            </div>
            <button onClick={() => dismiss(toast.id)} className="rounded-full p-1 opacity-60 transition hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
