import { X } from 'lucide-react'
import { useState } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useMailStore } from '@/store/mailStore'

export function AddAccountForm() {
  const addAccount = useMailStore((state) => state.addAccount)
  const close = useMailStore((state) => state.closeAddAccount)
  const [isSaving, setIsSaving] = useState(false)
  const [secure, setSecure] = useState(true)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setIsSaving(true)
    await addAccount({
      email: String(data.get('email')),
      displayName: String(data.get('displayName')),
      password: String(data.get('password')),
      imapHost: String(data.get('imapHost')),
      imapPort: Number(data.get('imapPort')),
      smtpHost: String(data.get('smtpHost')),
      smtpPort: Number(data.get('smtpPort')),
      secure
    })
    setIsSaving(false)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/25 p-6 backdrop-blur-sm">
      <GlassPanel className="animate-fade-in w-[560px] p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Add mail account</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">Manual IMAP/SMTP setup. Password is stored through Electron safeStorage.</p>
          </div>
          <GlassButton onClick={close} className="h-9 w-9 px-0">
            <X className="h-4 w-4" />
          </GlassButton>
        </div>

        <form onSubmit={onSubmit} className="grid grid-cols-2 gap-3">
          <Field className="col-span-2" name="displayName" label="Display name" defaultValue="Personal Mail" />
          <Field className="col-span-2" name="email" label="Email" type="email" defaultValue="you@example.com" />
          <Field className="col-span-2" name="password" label="App password" type="password" defaultValue="demo-password" />
          <Field name="imapHost" label="IMAP host" defaultValue="imap.example.com" />
          <Field name="imapPort" label="IMAP port" type="number" defaultValue="993" />
          <Field name="smtpHost" label="SMTP host" defaultValue="smtp.example.com" />
          <Field name="smtpPort" label="SMTP port" type="number" defaultValue="465" />
          <label className="col-span-2 flex items-center gap-3 rounded-2xl bg-white/30 px-4 py-3 text-sm dark:bg-white/10">
            <input type="checkbox" checked={secure} onChange={(event) => setSecure(event.target.checked)} className="rounded border-white/40 text-sky-500 focus:ring-sky-400" />
            Use SSL/TLS
          </label>
          <div className="col-span-2 mt-2 flex justify-end gap-2">
            <GlassButton type="button" onClick={close}>Cancel</GlassButton>
            <GlassButton type="submit" variant="primary" disabled={isSaving}>{isSaving ? 'Saving' : 'Save account'}</GlassButton>
          </div>
        </form>
      </GlassPanel>
    </div>
  )
}

function Field({ label, className, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={className}>
      <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
      <input required className="w-full rounded-2xl border-white/40 bg-white/35 px-4 py-3 text-sm focus:border-sky-400 focus:ring-sky-400 dark:border-white/10 dark:bg-white/10" {...props} />
    </label>
  )
}
