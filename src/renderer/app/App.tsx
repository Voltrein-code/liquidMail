import { useEffect } from 'react'
import { AppShell } from '@/components/AppShell'
import { ToastViewport } from '@/components/ToastViewport'
import { useMailStore } from '@/store/mailStore'

export function App() {
  const bootstrap = useMailStore((state) => state.bootstrap)
  const theme = useMailStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    void bootstrap()
  }, [bootstrap])

  return (
    <>
      <AppShell />
      <ToastViewport />
    </>
  )
}
