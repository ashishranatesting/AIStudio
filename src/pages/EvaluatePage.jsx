import { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, X, Plus, Star, Rocket, Download, Heart, Building2,
  Tag, Shield, GitBranch, Clock, BarChart3, CheckCircle2, AlertTriangle,
  Search, Bot, ChevronRight, Award, Zap, Globe, Lock, TrendingUp, Bookmark, Users
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/components/layout/PageHeader'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { agents, getAgentById } from '@/data/agents'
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

const MAX_COMPARE = 4

function StarRating({ rating, size = 'sm' }) {
  const cls = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            cls,
            i < Math.floor(rating) ? 'fill-warning text-warning' : 'text-muted-foreground/25'
          )}
        />
      ))}
    </div>
  )
}

function DimensionCell({ score }) {
  if (score == null) return <span className="text-xs text-muted-foreground">—</span>
  const pct = (score / 5) * 100
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-foreground">{score.toFixed(1)}</span>
        <span className="text-[10px] text-muted-foreground">/ 5</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function AgentColumnHeader({ agent, onRemove }) {
  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  return (
    <div className="relative p-4 border-b border-border">
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 h-6 w-6 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-colors"
        title="Remove from comparison"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <div className={cn(
        'h-12 w-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br border mb-3',
        categoryColor
      )}>
        {categoryIcon}
      </div>
      <Link
        to={`/agent/${agent.id}`}
        className="text-sm font-bold text-foreground hover:text-primary transition-colors line-clamp-2 mb-1 block"
      >
        {agent.name}
      </Link>
      <p className="text-xs text-muted-foreground line-clamp-2">{agent.shortDescription}</p>
    </div>
  )
}

function AgentPickerDialog({ open, onOpenChange, excludeIds, onPick }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const available = agents.filter((a) => !excludeIds.includes(a.id))
    if (!query.trim()) return available
    const q = query.toLowerCase()
    return available.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.ownerTeam.toLowerCase().includes(q) ||
        a.tags.some((t) => t.includes(q))
    )
  }, [query, excludeIds])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b border-border">
          <DialogTitle className="text-base">Add agent to comparison</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agents by name, category, team..."
            className="border-0 bg-transparent shadow-none focus-visible:ring-0 text-sm h-auto py-0"
          />
        </div>
        <div className="max-h-[400px] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">No agents match your search.</div>
          )}
          {filtered.map((agent) => (
            <button
              key={agent.id}
              onClick={() => {
                onPick(agent.id)
                setQuery('')
                onOpenChange(false)
              }}
              className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-muted transition-colors group"
            >
              <div className="h-9 w-9 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-lg">
                {CATEGORY_ICONS[agent.category] || '🤖'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{agent.name}</p>
                <p className="text-xs text-muted-foreground truncate">{agent.category} · {agent.ownerTeam}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-3 w-3 fill-warning text-warning" />
                <span className="text-xs font-medium text-foreground">{agent.rating}</span>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function EmptyCompareState({ onAddClick }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
        <BarChart3 className="h-8 w-8" />
      </div>
      <h2 className="text-xl font-bold text-foreground mb-2">Start comparing agents</h2>
      <p className="text-sm text-muted-foreground max-w-md mb-6">
        Select 2 to {MAX_COMPARE} agents to see a side-by-side comparison of capabilities, ratings, usage, and governance attributes.
      </p>
      <div className="flex items-center gap-2">
        <Button variant="brand" onClick={onAddClick} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Agent to Compare
        </Button>
        <Button variant="outline" asChild>
          <Link to="/discover">Browse Discover</Link>
        </Button>
      </div>
    </div>
  )
}

// Row component for comparison
function CompareRow({ label, icon: Icon, children, alt = false }) {
  return (
    <div className={cn(
      'grid border-b border-border',
      alt && 'bg-muted/20'
    )} style={{ gridTemplateColumns: 'minmax(180px, 200px) 1fr' }}>
      <div className="px-4 py-3 flex items-start gap-2 border-r border-border">
        {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />}
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
      </div>
      <div>{children}</div>
    </div>
  )
}

function CellGrid({ columnCount, children }) {
  return (
    <div className="grid h-full" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(220px, 1fr))` }}>
      {children}
    </div>
  )
}

function Cell({ children, className }) {
  return (
    <div className={cn('px-4 py-3 border-r border-border last:border-r-0 text-sm text-foreground', className)}>
      {children}
    </div>
  )
}

export function EvaluatePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [pickerOpen, setPickerOpen] = useState(false)

  // Parse compare list from URL
  const compareIds = useMemo(() => {
    const raw = searchParams.get('compare')
    if (!raw) return []
    return raw.split(',').filter(Boolean).slice(0, MAX_COMPARE)
  }, [searchParams])

  const compareAgents = useMemo(
    () => compareIds.map(getAgentById).filter(Boolean),
    [compareIds]
  )

  const updateCompareIds = (ids) => {
    if (ids.length === 0) {
      setSearchParams({})
    } else {
      setSearchParams({ compare: ids.join(',') })
    }
  }

  const handleRemove = (id) => {
    updateCompareIds(compareIds.filter((cid) => cid !== id))
  }

  const handleAdd = (id) => {
    if (compareIds.includes(id)) return
    if (compareIds.length >= MAX_COMPARE) return
    updateCompareIds([...compareIds, id])
  }

  const handleClear = () => updateCompareIds([])

  const canAdd = compareAgents.length < MAX_COMPARE
  const columnCount = compareAgents.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[
          { label: 'Discover', href: '/discover' },
          { label: 'Evaluate' },
        ]}
        icon={BarChart3}
        kicker="Decision Support"
        title="Evaluate & Compare"
        description={`Side-by-side comparison of up to ${MAX_COMPARE} agents across ratings, usage, capabilities, and governance attributes.`}
        actions={
          compareAgents.length > 0 && (
            <>
              <Button variant="outline" size="sm" onClick={handleClear} className="gap-1.5">
                <X className="h-3.5 w-3.5" />
                Clear
              </Button>
              <Button
                variant="brand"
                size="sm"
                disabled={!canAdd}
                onClick={() => setPickerOpen(true)}
                className="gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Agent
              </Button>
            </>
          )
        }
      />

      {compareAgents.length === 0 ? (
        <Card>
          <EmptyCompareState onAddClick={() => setPickerOpen(true)} />
        </Card>
      ) : (
        <>
          {/* Selection summary pills */}
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <span className="text-xs text-muted-foreground">Comparing:</span>
            {compareAgents.map((a) => (
              <span key={a.id} className="inline-flex items-center gap-1.5 text-xs rounded-full border border-primary/20 bg-primary/10 text-primary px-2.5 py-1">
                {a.name}
                <button onClick={() => handleRemove(a.id)} className="hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <span className="text-xs text-muted-foreground ml-1">{compareAgents.length} / {MAX_COMPARE}</span>
          </div>

          {/* Compare table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <div style={{ minWidth: `${200 + columnCount * 240}px` }}>
                {/* Header row with agents */}
                <div className="grid border-b border-border sticky top-0 bg-card z-10" style={{ gridTemplateColumns: 'minmax(180px, 200px) 1fr' }}>
                  <div className="px-4 py-3 border-r border-border">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Agent</span>
                  </div>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <div key={agent.id} className="border-r border-border last:border-r-0">
                        <AgentColumnHeader agent={agent} onRemove={() => handleRemove(agent.id)} />
                      </div>
                    ))}
                  </CellGrid>
                </div>

                {/* Category */}
                <CompareRow label="Category" icon={Tag}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <span className="text-sm">{agent.category}</span>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Owner Team */}
                <CompareRow label="Owner Team" icon={Building2} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>{agent.ownerTeam}</Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Lifecycle */}
                <CompareRow label="Lifecycle" icon={Shield}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]}>
                          {agent.lifecycleStatus}
                        </Badge>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Access Type */}
                <CompareRow label="Access Type" icon={Lock} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <Badge variant={ACCESS_VARIANTS[agent.accessType]}>
                          {agent.accessType === 'Open' ? <Globe className="h-3 w-3 mr-1" /> : <Lock className="h-3 w-3 mr-1" />}
                          {agent.accessType}
                        </Badge>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Overall Rating */}
                <CompareRow label="Overall Rating" icon={Star}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-foreground">{agent.rating}</span>
                          <StarRating rating={agent.rating} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{agent.reviewCount} reviews</p>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Dimension Scores */}
                <CompareRow label="Business Value" icon={Award} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <DimensionCell score={getEvalData(agent.id)?.businessValueScore} />
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>
                <CompareRow label="Ease of Use" icon={Zap}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <DimensionCell score={getEvalData(agent.id)?.easeOfUseScore} />
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>
                <CompareRow label="Reliability" icon={CheckCircle2} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <DimensionCell score={getEvalData(agent.id)?.reliabilityScore} />
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>
                <CompareRow label="Usefulness" icon={TrendingUp}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <DimensionCell score={getEvalData(agent.id)?.usefulnessScore} />
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Launches */}
                <CompareRow label="Launches" icon={Rocket} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <span className="text-base font-semibold text-foreground">{formatNumber(agent.launchCount)}</span>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Downloads */}
                <CompareRow label="Downloads" icon={Download}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <span className="text-base font-semibold text-foreground">{formatNumber(agent.downloadCount)}</span>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Saves */}
                <CompareRow label="Saves" icon={Bookmark} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => {
                      const ev = getEvalData(agent.id)
                      return (
                        <Cell key={agent.id}>
                          <span className="text-base font-semibold text-foreground">
                            {ev ? formatNumber(ev.saveCount) : '—'}
                          </span>
                        </Cell>
                      )
                    })}
                  </CellGrid>
                </CompareRow>

                {/* Adoption Teams */}
                <CompareRow label="Adoption" icon={Users}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => {
                      const ev = getEvalData(agent.id)
                      return (
                        <Cell key={agent.id}>
                          {ev ? (
                            <div>
                              <p className="text-sm font-semibold text-foreground mb-1">
                                {ev.adoptionTeams.length} teams
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {ev.adoptionTeams.slice(0, 3).map((team) => (
                                  <span key={team} className="inline-flex text-[10px] rounded-full border border-border bg-muted px-1.5 py-0.5 text-muted-foreground">
                                    {team}
                                  </span>
                                ))}
                                {ev.adoptionTeams.length > 3 && (
                                  <span className="text-[10px] text-muted-foreground">+{ev.adoptionTeams.length - 3}</span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </Cell>
                      )
                    })}
                  </CellGrid>
                </CompareRow>

                {/* Supported Systems */}
                <CompareRow label="Supported Systems" icon={GitBranch} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <div className="flex flex-wrap gap-1">
                          {agent.supportedSystems.slice(0, 5).map((sys) => (
                            <span key={sys} className="inline-flex text-[10px] rounded border border-border bg-muted px-1.5 py-0.5 text-foreground">
                              {sys}
                            </span>
                          ))}
                          {agent.supportedSystems.length > 5 && (
                            <span className="text-[10px] text-muted-foreground">+{agent.supportedSystems.length - 5}</span>
                          )}
                        </div>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Inputs */}
                <CompareRow label="Inputs">
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <ul className="space-y-1">
                          {agent.inputs.slice(0, 3).map((input) => (
                            <li key={input.name} className="text-xs">
                              <span className="font-medium text-foreground">{input.name}</span>
                              <span className="text-muted-foreground"> · {input.type}</span>
                            </li>
                          ))}
                          {agent.inputs.length > 3 && (
                            <li className="text-[10px] text-muted-foreground">+{agent.inputs.length - 3} more</li>
                          )}
                        </ul>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Outputs */}
                <CompareRow label="Outputs" alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <ul className="space-y-1">
                          {agent.outputs.slice(0, 3).map((output) => (
                            <li key={output.name} className="text-xs">
                              <span className="font-medium text-foreground">{output.name}</span>
                              <span className="text-muted-foreground"> · {output.type}</span>
                            </li>
                          ))}
                        </ul>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Business Value */}
                <CompareRow label="Business Value" icon={BarChart3}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
                          {agent.businessValue}
                        </p>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Limitations */}
                <CompareRow label="Limitations" icon={AlertTriangle} alt>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <ul className="space-y-1">
                          {agent.limitations.slice(0, 3).map((lim) => (
                            <li key={lim} className="text-xs text-muted-foreground flex items-start gap-1">
                              <AlertTriangle className="h-2.5 w-2.5 text-warning shrink-0 mt-1" />
                              <span className="line-clamp-2">{lim}</span>
                            </li>
                          ))}
                        </ul>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Last Updated */}
                <CompareRow label="Last Updated" icon={Clock}>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <div>
                          <p className="text-sm font-medium text-foreground">{formatDate(agent.updatedAt)}</p>
                          <p className="text-[10px] text-muted-foreground font-mono">v{agent.version}</p>
                        </div>
                      </Cell>
                    ))}
                  </CellGrid>
                </CompareRow>

                {/* Actions row */}
                <div className="grid" style={{ gridTemplateColumns: 'minmax(180px, 200px) 1fr' }}>
                  <div className="px-4 py-3 border-r border-border">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</span>
                  </div>
                  <CellGrid columnCount={columnCount}>
                    {compareAgents.map((agent) => (
                      <Cell key={agent.id}>
                        <div className="flex items-center gap-2">
                          <Button variant="brand" size="sm" asChild>
                            <Link to={`/agent/${agent.id}`}>View Details</Link>
                          </Button>
                        </div>
                      </Cell>
                    ))}
                  </CellGrid>
                </div>
              </div>
            </div>
          </Card>

          {/* Add slot below if canAdd */}
          {canAdd && (
            <div className="mt-4">
              <button
                onClick={() => setPickerOpen(true)}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-muted/30 transition-all"
              >
                <Plus className="h-4 w-4" />
                Add another agent ({compareAgents.length} / {MAX_COMPARE})
              </button>
            </div>
          )}
        </>
      )}

      <AgentPickerDialog
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        excludeIds={compareIds}
        onPick={handleAdd}
      />
    </div>
  )
}
