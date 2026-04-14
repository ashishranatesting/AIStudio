import { useState } from 'react'
import {
  ChevronDown, X, RotateCcw, Tag, Layers, Users,
  Activity, Lock, Cpu, Star, Briefcase
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  categories, allTags, allTeams, allSystems, allBusinessFunctions,
} from '@/data/agents'
import { cn } from '@/lib/utils'

const LIFECYCLE_STATUSES = ['Production', 'Beta', 'Experimental', 'Preview', 'Deprecated']
const ACCESS_TYPES = ['Open', 'Restricted', 'Request-based']
const RATING_OPTIONS = [
  { value: 4.5, label: '4.5 & up ★★★★★' },
  { value: 4.0, label: '4.0 & up ★★★★☆' },
  { value: 3.5, label: '3.5 & up ★★★½☆' },
  { value: 0, label: 'Any rating' },
]

const LIFECYCLE_COLORS = {
  Production: 'text-success',
  Beta: 'text-warning',
  Experimental: 'text-info',
  Preview: 'text-primary',
  Deprecated: 'text-destructive',
}

/* ── Accordion section ───────────────────────────────── */
function FilterSection({ title, icon: Icon, children, count = 0, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-border/50 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center w-full gap-2 py-3 px-1 group"
      >
        {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />}
        <span className="text-xs font-semibold text-foreground flex-1 text-left">{title}</span>
        {count > 0 && (
          <Badge variant="default" className="h-4 min-w-[1.1rem] px-1 text-[10px] font-mono rounded-full">
            {count}
          </Badge>
        )}
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 shrink-0',
            open && 'rotate-180'
          )}
        />
      </button>
      {open && (
        <div className="pb-3 space-y-1">
          {children}
        </div>
      )}
    </div>
  )
}

/* ── Checkbox option ─────────────────────────────────── */
function CheckOption({ label, checked, onChange, color, count }) {
  return (
    <label className="flex items-center gap-2.5 px-1 py-1 rounded-md hover:bg-muted/50 cursor-pointer group transition-colors">
      <div
        onClick={onChange}
        className={cn(
          'flex h-4 w-4 shrink-0 rounded border transition-all cursor-pointer',
          checked
            ? 'bg-primary border-primary'
            : 'border-border bg-transparent hover:border-primary/50'
        )}
      >
        {checked && (
          <svg className="m-auto h-2.5 w-2.5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className={cn(
        'flex-1 text-xs transition-colors',
        checked ? 'text-foreground font-medium' : 'text-muted-foreground group-hover:text-foreground',
        color
      )}>
        {label}
      </span>
      {count !== undefined && (
        <span className="text-[10px] text-muted-foreground/60 tabular-nums">{count}</span>
      )}
    </label>
  )
}

