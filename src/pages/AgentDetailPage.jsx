import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import {
  ArrowLeft, Star, Rocket, Download, Heart, BarChart3, Play,
  ExternalLink, Users, Tag, Shield, GitBranch, Clock, Zap,
  ChevronRight, AlertTriangle, CheckCircle2, Lock, Globe,
  FileText, MessageSquare, Bot, Building2, ThumbsUp, ThumbsDown,
  TrendingUp, Bookmark, Award, CheckCheck, LayoutGrid
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { AgentCard } from '@/components/agents/AgentCard'
import { ActionBar } from '@/components/use/ActionBar'
import { useFavorites } from '@/context/FavoritesContext'
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed'
import { getUseData } from '@/data/useData'
import { getAgentById, agents } from '@/data/agents'
import { getEvalData } from '@/data/evaluationData'
import { formatNumber, formatDate, CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/utils'
import { cn } from '@/lib/utils'

const LIFECYCLE_VARIANTS = {
  Production: 'success',
  Beta: 'warning',
  Experimental: 'info',
  Deprecated: 'destructive',
  Preview: 'default',
}

const ACCESS_VARIANTS = {
  Open: 'success',
  Restricted: 'destructive',
  'Request-based': 'warning',
}

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'ratings', label: 'Ratings & Reviews', icon: Star },
  { id: 'capabilities', label: 'Capabilities', icon: Zap },
  { id: 'usecases', label: 'Use Cases', icon: Users },
  { id: 'governance', label: 'Governance', icon: Shield },
]

function StarRating({ rating, size = 'md' }) {
  const cls = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            cls,
            i < Math.floor(rating) ? 'fill-warning text-warning' :
            i < rating ? 'fill-warning/50 text-warning/50' :
            'text-muted-foreground/25'
          )}
        />
      ))}
    </div>
  )
}

