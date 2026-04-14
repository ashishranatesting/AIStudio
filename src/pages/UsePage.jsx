import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Play, Clock, Sparkles, Download, FileText, Shield, Zap, ChevronRight,
  Bot, Heart, Copy, CheckCircle2, Rocket, Wand2, Package, BookOpen,
  FlaskConical, Terminal
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/layout/PageHeader'
import { MetricCard } from '@/components/common/MetricCard'
import { agents } from '@/data/agents'
import { useData, getUseData } from '@/data/useData'
import { useRecentlyRun } from '@/hooks/useRecentlyRun'
import { useFavorites } from '@/context/FavoritesContext'
import {
  RequestAccessDialog,
  DownloadConfigDialog,
  DownloadPromptPackDialog,
  DemoLaunchDialog,
} from '@/components/use/ActionDialogs'
import { CATEGORY_ICONS, CATEGORY_COLORS, formatNumber } from '@/lib/utils'
import { cn } from '@/lib/utils'

const LIFECYCLE_VARIANTS = {
  Production: 'success',
  Beta: 'warning',
  Experimental: 'info',
}

function SectionHeader({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-4 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-foreground leading-tight truncate">{title}</h2>
          {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

function QuickLaunchCard({ agent, onRun }) {
  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  return (
    <div className="p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-card-hover transition-all group">
      <div className="flex items-start gap-3 mb-3">
        <div className={cn(
          'h-11 w-11 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xl shrink-0',
          categoryColor
        )}>
          {categoryIcon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <p className="text-sm font-semibold text-foreground truncate">{agent.name}</p>
            <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus] || 'default'} className="text-[9px] shrink-0">
              {agent.lifecycleStatus}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2">{agent.shortDescription}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild variant="brand" size="sm" className="flex-1 gap-1.5">
          <Link to={`/agent/${agent.id}/run`}>
            <Play className="h-3.5 w-3.5" />
            Run
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="gap-1.5">
          <Link to={`/agent/${agent.id}`}>
            Details
          </Link>
        </Button>
      </div>
    </div>
  )
}

function PromptCard({ agent, prompt }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(prompt.prompt) } catch {}
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <Wand2 className="h-3.5 w-3.5 text-brand-accent shrink-0" />
          <p className="text-xs font-semibold text-foreground truncate">{prompt.title}</p>
        </div>
        <button
          onClick={handleCopy}
          className={cn(
            'inline-flex items-center gap-1 text-[10px] font-medium rounded px-1.5 py-0.5 border transition-all shrink-0',
            copied
              ? 'bg-success/10 border-success/30 text-success'
              : 'border-border text-muted-foreground hover:text-foreground'
          )}
        >
          {copied ? <CheckCircle2 className="h-2.5 w-2.5" /> : <Copy className="h-2.5 w-2.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="text-[11px] text-muted-foreground line-clamp-3 mb-3 leading-relaxed">{prompt.prompt}</p>
      <Link
        to={`/agent/${agent.id}/run`}
        className="text-[10px] font-medium text-primary hover:underline inline-flex items-center gap-1"
      >
        Try with {agent.name}
        <ChevronRight className="h-2.5 w-2.5" />
      </Link>
    </div>
  )
}

function AssetCard({ agent, asset, onDownload }) {
  return (
    <div className="p-3 rounded-xl border border-border bg-card flex items-center gap-3 hover:border-primary/20 transition-all">
      <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Package className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-foreground truncate">{asset.name}</p>
        <p className="text-[10px] text-muted-foreground truncate">
          {agent.name} · {asset.size}
        </p>
      </div>
      <Button variant="outline" size="sm" className="gap-1 shrink-0 h-7 text-[10px]" onClick={onDownload}>
        <Download className="h-3 w-3" />
        Get
      </Button>
    </div>
  )
}

function DocShortcutCard({ doc, agent }) {
  return (
    <a
      href={doc.url}
      className="p-3 rounded-xl border border-border bg-card flex items-center gap-3 hover:border-primary/30 hover:bg-muted/20 transition-all group"
    >
      <div className="h-9 w-9 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
        <BookOpen className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-foreground truncate">{doc.label}</p>
        <p className="text-[10px] text-muted-foreground truncate">{agent.name} · {doc.type}</p>
      </div>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
    </a>
  )
}

export function UsePage() {
  const { recentlyRun } = useRecentlyRun()
  const { favorites } = useFavorites()
  const [configAgent, setConfigAgent] = useState(null)
  const [accessAgent, setAccessAgent] = useState(null)
  const [demoAgent, setDemoAgent] = useState(null)

  // Recently run agents
  const recentAgents = useMemo(
    () =>
      recentlyRun
        .map((entry) => agents.find((a) => a.id === entry.id))
        .filter(Boolean)
        .slice(0, 4),
    [recentlyRun]
  )

  // Quick launch — favorites first, then most-used production
  const quickLaunch = useMemo(() => {
    const favAgents = [...favorites]
      .map((id) => agents.find((a) => a.id === id))
      .filter(Boolean)
    const mostUsed = agents
      .filter((a) => a.isMostUsed && a.lifecycleStatus === 'Production' && !favAgents.includes(a))
      .slice(0, 6)
    return [...favAgents, ...mostUsed].slice(0, 6)
  }, [favorites])

  // Prompt library — sample 6 prompts from different agents
  const promptLibrary = useMemo(() => {
    const picks = []
    for (const agent of agents) {
      const ud = getUseData(agent.id)
      if (ud?.examplePrompts?.[0]) {
        picks.push({ agent, prompt: ud.examplePrompts[0] })
      }
      if (picks.length >= 6) break
    }
    return picks
  }, [])

  // Downloadable assets — first asset from first 6 agents
  const downloadableAssets = useMemo(() => {
    const picks = []
    for (const agent of agents) {
      const ud = getUseData(agent.id)
      if (ud?.downloadableAssets?.[0]) {
        picks.push({ agent, asset: ud.downloadableAssets[0] })
      }
      if (picks.length >= 6) break
    }
    return picks
  }, [])

  // Documentation shortcuts
  const docShortcuts = useMemo(() => {
    const picks = []
    for (const agent of agents) {
      const ud = getUseData(agent.id)
      if (ud?.documentationLinks?.[0]) {
        picks.push({ agent, doc: ud.documentationLinks[0] })
      }
      if (picks.length >= 6) break
    }
    return picks
  }, [])

  // Agents requiring access request
  const requireAccess = useMemo(
    () =>
      agents
        .filter((a) => {
          const ud = getUseData(a.id)
          return ud.requiresAccessRequest || a.accessType === 'Restricted' || a.accessType === 'Request-based'
        })
        .slice(0, 4),
    []
  )

  // Recommended ready-to-use = Production + Open access
  const recommended = useMemo(
    () =>
      agents
        .filter((a) => a.lifecycleStatus === 'Production' && a.accessType === 'Open' && a.isRecommended)
        .slice(0, 6),
    []
  )

  const activeConfigUseData = configAgent ? getUseData(configAgent.id) : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Use & Action Hub' }]}
        icon={Play}
        kicker="Action Center"
        title="Use & Action Hub"
        description="Your operational center for running agents, accessing assets, and managing day-to-day workflows. Everything you need to put AI agents to work."
      />

      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <MetricCard
          icon={Rocket}
          label="Launched Today"
          value="1,248"
          sub="Across the platform"
        />
        <MetricCard
          icon={CheckCircle2}
          label="Ready to Use"
          value={agents.filter((a) => a.lifecycleStatus === 'Production' && a.accessType === 'Open').length}
          sub="Production · Open access"
          color="text-success"
        />
        <MetricCard
          icon={Sparkles}
          label="Starter Prompts"
          value={Object.values(useData).reduce((s, d) => s + (d.examplePrompts?.length || 0), 0)}
          sub="Across all agents"
          color="text-brand-accent"
        />
        <MetricCard
          icon={Shield}
          label="Require Access"
          value={requireAccess.length}
          sub="Restricted agents"
          color="text-warning"
        />
      </div>

      {/* Recently Run */}
      <section className="mb-8">
        <SectionHeader
          icon={Clock}
          title="Recently Run"
          subtitle="Pick up where you left off"
          action={
            recentAgents.length > 0 && (
              <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
                <Link to="/discover">Run another<ChevronRight className="h-3.5 w-3.5" /></Link>
              </Button>
            )
          }
        />
        {recentAgents.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <Terminal className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium text-foreground mb-1">No recent runs yet</p>
              <p className="text-xs text-muted-foreground mb-4">Launch your first agent to see it here.</p>
              <Button variant="brand" size="sm" asChild>
                <Link to="/discover">Browse Agents</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {recentAgents.map((agent) => (
              <QuickLaunchCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </section>

      {/* Quick Launch */}
      <section className="mb-8">
        <SectionHeader
          icon={Zap}
          title="Quick Launch"
          subtitle="Your favorite and most-used agents"
        />
        {quickLaunch.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Favorite agents from the Discover page to pin them here.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {quickLaunch.map((agent) => (
              <QuickLaunchCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </section>

      {/* Prompt Library */}
      <section className="mb-8">
        <SectionHeader
          icon={Sparkles}
          title="Prompt Library"
          subtitle="Curated starter prompts from across the catalog"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {promptLibrary.map(({ agent, prompt }) => (
            <PromptCard key={`${agent.id}-${prompt.id}`} agent={agent} prompt={prompt} />
          ))}
        </div>
      </section>

      {/* Two-column: Downloadable Assets + Documentation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <section>
          <SectionHeader
            icon={Download}
            title="Downloadable Assets"
            subtitle="Configs, templates, and prompt packs"
          />
          <div className="space-y-2">
            {downloadableAssets.map(({ agent, asset }) => (
              <AssetCard
                key={`${agent.id}-${asset.name}`}
                agent={agent}
                asset={asset}
                onDownload={() => setConfigAgent(agent)}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            icon={BookOpen}
            title="Documentation Shortcuts"
            subtitle="Jump straight to setup guides and references"
          />
          <div className="space-y-2">
            {docShortcuts.map(({ agent, doc }) => (
              <DocShortcutCard key={`${agent.id}-${doc.label}`} agent={agent} doc={doc} />
            ))}
          </div>
        </section>
      </div>

      {/* Agents Requiring Access */}
      {requireAccess.length > 0 && (
        <section className="mb-8">
          <SectionHeader
            icon={Shield}
            title="Agents Requiring Access"
            subtitle="Restricted agents — request access from their owner teams"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {requireAccess.map((agent) => (
              <div key={agent.id} className="p-4 rounded-xl border border-warning/20 bg-warning/5 hover:border-warning/40 transition-all">
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn(
                    'h-10 w-10 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xl shrink-0',
                    CATEGORY_COLORS[agent.category] || ''
                  )}>
                    {CATEGORY_ICONS[agent.category] || '🤖'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground truncate">{agent.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{agent.ownerTeam}</p>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3">{agent.shortDescription}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAccessAgent(agent)}
                  className="w-full gap-1.5 border-warning/30 text-warning hover:bg-warning/10"
                >
                  <Shield className="h-3.5 w-3.5" />
                  Request Access
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommended Ready-to-Use */}
      <section className="mb-8">
        <SectionHeader
          icon={CheckCircle2}
          title="Recommended Ready-to-Use"
          subtitle="Production agents you can launch right now"
          action={
            <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
              <Link to="/discover">View all<ChevronRight className="h-3.5 w-3.5" /></Link>
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {recommended.map((agent) => (
            <QuickLaunchCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      {/* Dialogs */}
      <RequestAccessDialog
        open={Boolean(accessAgent)}
        onOpenChange={(open) => !open && setAccessAgent(null)}
        agent={accessAgent}
      />
      <DownloadConfigDialog
        open={Boolean(configAgent)}
        onOpenChange={(open) => !open && setConfigAgent(null)}
        agent={configAgent}
        useData={activeConfigUseData || { configPackageName: '', downloadableAssets: [] }}
      />
      <DemoLaunchDialog
        open={Boolean(demoAgent)}
        onOpenChange={(open) => !open && setDemoAgent(null)}
        agent={demoAgent}
        mode="demo"
      />
    </div>
  )
}
