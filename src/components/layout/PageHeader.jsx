import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Reusable page header with breadcrumb, title, description, icon, and actions.
 * Provides consistent visual language across every page.
 *
 * Props:
 *   breadcrumbs: Array<{ label: string, href?: string }>
 *   icon: Lucide component
 *   iconColor: tailwind text-* class (e.g. 'text-primary')
 *   title: page heading (string)
 *   description: optional subtitle
 *   actions: optional ReactNode rendered on the right
 *   kicker: optional small label above title
 *   variant: 'default' | 'compact'
 */
export function PageHeader({
  breadcrumbs,
  icon: Icon,
  iconColor = 'text-primary',
  title,
  description,
  actions,
  kicker,
  variant = 'default',
  className,
}) {
  const isCompact = variant === 'compact'
  return (
    <div className={cn('relative page-header-bg mb-6', className)}>
      {/* Breadcrumbs */}
      {breadcrumbs?.length > 0 && (
        <Breadcrumbs items={breadcrumbs} className={cn('mb-4', isCompact && 'mb-3')} />
      )}

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="min-w-0 flex-1 flex items-start gap-3">
          {Icon && (
            <div className={cn(
              'flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/15 shrink-0',
              isCompact ? 'h-9 w-9' : 'h-11 w-11'
            )}>
              <Icon className={cn(iconColor, isCompact ? 'h-4 w-4' : 'h-5 w-5')} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {kicker && (
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary/80 mb-1">
                {kicker}
              </p>
            )}
            <h1 className={cn(
              'font-bold text-foreground tracking-tight leading-tight',
              isCompact ? 'text-xl' : 'text-2xl'
            )}>
              {title}
            </h1>
            {description && (
              <p className={cn(
                'text-muted-foreground leading-relaxed mt-1',
                isCompact ? 'text-xs max-w-xl' : 'text-sm max-w-2xl'
              )}>
                {description}
              </p>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex items-center gap-2 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Standalone breadcrumbs component.
 * Accepts items like [{label, href}] where the last item has no href.
 */
export function Breadcrumbs({ items, className }) {
  if (!items?.length) return null
  return (
    <nav className={cn('flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      <Link
        to="/home"
        className="flex items-center gap-1 hover:text-foreground transition-colors"
      >
        <Home className="h-3 w-3" />
        <span className="sr-only">Home</span>
      </Link>
      {items.map((item, i) => (
        <Fragment key={`${item.label}-${i}`}>
          <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
          {item.href && i < items.length - 1 ? (
            <Link to={item.href} className="hover:text-foreground transition-colors truncate">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium truncate">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
