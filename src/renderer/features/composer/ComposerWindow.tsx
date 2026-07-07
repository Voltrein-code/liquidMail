import { Send, X } from 'lucide-react'
import { useState } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useMailStore } from '@/store/mailStore'

export function ComposerWindow() {
  const accountId = useMailStore((state) => state.selectedAccountId)
  const close = useMailStore((state) => state.closeComposer)
  const sendMessage = useMailStore((state) => state.sendMessage)
  const [to, setTo] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!accountId) return
    setIsSending(true)
    await sendMessage({ accountId, to, subject, body })
    setIsSending(false)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-end bg-slate-950/20 p-6 backdrop-blur-sm">
      <GlassPanel className="animate-fade-in w-[620px] p-5">
        <form onSubmit={onSubmit}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">New message</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">Plain HTML/text email via main-process SMTP.</p>
            </div>
            <GlassButton type="button" onClick={close} className="h-9 w-9 px-0">
              <X className="h-4 w-4" />
            </GlassButton>
          </div>

          <div className="space-y-3">
            <input value={to} onChange={(event) => setTo(event.target.value)} required placeholder="To" className="w-full rounded-2xl border-white/40 bg-white/35 px-4 py-3 text-sm focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/10" />
            <input value={subject} onChange={(event) => setSubject(event.target.value)} required placeholder="Subject" className="w-full rounded-2xl border-white/40 bg-white/35 px-4 py-3 text-sm focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/10" />
            <textarea value={body} onChange={(event) => setBody(event.target.value)} required placeholder="Write something clear and calm..." rows={10} className="w-full resize-none rounded-2xl border-white/40 bg-white/35 px-4 py-3 text-sm leading-6 focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/10" />
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <GlassButton type="button" onClick={close}>Cancel</GlassButton>
            <GlassButton type="submit" variant="primary" disabled={isSending}>
              <Send className="h-4 w-4" />
              {isSending ? 'Sending' : 'Send'}
            </GlassButton>
          </div>
        </form>
      </GlassPanel>
    </div>
  )
}
