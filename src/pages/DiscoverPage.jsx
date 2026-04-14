import { useState, useMemo, useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search, SlidersHorizontal, Grid3X3, List, X, ChevronRight,
  Sparkles, Bot, ArrowUpDown, Filter
} from 'lucide-react'
import { AgentCard } from '@/components/agents/AgentCard'
import { FilterPanel } from '@/components/discover/FilterPanel'
import { CuratedSections } from '@/components/discover/CuratedSections'
import { CompareBar } from '@/components/discover/CompareBar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { EmptyState } from '@/components/ui/empty-state'
import { agents } from '@/data/agents'
import { cn } from '@/lib/utils'

/* ─── Constants ─────────────────────────────────────────── */
const INITIAL_FILTERS = {
  query: '',
  categories: [],
  lifecycleStatuses: [],
  accessTypes: [],
  minRating: 0,
  tags: [],
  ownerTeams: [],
  supportedSystems: [],
  businessFunctions: [],
}

const SORT_OPTIONS = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'launches', label: 'Most Used' },
  { value: 'newest', label: 'Newest Added' },
  { value: 'updated', label: 'Recently Updated' },
  { value: 'downloads', label: 'Most Downloaded' },
  { value: 'name', label: 'Alphabetical' },
]

/* ─── Filtering logic ───────────────────────────────────── */
function applyFilters(allAgents, filters, sortBy) {
  let result = [...allAgents]

  if (filters.query) {
    const q = filters.query.toLowerCase()
    result = result.filter((a) =>
      a.name.toLowerCase().includes(q) ||
      a.shortDescription.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.ownerTeam.toLowerCase().includes(q) ||
      a.businessFunction?.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    )
  }

  if (filters.categories.length) {
    result = result.filter((a) => filters.categories.includes(a.category))
  }

  if (filters.lifecycleStatuses.length) {
    result = result.filter((a) => filters.lifecycleStatuses.includes(a.lifecycleStatus))
  }

  if (filters.accessTypes.length) {
    result = result.filter((a) => filters.accessTypes.includes(a.accessType))
  }

  if (filters.minRating > 0) {
    result = result.filter((a) => a.rating >= filters.minRating)
  }

  if (filters.tags.length) {
    result = result.filter((a) => filters.tags.some((t) => a.tags.includes(t)))
  }

  if (filters.ownerTeams.length) {
    result = result.filter((a) => filters.ownerTeams.includes(a.ownerTeam))
  }

  if (filters.supportedSystems.length) {
    result = result.filter((a) =>
      filters.supportedSystems.some((s) => a.supportedSystems?.includes(s))
    )
  }

  if (filters.businessFunctions.length) {
    result = result.filter((a) => filters.businessFunctions.includes(a.businessFunction))
  }

  result.sort((a, b) => {
    switch (sortBy) {
      case 'rating':   return b.rating - a.rating
      case 'launches': return b.launchCount - a.launchCount
      case 'newest':   return new Date(b.createdAt) - new Date(a.createdAt)
      case 'updated':  return new Date(b.updatedAt) - new Date(a.updatedAt)
      case 'downloads':return b.downloadCount - a.downloadCount
      case 'name':     return a.name.localeCompare(b.name)
      default:         return 0
    }
  })

  return result
}

function countActiveFilters(filters) {
  return (
    (filters.categories.length > 0 ? 1 : 0) +
    (filters.lifecycleStatuses.length > 0 ? 1 : 0) +
    (filters.accessTypes.length > 0 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.tags.length > 0 ? 1 : 0) +
    (filters.ownerTeams.length > 0 ? 1 : 0) +
    (filters.supportedSystems.length > 0 ? 1 : 0) +
    (filters.businessFunctions.length > 0 ? 1 : 0)
  )
}

