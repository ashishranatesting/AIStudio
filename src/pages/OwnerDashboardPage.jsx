import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Bot, Star, Rocket, Download, Heart, TrendingUp, TrendingDown, Minus,
  AlertTriangle, Activity, ChevronRight, Edit, Eye, FileText, Clock,
  MessageSquare, Calendar, Zap, Building2, ArrowRight
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/layout/PageHeader'
import { MetricCard } from '@/components/common/MetricCard'
import { agents, getAgentById } from '@/data/agents'
import { getEvalData } from '@/data/evaluationData'
import { getAgentHealth, agentIssues, pendingUpdates, releaseNotes } from '@/data/governanceData'
import { mockUser } from '@/data/navigation'
import { formatNumber, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const LIFECYCLE_VARIANTS = {
  Production: 'success',
  Beta: 'warning',
  Experimental: 'info',
  Deprecated: 'destructive',
}

const TREND_ICON = { up: TrendingUp, down: TrendingDown, stable: Minus }
const TREND_COLOR = { up: 'text-success', down: 'text-destructive', stable: 'text-muted-foreground' }

const SEVERITY_VARIANT = { high: 'destructive', medium: 'warning', low: 'muted' }

function OwnedAgentRow({ agent }) {
  const health = getAgentHealth(agent.id)
  const TrendIcon = TREND_ICON[health.trend]
  return (
    <div className="grid grid-cols-12 gap-3 items-center p-3 rounded-xl border border-border bg-card hover:border-primary/20 transition-all">
      <div className="col-span-12 md:col-span-4 flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <Bot className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <Link to={`/agent/${agent.id}`} className="text-sm font-semibold text-foreground hover:text-primary truncate block">
            {agent.name}
          </Link>
          <p className="text-[10px] text-muted-foreground truncate">v{agent.version} · updated {formatDate(agent.updatedAt)}</p>
        </div>
      </div>

      <div className="col-span-4 md:col-span-2 flex items-center gap-1">
        <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus] || 'default'} className="text-[9px]">
          {agent.lifecycleStatus}
        </Badge>
      </div>

      <div className="col-span-4 md:col-span-2 flex items-center gap-1">
        <Star className="h-3 w-3 fill-warning text-warning" />
        <span className="text-xs font-semibold">{agent.rating}</span>
        <span className="text-[10px] text-muted-foreground">({agent.reviewCount})</span>
      </div>

      <div className="col-span-4 md:col-span-2 flex items-center gap-1 text-xs">
        <Rocket className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium">{formatNumber(agent.launchCount)}</span>
      </div>

      <div className="col-span-12 md:col-span-1 flex items-center gap-1 text-xs">
        <TrendIcon className={cn('h-3 w-3', TREND_COLOR[health.trend])} />
        <span className="font-medium">{health.healthScore}</span>
      </div>

      <div className="col-span-12 md:col-span-1 flex items-center gap-1 justify-end">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link to={`/agent/${agent.id}`} title="View">
            <Eye className="h-3.5 w-3.5" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon-sm" title="Edit">
          <Edit className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  )
}

function FeedbackHighlight({ review, agent }) {
  return (
    <div className="p-3 rounded-lg border border-border bg-muted/20">
      <div className="flex items-center justify-between gap-2 mb-1">
        <Link to={`/agent/${agent.id}`} className="text-xs font-semibold text-foreground hover:text-primary truncate">
          {agent.name}
        </Link>
        <div className="flex items-center gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn('h-2.5 w-2.5', i < review.rating ? 'fill-warning text-warning' : 'text-muted-foreground/25')} />
          ))}
        </div>
      </div>
      <p className="text-[11px] text-muted-foreground line-clamp-3 leading-relaxed mb-1.5">{review.text}</p>
      <p className="text-[10px] text-muted-foreground/80">— {review.reviewerName}, {review.reviewerRole}</p>
    </div>
  )
}

