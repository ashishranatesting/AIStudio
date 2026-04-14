import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ScrollText, Sparkles, Wrench, Bug, ChevronRight, Calendar,
  Filter, Bot, ArrowRight, GitBranch
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/layout/PageHeader'
import { releaseNotes } from '@/data/governanceData'
import { agents } from '@/data/agents'
import { formatDate, CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/utils'
import { cn } from '@/lib/utils'

const CATEGORY_CONFIG = {
  features: { icon: Sparkles, label: 'New Features', color: 'text-primary bg-primary/10 border-primary/20' },
  improvements: { icon: Wrench, label: 'Improvements', color: 'text-brand-accent bg-brand-accent/10 border-brand-accent/20' },
  fixes: { icon: Bug, label: 'Fixes', color: 'text-success bg-success/10 border-success/20' },
}

function ReleaseChangeList({ type, items }) {
  if (!items?.length) return null
  const cfg = CATEGORY_CONFIG[type]
  const Icon = cfg.icon
  return (
    <div>
      <div className={cn('inline-flex items-center gap-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 border mb-2', cfg.color)}>
        <Icon className="h-3 w-3" />
        {cfg.label}
      </div>
      <ul className="space-y-1.5 ml-0.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-foreground leading-relaxed">
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50 mt-2 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ReleaseCard({ release }) {
  const categoryColor = CATEGORY_COLORS[release.category] || ''
  const categoryIcon = CATEGORY_ICONS[release.category] || '🤖'
  return (
    <div className="relative flex gap-4">
      {/* Timeline dot */}
      <div className="flex flex-col items-center shrink-0 pt-2">
        <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
        <div className="w-px flex-1 bg-border mt-1" />
      </div>

      {/* Card */}
      <Card className="flex-1 mb-6 overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-start gap-3 flex-wrap mb-3">
            <div className={cn(
              'h-11 w-11 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xl shrink-0',
              categoryColor
            )}>
              {categoryIcon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <Link to={`/agent/${release.agentId}`} className="text-base font-bold text-foreground hover:text-primary">
                  {release.agentName}
                </Link>
                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-mono font-semibold text-foreground">
                  <GitBranch className="h-2.5 w-2.5" />
                  v{release.version}
                </span>
                <Badge variant="muted" className="text-[9px]">{release.category}</Badge>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(release.releaseDate)}
                </span>
                <span>· by {release.author}</span>
              </p>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-primary shrink-0" asChild>
              <Link to={`/agent/${release.agentId}`}>
                View Agent <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </div>

          <p className="text-sm text-foreground mb-4 leading-relaxed">{release.summary}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-border">
            <ReleaseChangeList type="features" items={release.features} />
            <ReleaseChangeList type="improvements" items={release.improvements} />
            <ReleaseChangeList type="fixes" items={release.fixes} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function ReleasesPage() {
  const [filterAgent, setFilterAgent] = useState('all')

  const filtered = useMemo(() => {
    if (filterAgent === 'all') return releaseNotes
    return releaseNotes.filter((r) => r.agentId === filterAgent)
  }, [filterAgent])

  // Agents that have releases
  const agentOptions = useMemo(() => {
    const ids = [...new Set(releaseNotes.map((r) => r.agentId))]
    return ids.map((id) => agents.find((a) => a.id === id)).filter(Boolean)
  }, [])

  const totalFeatures = releaseNotes.reduce((s, r) => s + (r.features?.length || 0), 0)
  const totalImprovements = releaseNotes.reduce((s, r) => s + (r.improvements?.length || 0), 0)
  const totalFixes = releaseNotes.reduce((s, r) => s + (r.fixes?.length || 0), 0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Release Notes' }]}
        icon={ScrollText}
        kicker="Changelog"
        title="Release Notes"
        description="What's new, improved, and fixed across every agent on the platform."
      />

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card>
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase">New Features</p>
              <p className="text-xl font-bold text-foreground">{totalFeatures}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center">
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase">Improvements</p>
              <p className="text-xl font-bold text-foreground">{totalImprovements}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-success/10 text-success flex items-center justify-center">
              <Bug className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase">Fixes</p>
              <p className="text-xl font-bold text-foreground">{totalFixes}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        <span className="text-xs text-muted-foreground inline-flex items-center gap-1 shrink-0">
          <Filter className="h-3 w-3" />
          Filter:
        </span>
        <button
          onClick={() => setFilterAgent('all')}
          className={cn(
            'text-xs rounded-full px-3 py-1 border transition-all shrink-0',
            filterAgent === 'all'
              ? 'bg-primary/10 border-primary/30 text-primary'
              : 'border-border text-muted-foreground hover:text-foreground'
          )}
        >
          All agents ({releaseNotes.length})
        </button>
        {agentOptions.map((agent) => {
          const count = releaseNotes.filter((r) => r.agentId === agent.id).length
          return (
            <button
              key={agent.id}
              onClick={() => setFilterAgent(agent.id)}
              className={cn(
                'text-xs rounded-full px-3 py-1 border transition-all shrink-0 inline-flex items-center gap-1',
                filterAgent === agent.id
                  ? 'bg-primary/10 border-primary/30 text-primary'
                  : 'border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {agent.name} <span className="text-[10px] opacity-70">({count})</span>
            </button>
          )
        })}
      </div>

      {/* Timeline */}
      <div className="relative">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <ScrollText className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-foreground">No releases found for this filter.</p>
            </CardContent>
          </Card>
        ) : (
          filtered.map((release) => <ReleaseCard key={release.id} release={release} />)
        )}
      </div>
    </div>
  )
}
