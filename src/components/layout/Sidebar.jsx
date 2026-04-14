import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Compass, FlaskConical, PlayCircle, Shield,
  TrendingUp, Heart, BarChart3, Plus, ScrollText, LifeBuoy,
  Settings, Bot, Sparkles, X, ChevronLeft, Layers
} from 'lucide-react'
import { useSidebar } from '@/context/SidebarContext'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { sidebarNavigation } from '@/data/navigation'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@/components/ui/tooltip'

const ICON_MAP = {
  LayoutDashboard, Compass, FlaskConical, PlayCircle, Shield,
  TrendingUp, Heart, BarChart3, Plus, ScrollText, LifeBuoy, Settings, Layers,
}

function NavItem({ item, collapsed }) {
  const Icon = ICON_MAP[item.icon]
  const location = useLocation()
  const isActive = location.pathname === item.href || (item.href !== '/home' && location.pathname.startsWith(item.href))

  const content = (
    <NavLink
      to={item.href}
      className={cn(
        'sidebar-item w-full',
        isActive && 'active',
        collapsed && 'justify-center px-2'
      )}
    >
      {Icon && (
        <Icon className={cn(
          'h-4 w-4 shrink-0 transition-colors',
          isActive ? 'text-primary' : 'text-muted-foreground'
        )} />
      )}
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <Badge variant="muted" className="h-4 min-w-[1.25rem] px-1 text-[10px] font-mono">
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </NavLink>
  )

  if (collapsed) {
    return (
      <Tooltip delayDuration={100}>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right" className="flex items-center gap-2">
          {item.label}
          {item.badge && (
            <Badge variant="muted" className="h-4 px-1 text-[10px]">{item.badge}</Badge>
          )}
        </TooltipContent>
      </Tooltip>
    )
  }

  return content
}

function SidebarContent({ collapsed, onClose }) {
  return (
    <div className={cn(
      'flex flex-col h-full',
      'bg-[hsl(var(--sidebar-bg))] border-r border-[hsl(var(--sidebar-border))]',
      'transition-all duration-200 ease-in-out',
      collapsed ? 'w-14' : 'w-56'
    )}>
      {/* Logo area (mobile only) */}
      {onClose && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[hsl(var(--sidebar-border))] lg:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-bold gradient-text-brand">AI Agent Hub</span>
          </div>
          <Button variant="ghost" size="icon-sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <ScrollArea className="flex-1 px-2 py-3">
        <TooltipProvider>
          {sidebarNavigation.map((section, si) => (
            <div key={section.section} className={cn(si > 0 && 'mt-4')}>
              {!collapsed && (
                <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  {section.section}
                </p>
              )}
              {collapsed && si > 0 && <Separator className="my-2 mx-2 bg-[hsl(var(--sidebar-border))]" />}
              <nav className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <NavItem key={item.href} item={item} collapsed={collapsed} />
                ))}
              </nav>
            </div>
          ))}
        </TooltipProvider>
      </ScrollArea>

      {/* Bottom: Version info */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-[hsl(var(--sidebar-border))]">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-brand-accent" />
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-muted-foreground">Platform v1.0.0</span>
              <span className="text-[9px] text-muted-foreground/60">42 agents · 18 teams</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function Sidebar() {
  const { collapsed, mobileOpen, closeMobile } = useSidebar()

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden">
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm lg:hidden"
            onClick={closeMobile}
          />
          <aside className="fixed top-0 left-0 z-50 h-full lg:hidden animate-slide-in-left">
            <SidebarContent collapsed={false} onClose={closeMobile} />
          </aside>
        </>
      )}
    </>
  )
}
