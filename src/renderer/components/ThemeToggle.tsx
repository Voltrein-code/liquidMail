import { Moon, Sun } from 'lucide-react'
import { useMailStore } from '@/store/mailStore'
import { GlassButton } from './ui/GlassButton'

export function ThemeToggle() {
  const theme = useMailStore((state) => state.theme)
  const setTheme = useMailStore((state) => state.setTheme)

  return (
    <GlassButton
      title="Toggle theme"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="h-10 w-10 px-0"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </GlassButton>
  )
}
