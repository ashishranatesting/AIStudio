import { Link } from 'react-router-dom'
import { Search, Upload, BarChart3, Shield, TrendingUp, PlayCircle, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const CTA_ITEMS = [
  {
    icon: Search,
    label: 'Discover',
    description: 'Browse all 42 internal agents by category, team, or status',
    href: '/discover',
    gradient: 'from-blue-600/20 via-indigo-600/10 to-transparent',
    iconBg: 'bg-blue-500/10 text-blue-400',
    border: 'hover:border-blue-500/30',
  },
  {
    icon: BarChart3,
    label: 'Evaluate',
    description: 'Compare agents side-by-side and read community reviews',
    href: '/evaluate',
    gradient: 'from-cyan-600/20 via-cyan-600/10 to-transparent',
    iconBg: 'bg-cyan-500/10 text-cyan-400',
    border: 'hover:border-cyan-500/30',
  },
  {
    icon: PlayCircle,
    label: 'Use',
    description: 'Launch agents directly and track your session history',
    href: '/use',
    gradient: 'from-emerald-600/20 via-emerald-600/10 to-transparent',
    iconBg: 'bg-emerald-500/10 text-emerald-400',
    border: 'hover:border-emerald-500/30',
  },
  {
    icon: Shield,
    label: 'Govern',
    description: 'Manage agent lifecycle, compliance, and access controls',
    href: '/govern',
    gradient: 'from-amber-600/20 via-amber-600/10 to-transparent',
    iconBg: 'bg-amber-500/10 text-amber-400',
    border: 'hover:border-amber-500/30',
  },
  {
    icon: TrendingUp,
    label: 'Grow',
    description: 'Track adoption metrics, ROI, and team-level insights',
    href: '/grow',
    gradient: 'from-violet-600/20 via-violet-600/10 to-transparent',
    iconBg: 'bg-violet-500/10 text-violet-400',
    border: 'hover:border-violet-500/30',
  },
  {
    icon: Upload,
    label: 'Submit Agent',
    description: 'Publish your AI agent to the Hub for your team',
    href: '/submit',
    gradient: 'from-rose-600/20 via-rose-600/10 to-transparent',
    iconBg: 'bg-rose-500/10 text-rose-400',
    border: 'hover:border-rose-500/30',
  },
]

export function CTASection() {
  return (
    <section className="px-6 pb-10">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-foreground">Platform Navigation</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Everything you need in one place</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {CTA_ITEMS.map((item) => (
          <CTACard key={item.label} item={item} />
        ))}
      </div>
    </section>
  )
}

function CTACard({ item }) {
  return (
    <Link to={item.href}>
      <Card className={cn(
        'group overflow-hidden cursor-pointer transition-all duration-200',
        'hover:-translate-y-1 hover:shadow-glow-sm',
        item.border
      )}>
        <CardContent className="p-4 relative">
          <div className={cn(
            'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity',
            item.gradient
          )} />
          <div className="relative">
            <div className={cn(
              'flex h-9 w-9 items-center justify-center rounded-xl mb-3 transition-transform group-hover:scale-110',
              item.iconBg
            )}>
              <item.icon className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold text-foreground mb-1">{item.label}</p>
            <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">{item.description}</p>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
