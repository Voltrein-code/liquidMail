import { Inbox } from 'lucide-react'
import { GlassPanel } from './ui/GlassPanel'

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <GlassPanel className="flex h-full flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 rounded-3xl bg-white/40 p-4 text-slate-600 dark:bg-white/10 dark:text-white">
        <Inbox className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
    </GlassPanel>
  )
}
