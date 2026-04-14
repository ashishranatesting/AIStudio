import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight, Sparkles, Bot, Zap, Shield, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SearchModal } from '@/components/common/SearchModal'
import { cn } from '@/lib/utils'

const PILLARS = [
  { icon: Search, label: 'Discover', href: '/discover', color: 'text-brand-primary' },
  { icon: Zap, label: 'Evaluate', href: '/evaluate', color: 'text-brand-accent' },
  { icon: Bot, label: 'Use', href: '/use', color: 'text-success' },
  { icon: Shield, label: 'Govern', href: '/govern', color: 'text-warning' },
  { icon: TrendingUp, label: 'Grow', href: '/grow', color: 'text-brand-secondary' },
]

export function HeroSection() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <section className="relative overflow-hidden px-6 py-14 md:py-20">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl" />
          <div className="absolute -top-12 right-0 h-72 w-72 rounded-full bg-brand-secondary/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 mb-6">
            <Sparkles className="h-3 w-3 text-brand-accent animate-pulse" />
            <span className="text-xs font-medium text-primary">Internal Enterprise AI Platform</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-foreground">Your Team's</span>
            <br />
            <span className="gradient-text">AI Agent Hub</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Discover, evaluate, and deploy internally built AI agents.
            Accelerate every team with trusted, governed automation — all in one place.
          </p>

          {/* Search CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto mb-10">
            <button
              onClick={() => setSearchOpen(true)}
              className={cn(
                'flex items-center gap-3 h-11 flex-1 w-full px-4 rounded-xl border border-border',
                'bg-card text-muted-foreground text-sm text-left',
                'hover:border-primary/40 hover:bg-card/80 transition-all duration-150',
                'shadow-card'
              )}
            >
              <Search className="h-4 w-4 shrink-0" />
              <span>Search 15 agents…</span>
              <kbd className="ml-auto hidden sm:flex items-center gap-0.5 text-[10px] font-mono text-muted-foreground border border-border rounded px-1.5 py-0.5">
                ⌘K
              </kbd>
            </button>
            <Button variant="brand" size="lg" className="shrink-0" asChild>
              <Link to="/discover">
                Browse All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Pillar pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground mr-1">Platform pillars:</span>
            {PILLARS.map(({ icon: Icon, label, href, color }) => (
              <Link
                key={label}
                to={href}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1',
                  'border border-border bg-card/60 text-xs font-medium text-muted-foreground',
                  'hover:border-primary/30 hover:bg-card hover:text-foreground transition-all duration-150',
                  'group'
                )}
              >
                <Icon className={cn('h-3 w-3 transition-colors group-hover:', color, color)} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
