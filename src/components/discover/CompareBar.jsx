import { X, BarChart3, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getAgentById } from '@/data/agents'
import { CATEGORY_ICONS } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function CompareBar({ compareList, onRemove, onClear }) {
  if (compareList.length === 0) return null

  const agents = compareList.map(getAgentById).filter(Boolean)
  const canCompare = compareList.length >= 2

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
      <div className={cn(
        'flex items-center gap-3 pl-4 pr-3 py-3 rounded-2xl',
        'border border-primary/30 bg-card shadow-glow',
        'backdrop-blur-sm',
        'max-w-2xl w-[calc(100vw-2rem)]'
      )}>
        {/* Label */}
        <div className="flex items-center gap-2 shrink-0">
          <BarChart3 className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-foreground hidden sm:block">Compare</span>
          <Badge variant="default" className="h-4 px-1.5 text-[10px]">
            {compareList.length}/3
          </Badge>
        </div>

        <div className="w-px h-6 bg-border" />

        {/* Agent slots */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-muted border border-border group"
            >
              <span className="text-sm">{CATEGORY_ICONS[agent.category] || '🤖'}</span>
              <span className="text-xs font-medium text-foreground truncate max-w-[100px]">{agent.name}</span>
              <button
                onClick={() => onRemove(agent.id)}
                className="text-muted-foreground hover:text-foreground ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}

          {/* Empty slot indicators */}
          {Array.from({ length: Math.max(0, 2 - agents.length) }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="flex items-center justify-center w-24 h-7 rounded-lg border border-dashed border-border text-[10px] text-muted-foreground/50"
            >
              + Add agent
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
            onClick={onClear}
          >
            Clear
          </Button>
          <Button
            variant="brand"
            size="sm"
            className="h-7 px-3 text-xs gap-1"
            disabled={!canCompare}
            asChild={canCompare}
          >
            {canCompare ? (
              <Link to={`/evaluate?compare=${compareList.join(',')}`}>
                Compare
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span>Select {2 - compareList.length} more</span>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
