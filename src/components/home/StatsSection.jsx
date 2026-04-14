import {
  Bot, Rocket, Users, Star, Clock, CheckCircle2, TrendingUp, ArrowUpRight
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { platformStats } from '@/data/stats'
import { cn } from '@/lib/utils'

const ICON_MAP = {
  Bot, Rocket, Users, Star, Clock, CheckCircle: CheckCircle2,
}

export function StatsSection() {
  return (
    <section className="px-6 pb-8">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {platformStats.map((stat, i) => {
          const Icon = ICON_MAP[stat.icon] || Bot
          return (
            <StatCard key={stat.id} stat={stat} Icon={Icon} index={i} />
          )
        })}
      </div>
    </section>
  )
}

function StatCard({ stat, Icon, index }) {
  const isPositive = stat.changeType === 'positive'
  const isNeutral = stat.changeType === 'neutral'

  return (
    <Card className={cn(
      'group relative overflow-hidden transition-all duration-200',
      'hover:border-primary/30 hover:shadow-glow-sm hover:-translate-y-0.5',
    )}
    style={{ animationDelay: `${index * 60}ms` }}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg',
            'bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors'
          )}>
            <Icon className="h-4 w-4" />
          </div>
          {isPositive && (
            <div className="flex items-center gap-0.5 text-success text-[10px] font-medium">
              <TrendingUp className="h-3 w-3" />
            </div>
          )}
        </div>

        <div className="mb-1">
          <span className="text-2xl font-bold text-foreground tabular-nums">{stat.value}</span>
        </div>
        <p className="text-xs font-medium text-foreground/80 mb-1">{stat.label}</p>
        <p className={cn(
          'text-[10px] leading-snug',
          isPositive && 'text-success',
          isNeutral && 'text-muted-foreground',
          !isPositive && !isNeutral && 'text-muted-foreground'
        )}>
          {stat.change}
        </p>
      </CardContent>
    </Card>
  )
}
