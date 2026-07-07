import { Reply, Star } from 'lucide-react'
import { EmptyState } from '@/components/EmptyState'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { sanitizeHtml } from '@/lib/sanitizeHtml'
import { useMailStore } from '@/store/mailStore'

export function MessageViewer() {
  const message = useMailStore((state) => state.messages.find((item) => item.id === state.selectedMessageId))
  const openComposer = useMailStore((state) => state.openComposer)

  if (!message) {
    return <EmptyState title="Select a message" description="Choose an email from the list to preview it in this spacious glass reading pane." />
  }

  return (
    <GlassPanel className="min-h-0 overflow-hidden">
      <div className="flex items-start justify-between gap-4 border-b border-white/30 p-6 dark:border-white/10">
        <div className="min-w-0">
          <p className="text-sm text-slate-600 dark:text-slate-300">{message.from}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{message.subject}</h2>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{new Date(message.date).toLocaleString()}</p>
        </div>
        <div className="flex gap-2">
          <GlassButton className="h-10 w-10 px-0">
            <Star className="h-4 w-4" />
          </GlassButton>
          <GlassButton onClick={openComposer} variant="primary">
            <Reply className="h-4 w-4" />
            Reply
          </GlassButton>
        </div>
      </div>
      <article
        className="prose prose-slate max-w-none overflow-auto p-8 text-slate-800 dark:prose-invert dark:text-slate-100"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(message.body ?? '<p>Loading message body...</p>') }}
      />
    </GlassPanel>
  )
}