/* ─── Active filter pills ───────────────────────────────── */
function ActiveFilters({ filters, onChange, onClear }) {
  const chips = []

  filters.categories.forEach((v) => chips.push({ key: 'categories', value: v, label: v }))
  filters.lifecycleStatuses.forEach((v) => chips.push({ key: 'lifecycleStatuses', value: v, label: v }))
  filters.accessTypes.forEach((v) => chips.push({ key: 'accessTypes', value: v, label: v }))
  filters.tags.forEach((v) => chips.push({ key: 'tags', value: v, label: `#${v}` }))
  filters.ownerTeams.forEach((v) => chips.push({ key: 'ownerTeams', value: v, label: v }))
  filters.businessFunctions.forEach((v) => chips.push({ key: 'businessFunctions', value: v, label: v }))
  filters.supportedSystems.forEach((v) => chips.push({ key: 'supportedSystems', value: v, label: v }))
  if (filters.minRating > 0) chips.push({ key: 'minRating', value: filters.minRating, label: `${filters.minRating}+ stars`, isScalar: true })

  if (chips.length === 0) return null

  const remove = (chip) => {
    if (chip.isScalar) {
      onChange({ ...filters, minRating: 0 })
    } else {
      onChange({
        ...filters,
        [chip.key]: filters[chip.key].filter((v) => v !== chip.value),
      })
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-muted-foreground shrink-0">Active:</span>
      {chips.map((chip) => (
        <button
          key={`${chip.key}-${chip.value}`}
          onClick={() => remove(chip)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border border-primary/30 bg-primary/8 text-primary hover:bg-primary/15 transition-colors"
        >
          {chip.label}
          <X className="h-2.5 w-2.5" />
        </button>
      ))}
      <button
        onClick={onClear}
        className="text-[11px] text-muted-foreground hover:text-destructive transition-colors ml-1"
      >
        Clear all
      </button>
    </div>
  )
}

/* ─── Empty state ─────────────────────────────────────── */
function DiscoverEmptyState({ onClear }) {
  return (
    <EmptyState
      icon={Bot}
      title="No agents match your filters"
      description="Try adjusting your search terms, removing a filter, or browsing all agents."
      action={{ label: 'Clear filters', onClick: onClear, icon: X, variant: 'brand' }}
    />
  )
}

/* ─── Main page ───────────────────────────────────────── */
export function DiscoverPage() {
  const [searchParams] = useSearchParams()

  // Initialize from URL params
  const [filters, setFilters] = useState(() => {
    const f = { ...INITIAL_FILTERS }
    const cat = searchParams.get('category')
    const tag = searchParams.get('tag')
    if (cat) f.categories = [cat]
    if (tag) f.tags = [tag]
    return f
  })

  const [sortBy, setSortBy] = useState('rating')
  const [viewMode, setViewMode] = useState('grid')
  const [showCollections, setShowCollections] = useState(true)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [compareList, setCompareList] = useState([])

  const filtered = useMemo(
    () => applyFilters(agents, filters, sortBy),
    [filters, sortBy]
  )

  const activeCount = useMemo(() => countActiveFilters(filters), [filters])
  const hasFilters = activeCount > 0 || filters.query

  const clearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS)
  }, [])

  const handleTagClick = useCallback((tag) => {
    setFilters((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }))
  }, [])

  const handleCompareToggle = useCallback((id) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id)
      if (prev.length >= 3) return prev
      return [...prev, id]
    })
  }, [])

  // Sync URL category/tag param once on mount
  useEffect(() => {
    const cat = searchParams.get('category')
    const tag = searchParams.get('tag')
    if (cat || tag) {
      setShowCollections(false)
    }
  }, [])

  return (
    <>
      <div className="flex flex-col h-full">

        {/* ── Page header ───────────────────────────────── */}
        <div className="px-6 pt-6 pb-4 border-b border-border/60">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
                <span>Home</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">Discover</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-1">Discover Agents</h1>
              <p className="text-sm text-muted-foreground">
                Browse <span className="text-foreground font-medium">{agents.length} internal AI agents</span> across {new Set(agents.map(a => a.category)).size} categories and {new Set(agents.map(a => a.ownerTeam)).size} teams
              </p>
            </div>

            {/* Collections toggle */}
            <Button
              variant="outline"
              size="sm"
              className={cn('gap-2 shrink-0', showCollections && 'border-primary/40 text-primary')}
              onClick={() => setShowCollections((s) => !s)}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:block">Collections</span>
            </Button>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                value={filters.query}
                onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                placeholder="Search agents, tags, teams, categories…"
                className="pl-9 h-10 bg-card/60"
              />
              {filters.query && (
                <button
                  onClick={() => setFilters((f) => ({ ...f, query: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative hidden sm:block">
              <ArrowUpDown className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 pl-8 pr-3 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* View toggle */}
            <div className="hidden sm:flex rounded-lg border border-border overflow-hidden bg-card">
              <button
                onClick={() => setViewMode('grid')}
                className={cn('flex h-10 w-10 items-center justify-center transition-colors', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn('flex h-10 w-10 items-center justify-center transition-colors', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile filter button */}
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden gap-2 h-10"
              onClick={() => setMobileFilterOpen(true)}
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeCount > 0 && (
                <Badge variant="default" className="h-4 px-1.5 text-[10px]">{activeCount}</Badge>
              )}
            </Button>
          </div>
        </div>

        {/* ── Collections band ──────────────────────────── */}
        {showCollections && (
          <div className="px-6 py-5 border-b border-border/60 bg-surface/30">
            <CuratedSections onTagClick={handleTagClick} />
          </div>
        )}

        {/* ── Main body: filter panel + results ─────────── */}
        <div className="flex flex-1 min-h-0 overflow-hidden">

          {/* Desktop filter panel (sticky sidebar) */}
          <div className="hidden lg:block w-64 xl:w-72 shrink-0 border-r border-border/60 overflow-y-auto">
            <div className="p-4">
              <FilterPanel
                filters={filters}
                onChange={setFilters}
                onClear={clearFilters}
                activeCount={activeCount}
                className="border-0 shadow-none rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Results area */}
          <div className="flex-1 overflow-y-auto min-w-0">
            <div className="px-4 lg:px-6 py-4">

              {/* Results toolbar */}
              <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {hasFilters
                      ? <><span className="text-foreground font-semibold">{filtered.length}</span> of {agents.length} agents</>
                      : <><span className="text-foreground font-semibold">{agents.length}</span> agents</>
                    }
                  </span>
                  {sortBy !== 'rating' && (
                    <Badge variant="muted" className="text-[10px]">
                      {SORT_OPTIONS.find(o => o.value === sortBy)?.label}
                    </Badge>
                  )}
                </div>

                {/* Mobile sort */}
                <div className="flex items-center gap-2 sm:hidden">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-8 px-2 rounded-lg border border-border bg-card text-xs text-foreground focus:outline-none"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <div className="flex rounded-lg border border-border overflow-hidden">
                    <button onClick={() => setViewMode('grid')} className={cn('flex h-8 w-8 items-center justify-center', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground')}>
                      <Grid3X3 className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => setViewMode('list')} className={cn('flex h-8 w-8 items-center justify-center', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground')}>
                      <List className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filter pills */}
              {(activeCount > 0) && (
                <div className="mb-4">
                  <ActiveFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
                </div>
              )}

              {/* Results */}
              {filtered.length === 0 ? (
                <DiscoverEmptyState onClear={clearFilters} />
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filtered.map((agent) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      variant="default"
                      isInCompare={compareList.includes(agent.id)}
                      onCompareToggle={handleCompareToggle}
                      onTagClick={handleTagClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filtered.map((agent) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      variant="list"
                      isInCompare={compareList.includes(agent.id)}
                      onCompareToggle={handleCompareToggle}
                      onTagClick={handleTagClick}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile filter sheet ───────────────────────── */}
      <Dialog open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <DialogContent className="sm:max-w-sm p-0 max-h-[90vh] flex flex-col">
          <DialogHeader className="px-4 py-3 border-b border-border">
            <DialogTitle className="text-sm flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filter Agents
              {activeCount > 0 && <Badge variant="default" className="ml-1">{activeCount}</Badge>}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto p-4">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onClear={clearFilters}
              activeCount={activeCount}
              className="border-0 shadow-none rounded-none bg-transparent"
            />
          </div>
          <div className="px-4 py-3 border-t border-border flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => { clearFilters(); setMobileFilterOpen(false) }}>
              Reset
            </Button>
            <Button variant="brand" className="flex-1" onClick={() => setMobileFilterOpen(false)}>
              Show {filtered.length} agents
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Compare bar ──────────────────────────────── */}
      <CompareBar
        compareList={compareList}
        onRemove={(id) => setCompareList((prev) => prev.filter((i) => i !== id))}
        onClear={() => setCompareList([])}
      />
    </>
  )
}