/* ── Main FilterPanel ─────────────────────────────────── */
export function FilterPanel({ filters, onChange, onClear, activeCount, className }) {
  const [showAllTags, setShowAllTags] = useState(false)
  const [showAllTeams, setShowAllTeams] = useState(false)
  const [showAllSystems, setShowAllSystems] = useState(false)

  const visibleTags = showAllTags ? allTags : allTags.slice(0, 18)
  const visibleTeams = showAllTeams ? allTeams : allTeams.slice(0, 6)
  const visibleSystems = showAllSystems ? allSystems : allSystems.slice(0, 6)

  const toggle = (key, value) => {
    const arr = filters[key]
    onChange({
      ...filters,
      [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
    })
  }

  return (
    <aside className={cn(
      'flex flex-col w-full bg-card border border-border rounded-xl overflow-hidden',
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">Filters</span>
          {activeCount > 0 && (
            <Badge variant="default" className="h-5 px-1.5 text-xs rounded-full">
              {activeCount}
            </Badge>
          )}
        </div>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-[10px] gap-1 text-muted-foreground hover:text-foreground"
            onClick={onClear}
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4 py-1">

          {/* Category */}
          <FilterSection
            title="Category"
            icon={Layers}
            count={filters.categories.length}
            defaultOpen
          >
            {categories.map((cat) => (
              <CheckOption
                key={cat}
                label={cat}
                checked={filters.categories.includes(cat)}
                onChange={() => toggle('categories', cat)}
              />
            ))}
          </FilterSection>

          {/* Lifecycle Status */}
          <FilterSection
            title="Lifecycle Status"
            icon={Activity}
            count={filters.lifecycleStatuses.length}
            defaultOpen
          >
            {LIFECYCLE_STATUSES.map((status) => (
              <CheckOption
                key={status}
                label={status}
                checked={filters.lifecycleStatuses.includes(status)}
                onChange={() => toggle('lifecycleStatuses', status)}
                color={LIFECYCLE_COLORS[status]}
              />
            ))}
          </FilterSection>

          {/* Rating */}
          <FilterSection
            title="Rating"
            icon={Star}
            count={filters.minRating > 0 ? 1 : 0}
            defaultOpen={false}
          >
            <div className="flex flex-col gap-1">
              {RATING_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2.5 px-1 py-1 rounded-md hover:bg-muted/50 cursor-pointer group transition-colors"
                >
                  <div
                    onClick={() => onChange({ ...filters, minRating: opt.value })}
                    className={cn(
                      'flex h-4 w-4 shrink-0 rounded-full border transition-all cursor-pointer',
                      filters.minRating === opt.value
                        ? 'bg-primary border-primary'
                        : 'border-border bg-transparent hover:border-primary/50'
                    )}
                  >
                    {filters.minRating === opt.value && (
                      <div className="m-auto h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                    )}
                  </div>
                  <span className={cn(
                    'text-xs transition-colors',
                    filters.minRating === opt.value
                      ? 'text-foreground font-medium'
                      : 'text-muted-foreground group-hover:text-foreground'
                  )}>
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Access Type */}
          <FilterSection
            title="Access Type"
            icon={Lock}
            count={filters.accessTypes.length}
            defaultOpen={false}
          >
            {ACCESS_TYPES.map((type) => (
              <CheckOption
                key={type}
                label={type}
                checked={filters.accessTypes.includes(type)}
                onChange={() => toggle('accessTypes', type)}
              />
            ))}
          </FilterSection>

          {/* Tags */}
          <FilterSection
            title="Tags"
            icon={Tag}
            count={filters.tags.length}
            defaultOpen
          >
            <div className="flex flex-wrap gap-1.5 mt-1">
              {visibleTags.map((tag) => {
                const active = filters.tags.includes(tag)
                return (
                  <button
                    key={tag}
                    onClick={() => toggle('tags', tag)}
                    className={cn(
                      'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium transition-all border',
                      active
                        ? 'bg-primary/20 border-primary/40 text-primary'
                        : 'bg-muted/50 border-border text-muted-foreground hover:border-primary/30 hover:text-foreground hover:bg-muted'
                    )}
                  >
                    {active && <X className="h-2.5 w-2.5 mr-1 shrink-0" />}
                    {tag}
                  </button>
                )
              })}
            </div>
            {allTags.length > 18 && (
              <button
                onClick={() => setShowAllTags((s) => !s)}
                className="mt-2 text-[11px] text-primary hover:underline"
              >
                {showAllTags ? '↑ Show less' : `+ ${allTags.length - 18} more tags`}
              </button>
            )}
          </FilterSection>

          {/* Business Function */}
          <FilterSection
            title="Business Function"
            icon={Briefcase}
            count={filters.businessFunctions.length}
            defaultOpen={false}
          >
            {allBusinessFunctions.map((fn) => (
              <CheckOption
                key={fn}
                label={fn}
                checked={filters.businessFunctions.includes(fn)}
                onChange={() => toggle('businessFunctions', fn)}
              />
            ))}
          </FilterSection>

          {/* Owner Team */}
          <FilterSection
            title="Owner Team"
            icon={Users}
            count={filters.ownerTeams.length}
            defaultOpen={false}
          >
            {visibleTeams.map((team) => (
              <CheckOption
                key={team}
                label={team}
                checked={filters.ownerTeams.includes(team)}
                onChange={() => toggle('ownerTeams', team)}
              />
            ))}
            {allTeams.length > 6 && (
              <button
                onClick={() => setShowAllTeams((s) => !s)}
                className="px-1 mt-1 text-[11px] text-primary hover:underline"
              >
                {showAllTeams ? '↑ Show less' : `+ ${allTeams.length - 6} more`}
              </button>
            )}
          </FilterSection>

          {/* Supported Systems */}
          <FilterSection
            title="Supported Systems"
            icon={Cpu}
            count={filters.supportedSystems.length}
            defaultOpen={false}
          >
            {visibleSystems.map((sys) => (
              <CheckOption
                key={sys}
                label={sys}
                checked={filters.supportedSystems.includes(sys)}
                onChange={() => toggle('supportedSystems', sys)}
              />
            ))}
            {allSystems.length > 6 && (
              <button
                onClick={() => setShowAllSystems((s) => !s)}
                className="px-1 mt-1 text-[11px] text-primary hover:underline"
              >
                {showAllSystems ? '↑ Show less' : `+ ${allSystems.length - 6} more`}
              </button>
            )}
          </FilterSection>

        </div>
      </ScrollArea>
    </aside>
  )
}