function Section({ title, icon: Icon, children, className }) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
          {Icon && <Icon className="h-4 w-4" />}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function DimensionBar({ label, score, color = 'bg-primary' }) {
  const pct = (score / 5) * 100
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold text-foreground">{score.toFixed(1)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpful)
  const [notHelpful, setNotHelpful] = useState(review.notHelpful)
  const [voted, setVoted] = useState(null)

  const handleVote = (type) => {
    if (voted === type) return
    if (type === 'up') {
      setHelpful((n) => n + 1)
      if (voted === 'down') setNotHelpful((n) => n - 1)
    } else {
      setNotHelpful((n) => n + 1)
      if (voted === 'up') setHelpful((n) => n - 1)
    }
    setVoted(type)
  }

  return (
    <div className="p-4 rounded-xl border border-border bg-card/50 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
            {review.reviewerName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-foreground">{review.reviewerName}</span>
              {review.wouldRecommend && (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-success bg-success/10 border border-success/20 rounded-full px-2 py-0.5">
                  <CheckCheck className="h-2.5 w-2.5" />
                  Recommends
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{review.reviewerRole} · {review.reviewerTeam}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <StarRating rating={review.rating} size="sm" />
          <span className="text-[10px] text-muted-foreground">{formatDate(review.date)}</span>
        </div>
      </div>

      {/* Review text */}
      <p className="text-sm text-foreground leading-relaxed">{review.text}</p>

      {/* Helpful */}
      <div className="flex items-center gap-3 pt-1">
        <span className="text-xs text-muted-foreground">Helpful?</span>
        <button
          onClick={() => handleVote('up')}
          className={cn(
            'flex items-center gap-1.5 text-xs rounded-full px-2.5 py-1 border transition-all',
            voted === 'up'
              ? 'bg-success/10 border-success/30 text-success'
              : 'border-border text-muted-foreground hover:border-primary/30 hover:text-foreground'
          )}
        >
          <ThumbsUp className="h-3 w-3" />
          {helpful}
        </button>
        <button
          onClick={() => handleVote('down')}
          className={cn(
            'flex items-center gap-1.5 text-xs rounded-full px-2.5 py-1 border transition-all',
            voted === 'down'
              ? 'bg-destructive/10 border-destructive/30 text-destructive'
              : 'border-border text-muted-foreground hover:border-destructive/30 hover:text-foreground'
          )}
        >
          <ThumbsDown className="h-3 w-3" />
          {notHelpful}
        </button>
      </div>
    </div>
  )
}

function UsageMetricCard({ icon: Icon, label, value, sub, color = 'text-primary' }) {
  return (
    <div className="p-4 rounded-xl border border-border bg-card/60 flex items-center gap-4">
      <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center bg-primary/10 shrink-0', color.replace('text-', 'text-'))}>
        <Icon className={cn('h-5 w-5', color)} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-bold text-foreground leading-tight">{value}</p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </div>
  )
}

export function AgentDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const agent = getAgentById(id)
  const evalData = getEvalData(id)
  const { isFavorited, toggleFavorite } = useFavorites()
  const { markViewed } = useRecentlyViewed()
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (id) markViewed(id)
  }, [id, markViewed])

  if (!agent) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <Bot className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-lg font-semibold">Agent not found</h2>
        <Button variant="outline" asChild>
          <Link to="/discover"><ArrowLeft className="mr-2 h-4 w-4" />Back to Discover</Link>
        </Button>
      </div>
    )
  }

  const relatedAgents = agent.relatedAgentIds
    .map((rid) => agents.find((a) => a.id === rid))
    .filter(Boolean)
    .slice(0, 3)

  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'

  const useData = getUseData(id)

  // Computed ratings breakdown
  const breakdown = evalData?.ratingsBreakdown || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  const totalReviews = Object.values(breakdown).reduce((s, n) => s + n, 0)
  const breakdownPcts = Object.fromEntries(
    Object.entries(breakdown).map(([k, v]) => [k, totalReviews ? Math.round((v / totalReviews) * 100) : 0])
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
        <Link to="/home" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/discover" className="hover:text-foreground transition-colors">Discover</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{agent.name}</span>
      </nav>

      {/* Agent Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card mb-6 p-6 md:p-8">
        <div className="absolute inset-0 bg-hero-gradient opacity-50" />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-brand-primary/5 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-start gap-5">
          {/* Icon */}
          <div className={cn(
            'flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br border text-4xl shadow-card',
            categoryColor
          )}>
            {categoryIcon}
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h1 className="text-2xl font-bold text-foreground">{agent.name}</h1>
              {agent.isNew && <Badge variant="info">NEW</Badge>}
              {agent.isFeatured && (
                <Badge variant="default"><Zap className="h-3 w-3 mr-1" />Featured</Badge>
              )}
              <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]}>
                {agent.lifecycleStatus}
              </Badge>
              <Badge variant={ACCESS_VARIANTS[agent.accessType]}>
                {agent.accessType === 'Open' ? <Globe className="h-3 w-3 mr-1" /> : <Lock className="h-3 w-3 mr-1" />}
                {agent.accessType}
              </Badge>
            </div>

            <p className="text-muted-foreground text-sm mb-3 max-w-2xl leading-relaxed">
              {agent.longDescription}
            </p>

            <div className="flex items-center gap-4 flex-wrap text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                {agent.ownerTeam}
              </div>
              <div className="flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                {agent.category}
              </div>
              <div className="flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5" />
                v{agent.version}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Updated {formatDate(agent.updatedAt)}
              </div>
            </div>
          </div>

          {/* Right: metrics + actions */}
          <div className="flex flex-col gap-3 shrink-0 md:items-end">
            <div className="flex items-center gap-2">
              <StarRating rating={agent.rating} />
              <span className="text-sm font-semibold">{agent.rating}</span>
              <span className="text-xs text-muted-foreground">({agent.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Rocket className="h-3.5 w-3.5 text-primary" />
                <span className="font-medium text-foreground">{formatNumber(agent.launchCount)}</span> launches
              </div>
              <div className="flex items-center gap-1">
                <Download className="h-3.5 w-3.5 text-primary" />
                <span className="font-medium text-foreground">{formatNumber(agent.downloadCount)}</span> downloads
              </div>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <Button variant="brand" size="default" className="gap-2" asChild>
                <Link to={`/agent/${agent.id}/run`}>
                  <Play className="h-4 w-4" />
                  Launch Agent
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => navigate(`/evaluate?compare=${agent.id}`)}
                title="Add to compare"
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-border/50">
          {agent.tags.map((tag) => (
            <Link
              key={tag}
              to={`/discover?tag=${encodeURIComponent(tag)}`}
              className={cn(
                'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border transition-all',
                'bg-primary/8 border-primary/15 text-primary/80',
                'hover:bg-primary/15 hover:border-primary/30 hover:text-primary'
              )}
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Full Action Bar */}
        <div className="relative mt-5 pt-5 border-t border-border/50">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Actions</p>
          <ActionBar agent={agent} variant="compact" />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 border-b border-border mb-6 overflow-x-auto">
        {TABS.map(({ id: tabId, label, icon: Icon }) => (
          <button
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all whitespace-nowrap shrink-0',
              activeTab === tabId
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 space-y-5">
            {/* Usage Signals */}
            {evalData && (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Usage Signals
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  <UsageMetricCard icon={Rocket} label="Total Launches" value={formatNumber(agent.launchCount)} sub="All time" color="text-primary" />
                  <UsageMetricCard icon={Download} label="Downloads" value={formatNumber(agent.downloadCount)} sub="All time" color="text-brand-accent" />
                  <UsageMetricCard icon={Bookmark} label="Saves" value={formatNumber(evalData.saveCount)} sub="Favorited by users" color="text-rose-400" />
                  <UsageMetricCard icon={Users} label="Teams Using" value={evalData.adoptionTeams.length} sub="Across the org" color="text-success" />
                </div>
                {evalData.adoptionTeams.length > 0 && (
                  <div className="p-4 rounded-xl border border-border bg-card/50">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Adopted by</p>
                    <div className="flex flex-wrap gap-2">
                      {evalData.adoptionTeams.map((team) => (
                        <span key={team} className="inline-flex items-center gap-1.5 text-xs rounded-full border border-border bg-muted px-3 py-1 text-foreground">
                          <Building2 className="h-3 w-3 text-muted-foreground" />
                          {team}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Example Prompts */}
            {useData.examplePrompts?.length > 0 && (
              <Section title="Starter Prompts" icon={Zap}>
                <div className="space-y-2">
                  {useData.examplePrompts.slice(0, 3).map((p) => (
                    <div key={p.id} className="p-3 rounded-lg border border-border bg-muted/30">
                      <p className="text-xs font-semibold text-foreground mb-1">{p.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{p.prompt}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Button variant="brand" size="sm" className="gap-1.5" asChild>
                    <Link to={`/agent/${agent.id}/run`}>
                      <Play className="h-3.5 w-3.5" />
                      Try in Run Console
                    </Link>
                  </Button>
                </div>
              </Section>
            )}

            {/* Key Features */}
            <Section title="Key Features" icon={Star}>
              <ul className="space-y-2">
                {agent.keyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </Section>

            {/* Business Value */}
            <Section title="Business Value" icon={BarChart3}>
              <div className="p-4 rounded-lg bg-success/5 border border-success/15">
                <p className="text-sm text-foreground leading-relaxed">{agent.businessValue}</p>
              </div>
            </Section>
          </div>

          {/* Right sidebar */}
          <div className="space-y-5">
            {/* Dimension Scores */}
            {evalData && (
              <Section title="Evaluation Scores" icon={Award}>
                <div className="space-y-4">
                  <DimensionBar label="Business Value" score={evalData.businessValueScore} color="bg-success" />
                  <DimensionBar label="Ease of Use" score={evalData.easeOfUseScore} color="bg-primary" />
                  <DimensionBar label="Reliability" score={evalData.reliabilityScore} color="bg-brand-accent" />
                  <DimensionBar label="Usefulness" score={evalData.usefulnessScore} color="bg-warning" />
                </div>
              </Section>
            )}

            {/* Status & Access */}
            <Section title="Status & Access" icon={Shield}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Lifecycle</span>
                  <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]}>{agent.lifecycleStatus}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Access Type</span>
                  <Badge variant={ACCESS_VARIANTS[agent.accessType]}>{agent.accessType}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Category</span>
                  <span className="text-xs font-medium text-foreground">{agent.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Version</span>
                  <span className="text-xs font-mono font-medium text-foreground">v{agent.version}</span>
                </div>
              </div>
            </Section>

            {/* Owner & Support */}
            <Section title="Owner & Support" icon={Building2}>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Team</p>
                  <p className="text-sm font-medium text-foreground">{agent.ownerTeam}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Contact</p>
                  <a href={`mailto:${agent.ownerContact}`} className="text-sm text-primary hover:underline">
                    {agent.ownerContact}
                  </a>
                </div>
              </div>
            </Section>
          </div>
        </div>
      )}

      {/* Tab: Ratings & Reviews */}
      {activeTab === 'ratings' && (
        <div className="space-y-6">
          {/* Ratings Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Overall + Breakdown */}
            <Card className="lg:col-span-1">
              <CardContent className="pt-6 flex flex-col items-center text-center gap-4">
                <div>
                  <div className="text-6xl font-extrabold text-foreground leading-none mb-2">{agent.rating}</div>
                  <StarRating rating={agent.rating} />
                  <p className="text-sm text-muted-foreground mt-2">{agent.reviewCount} reviews</p>
                </div>
                <Separator className="w-full" />
                <div className="w-full space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-xs w-3 text-muted-foreground text-right">{stars}</span>
                      <Star className="h-3 w-3 text-warning fill-warning shrink-0" />
                      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-warning transition-all"
                          style={{ width: `${breakdownPcts[stars] || 0}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8 text-right">{breakdown[stars] || 0}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Dimension Scores */}
            {evalData ? (
              <Card className="lg:col-span-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                    <Award className="h-4 w-4" />
                    Dimension Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: 'Business Value', score: evalData.businessValueScore, icon: BarChart3, color: 'text-success' },
                      { label: 'Ease of Use', score: evalData.easeOfUseScore, icon: Zap, color: 'text-primary' },
                      { label: 'Reliability', score: evalData.reliabilityScore, icon: CheckCircle2, color: 'text-brand-accent' },
                      { label: 'Usefulness', score: evalData.usefulnessScore, icon: TrendingUp, color: 'text-warning' },
                    ].map(({ label, score, icon: Icon, color }) => (
                      <div key={label} className="p-4 rounded-xl bg-muted/40 border border-border">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className={cn('h-4 w-4', color)} />
                          <span className="text-xs text-muted-foreground">{label}</span>
                        </div>
                        <div className="text-3xl font-bold text-foreground leading-none mb-2">{score.toFixed(1)}</div>
                        <div className="h-1.5 rounded-full bg-border overflow-hidden">
                          <div
                            className={cn('h-full rounded-full', color.replace('text-', 'bg-'))}
                            style={{ width: `${(score / 5) * 100}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1.5">out of 5.0</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="lg:col-span-2 flex items-center justify-center p-8">
                <p className="text-sm text-muted-foreground">Dimension scores not yet available for this agent.</p>
              </Card>
            )}
          </div>

          {/* Reviews */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-foreground">
                Reviews
                {evalData?.reviews && (
                  <span className="ml-2 text-sm font-normal text-muted-foreground">({evalData.reviews.length})</span>
                )}
              </h3>
              <Button variant="outline" size="sm" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Write a Review
              </Button>
            </div>

            {evalData?.reviews?.length > 0 ? (
              <div className="space-y-4">
                {evalData.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-xl">
                No reviews yet. Be the first to review this agent.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Capabilities */}
      {activeTab === 'capabilities' && (
        <div className="space-y-5">
          <Section title="Capabilities" icon={Zap}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {agent.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  {cap}
                </li>
              ))}
            </ul>
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Section title="Inputs" icon={FileText}>
              <div className="space-y-3">
                {agent.inputs.map((input) => (
                  <div key={input.name} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">{input.name}</span>
                      <Badge variant="muted" className="text-[9px] h-4 px-1.5">{input.type}</Badge>
                      {input.required && (
                        <Badge variant="destructive" className="text-[9px] h-4 px-1.5">required</Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{input.description}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Outputs" icon={ExternalLink}>
              <div className="space-y-3">
                {agent.outputs.map((output) => (
                  <div key={output.name} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">{output.name}</span>
                      <Badge variant="muted" className="text-[9px] h-4 px-1.5">{output.type}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{output.description}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <Section title="Supported Systems" icon={GitBranch}>
            <div className="flex flex-wrap gap-2">
              {agent.supportedSystems.map((sys) => (
                <span
                  key={sys}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  {sys}
                </span>
              ))}
            </div>
          </Section>
        </div>
      )}

      {/* Tab: Use Cases */}
      {activeTab === 'usecases' && (
        <div className="space-y-5">
          <Section title="Use Cases" icon={Users}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {agent.useCases.map((uc) => (
                <div key={uc} className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                  {uc}
                </div>
              ))}
            </div>
          </Section>

          <Section title="Business Value" icon={BarChart3}>
            <div className="p-4 rounded-lg bg-success/5 border border-success/15">
              <p className="text-sm text-foreground leading-relaxed">{agent.businessValue}</p>
            </div>
          </Section>

          {evalData && (
            <Section title="Teams Already Using This Agent" icon={Building2}>
              <div className="flex flex-wrap gap-2">
                {evalData.adoptionTeams.map((team) => (
                  <span key={team} className="inline-flex items-center gap-1.5 text-sm rounded-full border border-border bg-muted px-3 py-1.5 text-foreground">
                    <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                    {team}
                  </span>
                ))}
              </div>
            </Section>
          )}
        </div>
      )}

      {/* Tab: Governance */}
      {activeTab === 'governance' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 space-y-5">
            <Section title="Security & Compliance" icon={Lock}>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Security Notes</p>
                  <div className="p-3 rounded-lg bg-muted/50 border border-border">
                    <p className="text-sm text-foreground leading-relaxed">{agent.securityNotes}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Compliance</p>
                  <div className="p-3 rounded-lg bg-muted/50 border border-border">
                    <p className="text-sm text-foreground leading-relaxed">{agent.complianceNotes}</p>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="Limitations & Guardrails" icon={AlertTriangle}>
              <ul className="space-y-2">
                {agent.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <AlertTriangle className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
                    {lim}
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <div className="space-y-5">
            <Section title="Owner & Support" icon={Building2}>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Team</p>
                  <p className="text-sm font-medium text-foreground">{agent.ownerTeam}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Contact</p>
                  <a href={`mailto:${agent.ownerContact}`} className="text-sm text-primary hover:underline">
                    {agent.ownerContact}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Business Function</p>
                  <p className="text-sm font-medium text-foreground">{agent.businessFunction}</p>
                </div>
              </div>
            </Section>

            <Section title="Version History" icon={GitBranch}>
              <div className="space-y-3">
                {agent.versions.map((v, i) => (
                  <div key={v.version} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={cn(
                        'h-2 w-2 rounded-full shrink-0 mt-1',
                        i === 0 ? 'bg-primary' : 'bg-border'
                      )} />
                      {i < agent.versions.length - 1 && (
                        <div className="w-px flex-1 bg-border mt-1" />
                      )}
                    </div>
                    <div className="pb-3">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-mono font-semibold text-foreground">v{v.version}</span>
                        <span className="text-[10px] text-muted-foreground">{formatDate(v.date)}</span>
                        {i === 0 && <Badge variant="default" className="text-[9px] h-4 px-1.5">Latest</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground">{v.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      )}

      {/* Related Agents */}
      {relatedAgents.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Related Agents</h2>
            <Button variant="ghost" size="sm" className="text-primary gap-1.5" asChild>
              <Link to="/discover">
                Discover more <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
