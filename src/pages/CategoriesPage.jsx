import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Layers, TrendingUp, Star, Rocket } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AgentCard } from '@/components/agents/AgentCard'
import { agents, categoryMeta, getAgentsByCategory } from '@/data/agents'
import { formatNumber } from '@/lib/utils'
import { cn } from '@/lib/utils'

function CategoryCard({ category }) {
  const meta = categoryMeta[category] || {}
  const categoryAgents = getAgentsByCategory(category)
  const productionCount = categoryAgents.filter((a) => a.lifecycleStatus === 'Production').length
  const avgRating = categoryAgents.length
    ? (categoryAgents.reduce((s, a) => s + a.rating, 0) / categoryAgents.length).toFixed(1)
    : '—'
  const totalLaunches = categoryAgents.reduce((s, a) => s + a.launchCount, 0)

  return (
    <Link to={`/discover?category=${encodeURIComponent(category)}`}>
      <Card className={cn(
        'group relative overflow-hidden cursor-pointer transition-all duration-200',
        'hover:-translate-y-1 hover:shadow-glow-sm hover:border-primary/30'
      )}>
        <CardContent className="p-5">
          {/* Hover gradient overlay */}
          <div className={cn(
            'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity',
            meta.color || 'from-primary/10 to-transparent'
          )} />

          <div className="relative">
            {/* Icon + name */}
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                'flex h-12 w-12 items-center justify-center rounded-xl text-2xl border',
                'transition-transform duration-200 group-hover:scale-110',
                meta.color?.replace('from-', 'bg-gradient-to-br from-').split(' ')[0] || '',
                meta.iconBg || 'bg-muted'
              )}>
                {meta.icon || '🤖'}
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </div>

            {/* Title */}
            <h3 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
              {category}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              {meta.description || `AI agents for ${category} workflows.`}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <span className="text-foreground font-semibold">{categoryAgents.length}</span>
                <span className="text-muted-foreground">agents</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 text-warning fill-warning" />
                <span className="text-foreground font-medium">{avgRating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Rocket className="h-3 w-3 text-primary" />
                <span className="text-muted-foreground">{formatNumber(totalLaunches)}</span>
              </div>
            </div>

            {/* Production badge */}
            {productionCount > 0 && (
              <div className="mt-3 pt-3 border-t border-border/60">
                <Badge variant="success" className="text-[10px]">
                  {productionCount} production
                </Badge>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function CategorySection({ category }) {
  const categoryAgents = getAgentsByCategory(category).slice(0, 3)
  const meta = categoryMeta[category] || {}

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            'flex h-9 w-9 items-center justify-center rounded-xl text-xl border',
            meta.iconBg || 'bg-muted'
          )}>
            {meta.icon || '🤖'}
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">{category}</h2>
            <p className="text-xs text-muted-foreground">{meta.description}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-primary gap-1.5" asChild>
          <Link to={`/discover?category=${encodeURIComponent(category)}`}>
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {categoryAgents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </section>
  )
}

export function CategoriesPage() {
  const uniqueCategories = [...new Set(agents.map((a) => a.category))].sort()

  const totalAgents = agents.length
  const totalLaunches = agents.reduce((s, a) => s + a.launchCount, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
        <Link to="/home" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">Categories</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Agent Categories</h1>
        </div>
        <p className="text-sm text-muted-foreground max-w-xl">
          Explore our {totalAgents} AI agents organized across {uniqueCategories.length} functional categories.
          Click any category to filter the full agent catalog.
        </p>
      </div>

      {/* Category grid overview */}
      <section className="mb-12">
        <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {uniqueCategories.map((cat) => (
            <CategoryCard key={cat} category={cat} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Featured by category</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Per-category agent sections */}
      {uniqueCategories.map((cat) => (
        <CategorySection key={cat} category={cat} />
      ))}
    </div>
  )
}
