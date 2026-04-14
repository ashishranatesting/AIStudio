import { Link } from 'react-router-dom'
import {
  Star, Heart, BarChart3, Play, Rocket, Download,
  Zap, ExternalLink, Clock, Check
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { useFavorites } from '@/context/FavoritesContext'
import { cn, formatNumber, formatDate, CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/utils'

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

const CATEGORY_ACCENT = {
  Engineering: 'from-blue-500 to-blue-400',
  QA: 'from-emerald-500 to-emerald-400',
  IAM: 'from-amber-500 to-amber-400',
  Security: 'from-red-500 to-red-400',
  Support: 'from-purple-500 to-purple-400',
  Data: 'from-cyan-500 to-cyan-400',
  Operations: 'from-orange-500 to-orange-400',
  Productivity: 'from-indigo-500 to-indigo-400',
}

function StarRating({ rating, size = 'sm' }) {
  const full = Math.floor(rating)
  const partial = rating % 1 >= 0.5

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5',
            i < full ? 'fill-warning text-warning' :
            i === full && partial ? 'fill-warning/50 text-warning' :
            'text-muted-foreground/25'
          )}
        />
      ))}
    </div>
  )
}

/* ── List row variant ─────────────────────────────────── */
function AgentListRow({ agent, isInCompare, onCompareToggle, onTagClick, className }) {
  const { isFavorited, toggleFavorite } = useFavorites()
  const favorited = isFavorited(agent.id)
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  const categoryColor = CATEGORY_COLORS[agent.category] || ''

  return (
    <TooltipProvider>
      <div className={cn(
        'group flex items-center gap-4 p-4 rounded-xl border border-border bg-card',
        'hover:border-primary/30 hover:shadow-glow-sm transition-all duration-200',
        isInCompare && 'border-primary/40 bg-primary/3',
        className
      )}>
        {/* Compare checkbox */}
        <button
          onClick={() => onCompareToggle?.(agent.id)}
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all',
            isInCompare
              ? 'bg-primary border-primary text-primary-foreground'
              : 'border-border opacity-0 group-hover:opacity-100 hover:border-primary/50'
          )}
        >
          {isInCompare && <Check className="h-3 w-3" />}
        </button>

        {/* Category icon */}
        <div className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br border text-xl',
          categoryColor
        )}>
          {categoryIcon}
        </div>

        {/* Name + description + tags */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <Link
              to={`/agent/${agent.id}`}
              className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              {agent.name}
            </Link>
            {agent.isNew && <Badge variant="info" className="text-[9px] h-4 px-1.5">NEW</Badge>}
            {agent.isFeatured && (
              <Badge variant="default" className="text-[9px] h-4 px-1.5">
                <Zap className="h-2.5 w-2.5 mr-0.5" />Featured
              </Badge>
            )}
            <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]} className="text-[9px] h-4 px-1.5">
              {agent.lifecycleStatus}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground truncate mb-1.5 max-w-lg">
            {agent.shortDescription}
          </p>
          <div className="flex flex-wrap gap-1">
            {agent.tags.slice(0, 4).map((tag) => (
              <button
                key={tag}
                onClick={(e) => { e.preventDefault(); onTagClick?.(tag) }}
                className={cn(
                  'inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium border transition-all',
                  'bg-primary/8 border-primary/15 text-primary/80',
                  'hover:bg-primary/15 hover:border-primary/30 hover:text-primary'
                )}
              >
                {tag}
              </button>
            ))}
            {agent.tags.length > 4 && (
              <span className="text-[10px] text-muted-foreground/60">+{agent.tags.length - 4}</span>
            )}
          </div>
        </div>

        {/* Team */}
        <div className="hidden lg:block shrink-0 w-36">
          <p className="text-[10px] text-muted-foreground mb-0.5">Owner</p>
          <p className="text-xs font-medium text-foreground truncate">{agent.ownerTeam}</p>
          <p className="text-[10px] text-muted-foreground">{agent.category}</p>
        </div>

        {/* Rating + metrics */}
        <div className="hidden md:flex flex-col items-end gap-1 shrink-0">
          <div className="flex items-center gap-1.5">
            <StarRating rating={agent.rating} />
            <span className="text-xs font-semibold text-foreground">{agent.rating}</span>
            <span className="text-[10px] text-muted-foreground">({agent.reviewCount})</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-0.5">
              <Rocket className="h-3 w-3" />{formatNumber(agent.launchCount)}
            </span>
            <span className="flex items-center gap-0.5">
              <Download className="h-3 w-3" />{formatNumber(agent.downloadCount)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className={cn('h-8 w-8', favorited && 'text-rose-400')}
                onClick={() => toggleFavorite(agent.id)}
              >
                <Heart className={cn('h-3.5 w-3.5', favorited && 'fill-rose-400')} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{favorited ? 'Remove favorite' : 'Add to favorites'}</TooltipContent>
          </Tooltip>

          <Button variant="brand" size="sm" className="h-8 gap-1.5 text-xs" asChild>
            <Link to={`/agent/${agent.id}`}>
              <Play className="h-3 w-3" />
              Launch
            </Link>
          </Button>
        </div>
      </div>
    </TooltipProvider>
  )
}

