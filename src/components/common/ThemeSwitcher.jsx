import { Moon, Sun, Contrast, Snowflake, Monitor } from 'lucide-react'
import { useTheme, THEMES } from '@/context/ThemeContext'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const ICONS = {
  dark: Moon,
  light: Sun,
  'high-contrast': Contrast,
  holiday: Snowflake,
  system: Monitor,
}

const THEME_DESCRIPTIONS = {
  dark: 'Default dark mode',
  light: 'Clean light mode',
  'high-contrast': 'Maximum accessibility',
  holiday: 'Festive Christmas theme',
  system: 'Follows OS preference',
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const ActiveIcon = ICONS[theme] || Moon

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" title="Switch theme">
          <ActiveIcon className="h-4 w-4" />
          {theme === 'holiday' && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-brand-primary animate-pulse" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {Object.entries(THEMES).map(([key, { label }]) => {
          const Icon = ICONS[key]
          const isActive = theme === key
          return (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key)}
              className={cn(
                'gap-3 cursor-pointer',
                isActive && 'bg-primary/10 text-primary'
              )}
            >
              <div className={cn(
                'flex h-7 w-7 items-center justify-center rounded-md border',
                isActive ? 'border-primary/40 bg-primary/10' : 'border-border bg-muted'
              )}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{label}</span>
                <span className="text-xs text-muted-foreground">{THEME_DESCRIPTIONS[key]}</span>
              </div>
              {isActive && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
              )}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
