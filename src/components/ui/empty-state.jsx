import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

/**
 * Reusable empty state for no-results, no-favorites, no-activity, etc.
 *
 * Props:
 *   icon: Lucide icon component (required)
 *   title: short heading
 *   description: supporting text
 *   action: optional { label, onClick, href, icon, variant }
 *   size: 'default' | 'compact'
 */
export function EmptyState({ icon: Icon, title, description, action, size = 'default', className }) {
  const isCompact = size === 'compact'
  return (
    <div className={cn(
      'flex flex-col items-center justify-center text-center',
      isCompact ? 'py-8 px-4' : 'py-16 px-6',
      className
    )}>
      {/* Decorative icon with soft glow */}
      <div className={cn(
        'relative flex items-center justify-center rounded-2xl mb-4',
        isCompact ? 'h-12 w-12' : 'h-16 w-16'
      )}>
        <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-xl opacity-60" />
        <div className="relative h-full w-full rounded-2xl bg-gradient-to-br from-primary/15 to-brand-accent/10 border border-border flex items-center justify-center">
          {Icon && <Icon className={cn('text-primary', isCompact ? 'h-5 w-5' : 'h-7 w-7')} />}
        </div>
      </div>

      <h3 className={cn('font-semibold text-foreground mb-1.5', isCompact ? 'text-sm' : 'text-base')}>
        {title}
      </h3>

      {description && (
        <p className={cn('text-muted-foreground max-w-md leading-relaxed', isCompact ? 'text-xs' : 'text-sm')}>
          {description}
        </p>
      )}

      {action && (
        <div className="mt-5">
          <Button
            variant={action.variant || 'brand'}
            size={isCompact ? 'sm' : 'default'}
            onClick={action.onClick}
            asChild={Boolean(action.href)}
            className="gap-1.5"
          >
            {action.href ? (
              <a href={action.href}>
                {action.icon && <action.icon className="h-4 w-4" />}
                {action.label}
              </a>
            ) : (
              <>
                {action.icon && <action.icon className="h-4 w-4" />}
                {action.label}
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