/* ── Compact row (for homepage lists) ───────────────────── */
function AgentCompactRow({ agent, className }) {
  const { isFavorited, toggleFavorite } = useFavorites()
  const favorited = isFavorited(agent.id)
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  const categoryColor = CATEGORY_COLORS[agent.category] || ''

  return (
    <Link to={`/agent/${agent.id}`}>
      <div className={cn(
        'flex items-center gap-3 p-3 rounded-xl border border-border bg-card',
        'hover:border-primary/30 hover:bg-card/80 hover:shadow-glow-sm transition-all duration-200',
        'group cursor-pointer',
        className
      )}>
        <div className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br border text-lg',
          categoryColor
        )}>
          {categoryIcon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {agent.name}
            </p>
            {agent.isNew && <Badge variant="info" className="text-[9px] h-4 px-1.5 shrink-0">NEW</Badge>}
          </div>
          <p className="text-xs text-muted-foreground truncate">{agent.category} · {agent.ownerTeam}</p>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]} className="text-[10px]">
            {agent.lifecycleStatus}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-warning text-warning" />
            {agent.rating}
          </div>
        </div>
      </div>
    </Link>
  )
}

/* ── Default grid card ────────────────────────────────── */
function AgentGridCard({ agent, isInCompare, onCompareToggle, onTagClick, className }) {
  const { isFavorited, toggleFavorite } = useFavorites()
  const favorited = isFavorited(agent.id)
  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'
  const accentGradient = CATEGORY_ACCENT[agent.category] || 'from-primary to-primary'

  return (
    <TooltipProvider>
      <Card className={cn(
        'group relative overflow-hidden transition-all duration-200 flex flex-col',
        'hover:border-primary/30 hover:shadow-glow-sm hover:-translate-y-0.5',
        isInCompare && 'border-primary/50 shadow-glow-sm ring-1 ring-primary/20',
      )}>
        {/* Category accent bar */}
        <div className={cn(
          'absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r transition-opacity duration-200',
          'opacity-50 group-hover:opacity-100',
          accentGradient
        )} />

        <CardContent className="p-4 flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            {/* Icon with compare overlay */}
            <div className="relative shrink-0">
              <div className={cn(
                'flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br border text-xl',
                'shadow-sm transition-transform duration-200 group-hover:scale-105',
                categoryColor
              )}>
                {categoryIcon}
              </div>
              {/* Compare checkbox */}
              <button
                onClick={(e) => { e.preventDefault(); onCompareToggle?.(agent.id) }}
                className={cn(
                  'absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded border transition-all',
                  isInCompare
                    ? 'bg-primary border-primary text-primary-foreground opacity-100'
                    : 'bg-card border-border opacity-0 group-hover:opacity-100 hover:border-primary/60'
                )}
              >
                {isInCompare ? <Check className="h-3 w-3" /> : <BarChart3 className="h-2.5 w-2.5" />}
              </button>
            </div>

            {/* Name area */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-1.5 flex-wrap mb-0.5">
                <Link
                  to={`/agent/${agent.id}`}
                  className="text-sm font-semibold text-foreground hover:text-primary transition-colors leading-tight"
                >
                  {agent.name}
                </Link>
                {agent.isNew && <Badge variant="info" className="text-[9px] h-4 px-1.5 shrink-0">NEW</Badge>}
                {agent.isFeatured && (
                  <Badge variant="default" className="text-[9px] h-4 px-1.5 shrink-0">
                    <Zap className="h-2.5 w-2.5 mr-0.5" />Featured
                  </Badge>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground">{agent.ownerTeam}</p>
            </div>

            {/* Favorite */}
            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                'shrink-0 -mt-0.5 transition-all duration-150',
                favorited ? 'opacity-100 text-rose-400' : 'opacity-0 group-hover:opacity-100'
              )}
              onClick={(e) => { e.preventDefault(); toggleFavorite(agent.id) }}
            >
              <Heart className={cn('h-3.5 w-3.5', favorited && 'fill-rose-400')} />
            </Button>
          </div>

          {/* Description */}
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed flex-1">
            {agent.shortDescription}
          </p>

          {/* Status row */}
          <div className="flex items-center gap-1.5 mb-3 flex-wrap">
            <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]} className="text-[10px]">
              {agent.lifecycleStatus}
            </Badge>
            <Badge variant={ACCESS_VARIANTS[agent.accessType]} className="text-[10px]">
              {agent.accessType}
            </Badge>
            <span className="ml-auto text-[10px] text-muted-foreground">{agent.category}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {agent.tags.slice(0, 3).map((tag) => (
              <button
                key={tag}
                onClick={(e) => { e.preventDefault(); onTagClick?.(tag) }}
                className={cn(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border transition-all',
                  'bg-primary/8 border-primary/15 text-primary/80',
                  'hover:bg-primary/15 hover:border-primary/30 hover:text-primary'
                )}
              >
                {tag}
              </button>
            ))}
            {agent.tags.length > 3 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] border border-border bg-muted/50 text-muted-foreground/60">
                +{agent.tags.length - 3}
              </span>
            )}
          </div>

          {/* Metrics */}
          <div className="flex items-center gap-2.5 py-2.5 border-y border-border/60 mb-3">
            <div className="flex items-center gap-1.5">
              <StarRating rating={agent.rating} />
              <span className="text-xs font-semibold text-foreground">{agent.rating}</span>
              <span className="text-[10px] text-muted-foreground">({agent.reviewCount})</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground cursor-default">
                  <Rocket className="h-3 w-3" />{formatNumber(agent.launchCount)}
                </div>
              </TooltipTrigger>
              <TooltipContent>Total launches</TooltipContent>
            </Tooltip>
            <div className="w-px h-4 bg-border" />
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground cursor-default">
                  <Download className="h-3 w-3" />{formatNumber(agent.downloadCount)}
                </div>
              </TooltipTrigger>
              <TooltipContent>Downloads</TooltipContent>
            </Tooltip>
          </div>

          {/* Updated */}
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60 mb-3">
            <Clock className="h-3 w-3" />
            Updated {formatDate(agent.updatedAt)}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="brand" size="sm" className="flex-1 h-8 text-xs gap-1.5" asChild>
              <Link to={`/agent/${agent.id}`}>
                <Play className="h-3 w-3" />
                Launch
              </Link>
            </Button>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon-sm" className="h-8 w-8" asChild>
                  <Link to={`/agent/${agent.id}`}>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>View details</TooltipContent>
            </Tooltip>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

/* ── Public export ────────────────────────────────────── */
export function AgentCard({ agent, variant = 'default', isInCompare, onCompareToggle, onTagClick, className }) {
  if (variant === 'compact') {
    return <AgentCompactRow agent={agent} className={className} />
  }
  if (variant === 'list') {
    return <AgentListRow agent={agent} isInCompare={isInCompare} onCompareToggle={onCompareToggle} onTagClick={onTagClick} className={className} />
  }
  return <AgentGridCard agent={agent} isInCompare={isInCompare} onCompareToggle={onCompareToggle} onTagClick={onTagClick} className={className} />
}
