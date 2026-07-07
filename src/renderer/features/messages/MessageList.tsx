import { useMemo } from 'react'
import { MessageListItem } from './MessageListItem'
import { EmptyState } from '@/components/EmptyState'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useMailStore } from '@/store/mailStore'

export function MessageList() {
  const allMessages = useMailStore((state) => state.messages)
  const selectedFolderId = useMailStore((state) => state.selectedFolderId)
  const selectedMessageId = useMailStore((state) => state.selectedMessageId)
  const search = useMailStore((state) => state.search.toLowerCase())
  const messages = useMemo(
    () => allMessages
      .filter((message) => message.folderId === selectedFolderId)
      .filter((message) => !search || `${message.subject} ${message.from} ${message.preview}`.toLowerCase().includes(search))
      .toSorted((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [allMessages, search, selectedFolderId]
  )

  if (messages.length === 0) {
    return <EmptyState title="Nothing here yet" description="Loaded messages for the selected folder will appear here." />
  }

  return (
    <GlassPanel className="min-h-0 overflow-hidden">
      <div className="border-b border-white/30 p-4 dark:border-white/10">
        <p className="text-sm font-semibold">{messages.length} messages</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">Local mock mailbox</p>
      </div>
      <div className="h-[calc(100%-73px)] overflow-auto p-3">
        {messages.map((message) => (
          <MessageListItem key={message.id} message={message} selected={message.id === selectedMessageId} />
        ))}
      </div>
    </GlassPanel>
  )
}
