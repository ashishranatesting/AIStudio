import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp, Star, Rocket, Download, Sparkles, Users, ChevronRight,
  Trophy, Zap, Award, ArrowRight, Building2, Clock, Activity
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/layout/PageHeader'
import { MetricCard } from '@/components/common/MetricCard'
import { AgentCard } from '@/components/agents/AgentCard'
import { agents, getAgentById } from '@/data/agents'
import {
  growthMetrics,
  teamAdoption,
  growthCollections,
  successHighlights,
} from '@/data/governanceData'
import { getEvalData } from '@/data/evaluationData'
import { formatNumber, CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/utils'
import { cn } from '@/lib/utils'

const TREND_COLOR = {
  up: 'text-success',
  down: 'text-destructive',
  stable: 'text-muted-foreground',
}

function CollectionSection({ collection }) {
  const items = collection.getAgents()
  return (
    <section className="mb-8">
      <div className="flex items-end justify-between mb-4 gap-3">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            {collection.label}
          </h2>
          <p className="text-xs text-muted-foreground">{collection.description}</p>
        </div>
        <Button variant="ghost" size="sm" className="gap-1 text-primary shrink-0" asChild>
          <Link to="/discover">See all <ArrowRight className="h-3.5 w-3.5" /></Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.slice(0, 6).map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </section>
  )
}

function TeamRow({ team, maxLaunches }) {
  const TrendIcon = TrendingUp
  const pct = (team.launches / maxLaunches) * 100
  return (
    <div className="grid grid-cols-12 gap-3 items-center py-2.5 px-3 rounded-lg hover:bg-muted/30 transition-colors">
      <div className="col-span-5 md:col-span-4 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <Building2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="text-xs font-semibold text-foreground truncate">{team.team}</span>
        </div>
      </div>
      <div className="col-span-2 md:col-span-2">
        <span className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{team.agentsUsing}</span> agents
        </span>
      </div>
      <div className="col-span-4 md:col-span-5">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-[10px] text-muted-foreground font-mono shrink-0 w-14 text-right">
            {formatNumber(team.launches)}
          </span>
        </div>
      </div>
      <div className="col-span-1 flex justify-end">
        <TrendIcon className={cn('h-3 w-3', TREND_COLOR[team.trend])} />
      </div>
    </div>
  )
}

function SuccessCard({ story }) {
  const agent = getAgentById(story.agentId)
  if (!agent) return null
  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  return (
    <Card className="overflow-hidden hover:shadow-card-hover transition-all">
      <CardContent className="p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className={cn(
            'h-12 w-12 rounded-xl bg-gradient-to-br border flex items-center justify-center text-2xl shrink-0',
            categoryColor
          )}>
            {categoryIcon}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">{story.team}</p>
            <Link to={`/agent/${agent.id}`} className="text-sm font-semibold text-foreground hover:text-primary truncate block">
              {agent.name}
            </Link>
          </div>
          <Trophy className="h-4 w-4 text-warning shrink-0" />
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">{story.headline}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">{story.story}</p>

        <div className="grid grid-cols-2 gap-2">
          {story.metrics.map((m) => (
            <div key={m.label} className="p-2.5 rounded-lg bg-muted/40 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</p>
              <p className="text-base font-bold text-foreground">{m.value}</p>
              <p className="text-[10px] text-muted-foreground">{m.sub}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function GrowPage() {
  const topRated = useMemo(() => [...agents].sort((a, b) => b.rating - a.rating).slice(0, 5), [])
  const mostLaunched = useMemo(() => [...agents].sort((a, b) => b.launchCount - a.launchCount).slice(0, 5), [])
  const mostDownloaded = useMemo(() => [...agents].sort((a, b) => b.downloadCount - a.downloadCount).slice(0, 5), [])

  const maxLaunches = Math.max(...teamAdoption.map((t) => t.launches))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Grow' }]}
        icon={TrendingUp}
        iconColor="text-success"
        kicker="Growth & Adoption"
        title="Grow & Adoption"
        description="Track adoption across the organization, discover fastest-growing agents, and celebrate real business outcomes."
        actions={
          <Button variant="outline" size="sm" asChild className="gap-1.5">
            <Link to="/govern">
              Governance <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        }
      />

      {/* Growth Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <MetricCard
          icon={Rocket}
          label="Monthly Launches"
          value={formatNumber(growthMetrics.totalLaunches)}
          change={growthMetrics.totalLaunchesChange}
          color="text-primary"
        />
        <MetricCard
          icon={Users}
          label="Active Users"
          value={formatNumber(growthMetrics.totalUsers)}
          change={growthMetrics.totalUsersChange}
          color="text-brand-accent"
        />
        <MetricCard
          icon={Building2}
          label="Teams Adopting"
          value={growthMetrics.totalTeamsAdopting}
          change={growthMetrics.totalTeamsChange}
          color="text-success"
        />
        <MetricCard
          icon={Clock}
          label="Hours Saved / Week"
          value={`${formatNumber(growthMetrics.hoursSavedPerWeek)}+`}
          change="Est. across all teams"
          color="text-warning"
        />
      </div>

      {/* Leaderboards row */}
      <section className="mb-8">
        <h2 className="text-base font-bold text-foreground mb-4">Adoption Leaderboards</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Top Rated */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                <Star className="h-3.5 w-3.5 text-warning" />
                Top Rated
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {topRated.map((agent, i) => (
                <Link
                  key={agent.id}
                  to={`/agent/${agent.id}`}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors group"
                >
                  <span className={cn(
                    'h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0',
                    i === 0 ? 'bg-warning text-black' : 'bg-muted text-muted-foreground'
                  )}>
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-foreground truncate flex-1 group-hover:text-primary transition-colors">
                    {agent.name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-warning shrink-0">{agent.rating}</span>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Most Launched */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                <Rocket className="h-3.5 w-3.5 text-primary" />
                Most Launched
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {mostLaunched.map((agent, i) => (
                <Link
                  key={agent.id}
                  to={`/agent/${agent.id}`}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors group"
                >
                  <span className={cn(
                    'h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0',
                    i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}>
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-foreground truncate flex-1 group-hover:text-primary transition-colors">
                    {agent.name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-primary shrink-0">
                    {formatNumber(agent.launchCount)}
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Most Downloaded */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                <Download className="h-3.5 w-3.5 text-success" />
                Most Downloaded
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {mostDownloaded.map((agent, i) => (
                <Link
                  key={agent.id}
                  to={`/agent/${agent.id}`}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors group"
                >
                  <span className={cn(
                    'h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0',
                    i === 0 ? 'bg-success text-white' : 'bg-muted text-muted-foreground'
                  )}>
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-foreground truncate flex-1 group-hover:text-primary transition-colors">
                    {agent.name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-success shrink-0">
                    {formatNumber(agent.downloadCount)}
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Team Adoption */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Team Adoption
            </h2>
            <p className="text-xs text-muted-foreground">How each team is using the platform</p>
          </div>
        </div>
        <Card>
          <CardContent className="p-3">
            <div className="hidden md:grid grid-cols-12 gap-3 px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              <div className="col-span-4">Team</div>
              <div className="col-span-2">Agents In Use</div>
              <div className="col-span-5">Monthly Launches</div>
              <div className="col-span-1 text-right">Trend</div>
            </div>
            <div className="space-y-0.5">
              {teamAdoption.map((team) => (
                <TeamRow key={team.team} team={team} maxLaunches={maxLaunches} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Success Highlights */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Trophy className="h-4 w-4 text-warning" />
              Success Highlights
            </h2>
            <p className="text-xs text-muted-foreground">Real business outcomes from teams using the platform</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {successHighlights.map((story) => (
            <SuccessCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* Collections */}
      {growthCollections.map((collection) => (
        <CollectionSection key={collection.id} collection={collection} />
      ))}
    </div>
  )
}
