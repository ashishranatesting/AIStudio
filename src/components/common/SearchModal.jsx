import { useState } from 'react'
import { Search, Bot, ArrowRight, Hash } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { agents } from '@/data/agents'
import { cn } from '@/lib/utils'

const QUICK_LINKS = [
  { label: 'Discover all agents', href: '/discover', icon: Hash },
  { label: 'Browse categories', href: '/categories', icon: Hash },
  { label: 'Submit new agent', href: '/submit', icon: Hash },
  { label: 'Governance console', href: '/govern', icon: Hash },
  { label: 'Release notes', href: '/release-notes', icon: Hash },
]

export function SearchModal({ open, onOpenChange }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const filtered = query.trim()
    ? agents.filter(
        (a) =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase()) ||
          a.tags.some((t) => t.includes(query.toLowerCase()))
      ).slice(0, 6)
    : []

  const handleSelect = (href) => {
    onOpenChange(false)
    setQuery('')
    navigate(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 gap-0 max-w-xl overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agents, categories, tags..."
            className="border-0 bg-transparent shadow-none focus-visible:ring-0 text-base h-auto py-0"
          />
          <kbd className="hidden sm:flex h-5 items-center gap-1 rounded border border-border px-1.5 text-[10px] font-mono text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          {query.trim() && filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No agents found for "{query}"
            </div>
          )}

          {filtered.length > 0 && (
            <div className="mb-2">
              <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Agents
              </p>
              {filtered.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => handleSelect(`/agent/${agent.id}`)}
                  className={cn(
                    'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left',
                    'hover:bg-muted transition-colors group'
                  )}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{agent.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{agent.category} · {agent.ownerTeam}</p>
                  </div>
                  <Badge variant={agent.lifecycleStatus === 'Production' ? 'success' : agent.lifecycleStatus === 'Beta' ? 'warning' : 'muted'} className="shrink-0">
                    {agent.lifecycleStatus}
                  </Badge>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          )}

          {!query.trim() && (
            <div>
              <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Quick Links
              </p>
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleSelect(link.href)}
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-muted transition-colors group"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <link.icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-sm text-foreground">{link.label}</span>
                  <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-border px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1 py-0.5 font-mono">↑↓</kbd>
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1 py-0.5 font-mono">↵</kbd>
              select
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {agents.length} agents available
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
