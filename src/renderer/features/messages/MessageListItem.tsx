import { Paperclip, Star } from 'lucide-react'
import { cn, formatShortDate } from '@/lib/utils'
import { useMailStore } from '@/store/mailStore'
import type { MailMessage } from '@shared/types/mail'

export function MessageListItem({ message, selected }: { message: MailMessage; selected: boolean }) {
  const selectMessage = useMailStore((state) => state.selectMessage)

  return (
    <button
      onClick={() => void selectMessage(message.id)}
      className={cn(
        'mb-2 w-full rounded-2xl p-4 text-left transition-all duration-200',
        selected ? 'bg-white/70 shadow-lg shadow-sky-500/10 dark:bg-white/16' : 'hover:bg-white/40 dark:hover:bg-white/10'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn('mt-1 h-2.5 w-2.5 rounded-full', message.read ? 'bg-transparent' : 'bg-sky-500')} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className={cn('truncate text-sm', message.read ? 'font-medium' : 'font-bold')}>{message.from}</p>
            <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">{formatShortDate(message.date)}</span>
          </div>
          <p className="mt-1 truncate text-sm font-semibold">{message.subject}</p>
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{message.preview}</p>
          <div className="mt-3 flex gap-2 text-slate-500 dark:text-slate-400">
            {message.starred && <Star className="h-3.5 w-3.5 fill-current text-violet-500" />}
            {message.hasAttachments && <Paperclip className="h-3.5 w-3.5" />}
          </div>
        </div>
      </div>
    </button>
  )
}
