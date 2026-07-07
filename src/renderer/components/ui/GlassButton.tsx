import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger'
}

export function GlassButton({ className, variant = 'ghost', ...props }: GlassButtonProps) {
  return (
    <button
      className={cn(
        'no-drag inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' && 'bg-slate-950 text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950',
        variant === 'ghost' && 'bg-white/35 text-slate-800 hover:bg-white/55 dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
        variant === 'danger' && 'bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 dark:text-rose-200',
        className
      )}
      {...props}
    />
  )
}
