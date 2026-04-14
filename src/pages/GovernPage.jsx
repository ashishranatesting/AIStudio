import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Shield, AlertTriangle, CheckCircle2, Clock, XCircle, FileText,
  UserX, Activity, Users, Rocket, TrendingUp, ChevronRight,
  UploadCloud, Check, Eye, ShieldAlert, Bot, ArrowRight, History
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/layout/PageHeader'
import { MetricCard } from '@/components/common/MetricCard'
import { agents, getAgentById } from '@/data/agents'
import {
  LIFECYCLE_STATES,
  lifecycleDistribution,
  approvalQueue,
  activityFeed,
  complianceFlags,
} from '@/data/governanceData'
import { formatNumber, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const LIFECYCLE_COLOR_MAP = {
  Draft: { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border' },
  Pilot: { bg: 'bg-info/10', text: 'text-info', border: 'border-info/20' },
  Approved: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
  Active: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' },
  Deprecated: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/20' },
  Retired: { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/20' },
}

const ACTIVITY_ICON = {
  submitted: UploadCloud,
  approved: Check,
  rejected: XCircle,
  updated: Activity,
  lifecycle: TrendingUp,
  deprecated: AlertTriangle,
}

const ACTIVITY_COLOR = {
  submitted: 'text-info bg-info/10',
  approved: 'text-success bg-success/10',
  rejected: 'text-destructive bg-destructive/10',
  updated: 'text-primary bg-primary/10',
  lifecycle: 'text-brand-accent bg-brand-accent/10',
  deprecated: 'text-warning bg-warning/10',
}

const SEVERITY_VARIANT = { high: 'destructive', medium: 'warning', low: 'muted' }

function LifecycleCard({ state, count }) {
  const colors = LIFECYCLE_COLOR_MAP[state.id]
  return (
    <div className={cn('rounded-xl border p-4 transition-all hover:shadow-card-hover', colors.bg, colors.border)}>
      <div className="flex items-center justify-between mb-2">
        <span className={cn('text-xs font-semibold uppercase tracking-wider', colors.text)}>{state.label}</span>
        <div className={cn('h-2 w-2 rounded-full', colors.text.replace('text-', 'bg-'))} />
      </div>
      <p className="text-2xl font-bold text-foreground mb-1">{count}</p>
      <p className="text-[10px] text-muted-foreground leading-tight line-clamp-2">{state.description}</p>
    </div>
  )
}

function ApprovalCard({ item }) {
  const statusVariant = item.status === 'rejected' ? 'destructive' : item.status === 'under-review' ? 'warning' : 'info'
  const pct = item.totalStages ? Math.round((item.stageNumber / item.totalStages) * 100) : 0
  return (
    <div className="p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
          <p className="text-[11px] text-muted-foreground truncate">
            {item.submittedBy} · {item.submittedByTeam}
          </p>
        </div>
        <Badge variant={statusVariant} className="shrink-0 text-[9px] uppercase">
          {item.status === 'rejected' ? 'Rejected' : item.stage}
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{item.description}</p>

      {item.status !== 'rejected' ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Stage {item.stageNumber} of {item.totalStages}</span>
            <span>{item.daysInReview}d in review</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : (
        <div className="p-2 rounded-md bg-destructive/5 border border-destructive/15">
          <p className="text-[10px] text-destructive leading-relaxed">
            <span className="font-semibold">Reason: </span>
            {item.rejectionReason}
          </p>
        </div>
      )}

      <div className="flex items-center gap-2 mt-3">
        <Button variant="outline" size="sm" className="h-7 text-[10px] gap-1 flex-1">
          <Eye className="h-3 w-3" />
          Review
        </Button>
        {item.status !== 'rejected' && (
          <Button variant="brand" size="sm" className="h-7 text-[10px] gap-1">
            <Check className="h-3 w-3" />
            Approve
          </Button>
        )}
      </div>
    </div>
  )
}

function ActivityItem({ event }) {
  const Icon = ACTIVITY_ICON[event.type] || Activity
  const colorCls = ACTIVITY_COLOR[event.type] || 'text-primary bg-primary/10'
  return (
    <div className="flex gap-3 py-2.5">
      <div className={cn('h-7 w-7 rounded-full flex items-center justify-center shrink-0', colorCls)}>
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-foreground leading-snug">
          <span className="font-semibold">{event.actor}</span>{' '}
          <span className="text-muted-foreground">{event.action}</span>{' '}
          <span className="font-medium">{event.target}</span>
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          {event.actorTeam} · {event.relativeTime}
        </p>
      </div>
    </div>
  )
}

export function GovernPage() {
  // Ownership distribution
  const ownershipMap = useMemo(() => {
    const map = {}
    for (const a of agents) {
      map[a.ownerTeam] = (map[a.ownerTeam] || 0) + 1
    }
    return Object.entries(map)
      .map(([team, count]) => ({ team, count }))
      .sort((a, b) => b.count - a.count)
  }, [])

  const totalActive = lifecycleDistribution.Active
  const pendingCount = approvalQueue.filter((a) => a.status !== 'rejected').length
  const flaggedCount = complianceFlags.flaggedAgents.length + complianceFlags.missingDocumentation.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Governance' }]}
        icon={Shield}
        kicker="Platform Governance"
        title="Governance Console"
        description="Lifecycle, approvals, compliance, and audit trail for every agent on the platform. Built for IT leadership and governance teams."
        actions={
          <>
            <Button variant="outline" size="sm" asChild className="gap-1.5">
              <Link to="/dashboard/owner">
                <FileText className="h-3.5 w-3.5" />
                Owner Dashboard
              </Link>
            </Button>
            <Button variant="brand" size="sm" asChild className="gap-1.5">
              <Link to="/submit">
                <UploadCloud className="h-3.5 w-3.5" />
                Submit Agent
              </Link>
            </Button>
          </>
        }
      />

      {/* Top metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <MetricCard icon={CheckCircle2} label="Active Agents" value={totalActive} sub="Fully operational" color="text-success" />
        <MetricCard icon={Clock} label="Pending Approval" value={pendingCount} sub="In review now" color="text-warning" />
        <MetricCard icon={ShieldAlert} label="Compliance Flags" value={flaggedCount} sub="Require attention" color="text-destructive" />
        <MetricCard icon={Users} label="Owning Teams" value={ownershipMap.length} sub="Across the org" color="text-brand-accent" />
      </div>

      {/* Lifecycle Overview */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-foreground">Lifecycle Overview</h2>
          <span className="text-xs text-muted-foreground">
            {Object.values(lifecycleDistribution).reduce((s, n) => s + n, 0)} total agents
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {LIFECYCLE_STATES.map((state) => (
            <LifecycleCard key={state.id} state={state} count={lifecycleDistribution[state.id] || 0} />
          ))}
        </div>
      </section>

      {/* Approval queue + Activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Approvals */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              Approval Queue
            </h2>
            <Badge variant="warning">{pendingCount} pending</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {approvalQueue.map((item) => (
              <ApprovalCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <History className="h-4 w-4 text-primary" />
              Audit Feed
            </h2>
          </div>
          <Card>
            <CardContent className="pt-4 pb-2 divide-y divide-border">
              {activityFeed.map((event) => (
                <ActivityItem key={event.id} event={event} />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Compliance & Risk + Ownership + Adoption */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Compliance Risk */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              Compliance & Risk
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Flagged agents */}
            <div>
              <p className="text-xs font-semibold text-foreground mb-2">Flagged Agents</p>
              <div className="space-y-2">
                {complianceFlags.flaggedAgents.map((flag) => {
                  const agent = getAgentById(flag.agentId)
                  if (!agent) return null
                  return (
                    <div key={flag.agentId} className="p-2 rounded-lg border border-border bg-muted/30">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <Link to={`/agent/${agent.id}`} className="text-xs font-semibold text-foreground hover:text-primary truncate">
                          {agent.name}
                        </Link>
                        <Badge variant={SEVERITY_VARIANT[flag.severity]} className="text-[9px] shrink-0">
                          {flag.severity}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">{flag.issue}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <Separator />

            {/* Missing documentation */}
            <div>
              <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
                <FileText className="h-3 w-3 text-warning" />
                Missing Documentation
              </p>
              <div className="space-y-1">
                {complianceFlags.missingDocumentation.map((id) => {
                  const agent = getAgentById(id)
                  return agent ? (
                    <Link key={id} to={`/agent/${id}`} className="text-[11px] text-muted-foreground hover:text-primary block truncate">
                      · {agent.name}
                    </Link>
                  ) : null
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ownership Overview */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <Users className="h-4 w-4" />
              Ownership Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2.5">
              {ownershipMap.slice(0, 8).map(({ team, count }) => {
                const pct = (count / agents.length) * 100
                return (
                  <div key={team}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-foreground truncate">{team}</span>
                      <span className="text-muted-foreground font-mono">{count}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Adoption Overview */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
              <Rocket className="h-4 w-4" />
              Adoption at a Glance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Total Launches</p>
              <p className="text-2xl font-bold text-foreground">{formatNumber(agents.reduce((s, a) => s + a.launchCount, 0))}</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Total Downloads</p>
              <p className="text-2xl font-bold text-foreground">{formatNumber(agents.reduce((s, a) => s + a.downloadCount, 0))}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Most Used</p>
              <div className="space-y-1.5">
                {[...agents].sort((a, b) => b.launchCount - a.launchCount).slice(0, 3).map((a) => (
                  <Link key={a.id} to={`/agent/${a.id}`} className="flex items-center justify-between text-xs hover:text-primary">
                    <span className="truncate">{a.name}</span>
                    <span className="text-muted-foreground font-mono shrink-0 ml-2">{formatNumber(a.launchCount)}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Button variant="outline" size="sm" asChild className="w-full gap-1.5">
              <Link to="/grow">
                View Growth Insights <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
