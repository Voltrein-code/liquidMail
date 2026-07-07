import type { PropsWithChildren } from 'react'
import { cn } from '@/lib/utils'

type GlassPanelProps = PropsWithChildren<{
  className?: string
}>

export function GlassPanel({ className, children }: GlassPanelProps) {
  return <section className={cn('glass rounded-3xl', className)}>{children}</section>
}
