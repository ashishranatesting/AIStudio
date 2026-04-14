import { Link } from 'react-router-dom'
import { Bell, ArrowRight, Sparkles, GitBranch, Megaphone, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { announcements } from '@/data/stats'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const TYPE_ICONS = {
  release: Sparkles,
  feature: GitBranch,
  announcement: Megaphone,
  governance: Shield,
}

const TAG_COLOR_MAP = {
  info: 'info',
  warning: 'warning',
  primary: 'default',
  secondary: 'secondary',
}

export function AnnouncementsPanel() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-4 w-4 text-muted-foreground" />
            Announcements & Highlights
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-primary gap-1 h-7 text-xs" asChild>
            <Link to="/release-notes">
              All updates
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {announcements.map((ann) => {
            const Icon = TYPE_ICONS[ann.type] || Bell
            return (
              <div
                key={ann.id}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted/40 transition-colors group cursor-pointer"
              >
                <div className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg mt-0.5',
                  ann.type === 'release' && 'bg-info/10 text-info',
                  ann.type === 'feature' && 'bg-primary/10 text-primary',
                  ann.type === 'announcement' && 'bg-warning/10 text-warning',
                  ann.type === 'governance' && 'bg-secondary/10 text-secondary',
                )}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {ann.title}
                    </p>
                    <Badge variant={TAG_COLOR_MAP[ann.tagColor] || 'muted'} className="text-[10px] h-4 px-1.5">
                      {ann.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{ann.body}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-1">{formatDate(ann.date)}</p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