export function OwnerDashboardPage() {
  // Filter agents owned by this user's team (or show all for demo)
  const ownedAgents = useMemo(
    () => agents.filter((a) => a.ownerTeam === mockUser.team),
    []
  )

  // Aggregate metrics
  const totals = useMemo(() => {
    const launches = ownedAgents.reduce((s, a) => s + a.launchCount, 0)
    const downloads = ownedAgents.reduce((s, a) => s + a.downloadCount, 0)
    const saves = ownedAgents.reduce((s, a) => {
      const ev = getEvalData(a.id)
      return s + (ev?.saveCount || 0)
    }, 0)
    const avgRating = ownedAgents.length
      ? (ownedAgents.reduce((s, a) => s + a.rating, 0) / ownedAgents.length).toFixed(1)
      : 0
    const adoptionTeams = new Set()
    ownedAgents.forEach((a) => {
      const ev = getEvalData(a.id)
      ev?.adoptionTeams?.forEach((t) => adoptionTeams.add(t))
    })
    return { launches, downloads, saves, avgRating, adoptionTeams: adoptionTeams.size }
  }, [ownedAgents])

  // Feedback highlights (top review from each owned agent, sorted by helpful count)
  const feedbackHighlights = useMemo(() => {
    const all = []
    for (const agent of ownedAgents) {
      const ev = getEvalData(agent.id)
      if (ev?.reviews?.length) {
        const top = [...ev.reviews].sort((a, b) => b.helpful - a.helpful)[0]
        all.push({ review: top, agent })
      }
    }
    return all.slice(0, 3)
  }, [ownedAgents])

  // Issues across owned agents
  const ownedIssues = useMemo(() => {
    const ownedIds = ownedAgents.map((a) => a.id)
    return agentIssues.filter((i) => ownedIds.includes(i.agentId))
  }, [ownedAgents])

  // Pending updates for owned agents
  const ownedUpdates = useMemo(() => {
    const ownedIds = ownedAgents.map((a) => a.id)
    return pendingUpdates.filter((u) => ownedIds.includes(u.agentId))
  }, [ownedAgents])

  // Average health
  const avgHealth = useMemo(() => {
    if (!ownedAgents.length) return 0
    const sum = ownedAgents.reduce((s, a) => s + getAgentHealth(a.id).healthScore, 0)
    return Math.round(sum / ownedAgents.length)
  }, [ownedAgents])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Owner Dashboard' }]}
        icon={Bot}
        iconColor="text-brand-accent"
        kicker={`${mockUser.team} · ${ownedAgents.length} owned agents`}
        title="Owner Dashboard"
        description={`Welcome back, ${mockUser.name}. Here's how your team's agents are performing across the platform.`}
        actions={
          <Button variant="outline" size="sm" asChild className="gap-1.5">
            <Link to="/govern">
              View Governance <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        }
      />

      {/* Top metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        <MetricCard icon={Bot} label="Owned Agents" value={ownedAgents.length} sub={`${ownedAgents.filter(a => a.lifecycleStatus === 'Production').length} in production`} />
        <MetricCard icon={Rocket} label="Total Launches" value={formatNumber(totals.launches)} sub="All time" color="text-brand-accent" />
        <MetricCard icon={Download} label="Downloads" value={formatNumber(totals.downloads)} sub="All time" color="text-success" />
        <MetricCard icon={Star} label="Avg Rating" value={totals.avgRating} sub={`${ownedAgents.reduce((s,a) => s+a.reviewCount, 0)} reviews`} color="text-warning" />
        <MetricCard icon={Activity} label="Health Score" value={`${avgHealth}/100`} sub="Portfolio average" color="text-brand-primary" />
      </div>

      {/* My Agents table */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-foreground">My Agents</h2>
          <Button variant="brand" size="sm" asChild className="gap-1.5">
            <Link to="/submit">
              + Submit New Agent
            </Link>
          </Button>
        </div>
        {/* Header row */}
        <div className="hidden md:grid grid-cols-12 gap-3 px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <div className="col-span-4">Agent</div>
          <div className="col-span-2">Lifecycle</div>
          <div className="col-span-2">Rating</div>
          <div className="col-span-2">Launches</div>
          <div className="col-span-1">Health</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>
        <div className="space-y-2">
          {ownedAgents.length > 0 ? (
            ownedAgents.map((agent) => <OwnedAgentRow key={agent.id} agent={agent} />)
          ) : (
            <Card>
              <CardContent className="py-10 text-center">
                <Bot className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-foreground mb-1">No agents owned by your team yet</p>
                <p className="text-xs text-muted-foreground mb-4">Submit your first agent to get started.</p>
                <Button variant="brand" size="sm" asChild>
                  <Link to="/submit">Submit Agent</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Bottom grid: Health / Usage / Feedback / Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Agent Health Panel */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <Activity className="h-4 w-4" />
              Agent Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ownedAgents.slice(0, 5).map((agent) => {
              const health = getAgentHealth(agent.id)
              const TrendIcon = TREND_ICON[health.trend]
              return (
                <div key={agent.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-foreground truncate">{agent.name}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <TrendIcon className={cn('h-3 w-3', TREND_COLOR[health.trend])} />
                      <span className="font-mono font-semibold">{health.healthScore}</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all',
                        health.healthScore >= 92 ? 'bg-success' : health.healthScore >= 85 ? 'bg-warning' : 'bg-destructive'
                      )}
                      style={{ width: `${health.healthScore}%` }}
                    />
                  </div>
                </div>
              )
            })}

            {/* Recent issues */}
            {ownedIssues.length > 0 && (
              <div className="pt-2 border-t border-border">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-2">Recent Issues</p>
                <div className="space-y-1.5">
                  {ownedIssues.slice(0, 3).map((issue) => (
                    <div key={issue.id} className="flex items-start gap-2">
                      <AlertTriangle className="h-3 w-3 text-warning shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-foreground leading-tight line-clamp-2">{issue.title}</p>
                        <Badge variant={SEVERITY_VARIANT[issue.severity]} className="text-[8px] mt-1">{issue.severity}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Usage Summary */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <Rocket className="h-4 w-4" />
              Usage Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Launches</span>
                <Rocket className="h-3 w-3 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground">{formatNumber(totals.launches)}</p>
              <p className="text-[10px] text-success">+18% vs last month</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Downloads</span>
                <Download className="h-3 w-3 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground">{formatNumber(totals.downloads)}</p>
              <p className="text-[10px] text-success">+12% vs last month</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Favorites · Adoption</span>
                <Heart className="h-3 w-3 text-rose-400" />
              </div>
              <p className="text-xl font-bold text-foreground">{totals.saves}</p>
              <p className="text-[10px] text-muted-foreground">Used by {totals.adoptionTeams} teams</p>
            </div>
          </CardContent>
        </Card>

        {/* Feedback Highlights */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <MessageSquare className="h-4 w-4" />
              Feedback Highlights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {feedbackHighlights.length > 0 ? (
              feedbackHighlights.map(({ review, agent }) => (
                <FeedbackHighlight key={review.id} review={review} agent={agent} />
              ))
            ) : (
              <p className="text-xs text-muted-foreground py-4 text-center">No feedback yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Pending Updates */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <Clock className="h-4 w-4 text-warning" />
            Pending Updates
          </h2>
          {ownedUpdates.length > 0 && <Badge variant="warning">{ownedUpdates.length} awaiting release</Badge>}
        </div>
        {ownedUpdates.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-xs text-muted-foreground">No pending updates.</CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ownedUpdates.map((update) => {
              const agent = getAgentById(update.agentId)
              if (!agent) return null
              return (
                <div key={update.id} className="p-4 rounded-xl border border-border bg-card">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{agent.name}</p>
                      <p className="text-[10px] text-muted-foreground font-mono">v{update.version}</p>
                    </div>
                    <Badge variant={update.status === 'pending-release' ? 'warning' : 'info'} className="text-[9px] shrink-0">
                      {update.status === 'pending-release' ? 'Pending Release' : 'In QA'}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-3 mb-3">{update.summary}</p>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Target {formatDate(update.targetDate)}
                    </span>
                    <Button variant="outline" size="sm" className="h-6 text-[10px]">
                      Release
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
