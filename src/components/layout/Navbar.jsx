import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, Bell, Menu, Bot, ChevronDown, Settings,
  User, LogOut, BarChart3, Sliders, Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher'
import { SearchModal } from '@/components/common/SearchModal'
import { useSidebar } from '@/context/SidebarContext'
import { mockUser } from '@/data/navigation'
import { cn } from '@/lib/utils'

const NOTIFICATIONS = [
  { id: 1, text: 'MeetingMind 6.2.1 released', time: '2h ago', unread: true },
  { id: 2, text: 'Your agent review was approved', time: '1d ago', unread: true },
  { id: 3, text: 'ComplianceChecker updated', time: '2d ago', unread: false },
]

export function Navbar() {
  const { toggle, openMobile } = useSidebar()
  const [searchOpen, setSearchOpen] = useState(false)
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length

  return (
    <>
      <header className="glass-navbar sticky top-0 z-40 h-14 flex items-center px-4 gap-3">
        {/* Mobile menu trigger */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden shrink-0"
          onClick={openMobile}
        >
          <Menu className="h-4 w-4" />
        </Button>

        {/* Desktop sidebar toggle */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden lg:flex shrink-0"
          onClick={toggle}
          title="Toggle sidebar"
        >
          <Menu className="h-4 w-4" />
        </Button>

        {/* Brand */}
        <Link
          to="/home"
          className="flex items-center gap-2 shrink-0 mr-4 group"
        >
          <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary shadow-glow-sm group-hover:shadow-glow transition-shadow">
            <Bot className="h-4 w-4 text-white" />
            <Sparkles className="absolute -top-1 -right-1 h-2.5 w-2.5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-bold gradient-text-brand">AI Agent Hub</span>
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-medium">
              Internal Platform
            </span>
          </div>
        </Link>

        {/* Search trigger */}
        <button
          onClick={() => setSearchOpen(true)}
          className={cn(
            'flex items-center gap-2 h-8 flex-1 max-w-xs px-3 rounded-lg border border-border',
            'bg-muted/50 text-muted-foreground text-sm',
            'hover:bg-muted hover:border-primary/30 hover:text-foreground transition-all duration-150',
            'group'
          )}
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:block truncate">Search agents…</span>
          <span className="hidden sm:flex ml-auto items-center gap-0.5">
            <kbd className="text-[10px] rounded border border-border px-1 py-0.5 font-mono">⌘K</kbd>
          </span>
        </button>

        <div className="flex-1" />

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-primary ring-1 ring-background animate-pulse-glow" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="flex items-center justify-between px-3 py-2">
                <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
                {unreadCount > 0 && (
                  <Badge variant="default" className="text-[10px] h-4 px-1.5">
                    {unreadCount} new
                  </Badge>
                )}
              </div>
              <DropdownMenuSeparator />
              {NOTIFICATIONS.map((n) => (
                <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 px-3 py-2.5 cursor-pointer">
                  <div className="flex items-center gap-2 w-full">
                    {n.unread && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
                    )}
                    <span className={cn('text-sm flex-1', n.unread ? 'font-medium text-foreground' : 'text-muted-foreground')}>
                      {n.text}
                    </span>
                    <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="justify-center text-xs text-primary cursor-pointer hover:text-primary">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme switcher */}
          <ThemeSwitcher />

          {/* User profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 px-2 h-9">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={mockUser.avatar} />
                  <AvatarFallback className="text-[10px]">{mockUser.initials}</AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col items-start leading-none">
                  <span className="text-xs font-medium text-foreground">{mockUser.name}</span>
                  <span className="text-[10px] text-muted-foreground">{mockUser.team}</span>
                </div>
                <ChevronDown className="h-3 w-3 text-muted-foreground hidden md:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-3 py-2 border-b border-border">
                <p className="text-sm font-semibold">{mockUser.name}</p>
                <p className="text-xs text-muted-foreground truncate">{mockUser.email}</p>
              </div>
              <div className="p-1">
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center gap-2 cursor-pointer">
                    <User className="h-4 w-4 text-muted-foreground" />
                    My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/dashboards" className="flex items-center gap-2 cursor-pointer">
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    My Dashboards
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
                    <Sliders className="h-4 w-4 text-muted-foreground" />
                    Preferences
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/login" className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Link>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Search modal */}
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Global keyboard shortcut */}
      <KeyboardShortcut onTrigger={() => setSearchOpen(true)} />
    </>
  )
}

function KeyboardShortcut({ onTrigger }) {
  // Simple keyboard listener for Cmd/Ctrl+K
  useState(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onTrigger()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  })
  return null
}
