import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * Reusable metric card used across all dashboards.
 * Provides consistent spacing, typography, and subtle elevation.
 *
 * Props:
 *   icon: Lucide component
 *   label: small label above the value
 *   value: the big number
 *   sub: optional secondary caption below the value
 *   change: optional delta text (e.g. "+23% vs last month")
 *   changeType: 'positive' | 'negative' | 'neutral'
 *   color: tailwind text-* class for the icon (default: text-primary)
 *   highlight: when true, adds a subtle gradient bg treatment for hero metrics
 */
export function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  change,
  changeType = 'positive',
  color = 'text-primary',
  highlight = false,
  className,
}) {
  const TrendIcon =
    changeType === 'negative' ? TrendingDown : changeType === 'neutral' ? Minus : TrendingUp
  const trendColor =
    changeType === 'negative'
      ? 'text-destructive'
      : changeType === 'neutral'
        ? 'text-muted-foreground'
        : 'text-success'

  return (
    <Card
      className={cn(
        'overflow-hidden transition-all duration-200',
        'hover:border-primary/20 hover:-translate-y-0.5',
        highlight && 'bg-gradient-to-br from-primary/5 via-card to-card border-primary/15',
        className
      )}
    >
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start gap-3">
          {Icon && (
            <div
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10',
                color.replace('text-', 'text-')
              )}
            >
              <Icon className={cn('h-5 w-5', color)} />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
              {label}
            </p>
            <p className="text-2xl font-bold text-foreground leading-none tracking-tight">
              {value}
            </p>
            {sub && <p className="text-[11px] text-muted-foreground mt-1 truncate">{sub}</p>}
          </div>
        </div>
        {change && (
          <div
            className={cn(
              'mt-3 inline-flex items-center gap-1 text-[11px] font-medium',
              trendColor
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {change}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
