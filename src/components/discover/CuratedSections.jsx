import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkles, Rocket, Star, TrendingUp, Clock, Download, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AgentCard } from '@/components/agents/AgentCard'
import { cn } from '@/lib/utils'
import {
  getFeaturedAgents,
  getMostUsedAgents,
  getTopRatedAgents,
  getRecommendedAgents,
  getNewAgents,
  getMostDownloadedAgents,
  getRecentlyUpdatedAgents,
} from '@/data/agents'

const COLLECTIONS = [
  {
    id: 'featured',
    label: 'Featured',
    icon: Sparkles,
    color: 'text-brand-primary',
    description: 'Hand-picked by the AI Hub team',
    getAgents: getFeaturedAgents,
  },
  {
    id: 'most-used',
    label: 'Most Used',
    icon: Rocket,
    color: 'text-warning',
    description: 'Highest usage across all teams',
    getAgents: () => getMostUsedAgents().slice(0, 6),
  },
  {
    id: 'top-rated',
    label: 'Top Rated',
    icon: Star,
    color: 'text-success',
    description: 'Highest community ratings',
    getAgents: () => getTopRatedAgents().slice(0, 6),
  },
  {
    id: 'recommended',
    label: 'Recommended',
    icon: Users,
    color: 'text-brand-secondary',
    description: 'Suggested for your team',
    getAgents: getRecommendedAgents,
  },
  {
    id: 'new',
    label: 'Recently Added',
    icon: Clock,
    color: 'text-info',
    description: 'New agents in the last 90 days',
    getAgents: getNewAgents,
  },
  {
    id: 'most-downloaded',
    label: 'Most Downloaded',
    icon: Download,
    color: 'text-brand-accent',
    description: 'Most popular for integration',
    getAgents: () => getMostDownloadedAgents().slice(0, 6),
  },
]

function HorizontalScroller({ agents }) {
  const ref = useRef(null)
  const scroll = (dir) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }

  return (
    <div className="relative group/scroller">
      {/* Left arrow */}
      <button
        onClick={() => scroll(-1)}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-card opacity-0 group-hover/scroller:opacity-100 transition-opacity hover:bg-muted"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Right arrow */}
      <button
        onClick={() => scroll(1)}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-card opacity-0 group-hover/scroller:opacity-100 transition-opacity hover:bg-muted"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
      >
        {agents.map((agent) => (
          <div key={agent.id} className="w-[280px] shrink-0">
            <AgentCard agent={agent} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function CuratedSections({ onTagClick, className }) {
  const [activeTab, setActiveTab] = useState('featured')
  const active = COLLECTIONS.find((c) => c.id === activeTab)
  const agents = active?.getAgents() || []

  return (
    <div className={cn('', className)}>
      {/* Tab strip */}
      <div className="flex items-center gap-1 mb-4 overflow-x-auto no-scrollbar">
        {COLLECTIONS.map((col) => {
          const Icon = col.icon
          const isActive = activeTab === col.id
          return (
            <button
              key={col.id}
              onClick={() => setActiveTab(col.id)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border',
                isActive
                  ? 'bg-card border-primary/40 text-foreground shadow-glow-sm'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              <Icon className={cn('h-3.5 w-3.5', isActive ? col.color : '')} />
              {col.label}
            </button>
          )
        })}
      </div>

      {/* Description */}
      {active && (
        <p className="text-xs text-muted-foreground mb-4">{active.description} · {agents.length} agents</p>
      )}

      {/* Scrollable cards */}
      {agents.length > 0 ? (
        <HorizontalScroller agents={agents} />
      ) : (
        <div className="flex items-center justify-center h-24 text-sm text-muted-foreground border border-border border-dashed rounded-xl">
          No agents in this collection yet
        </div>
      )}
    </div>
  )
}
