import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AgentCard } from '@/components/agents/AgentCard'
import { Button } from '@/components/ui/button'
import {
  getFeaturedAgents,
  getMostUsedAgents,
  getNewAgents,
  getRecommendedAgents,
} from '@/data/agents'

function SectionHeader({ title, description, href, linkLabel = 'View all' }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {href && (
        <Button variant="ghost" size="sm" className="text-primary gap-1.5" asChild>
          <Link to={href}>
            {linkLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      )}
    </div>
  )
}

export function AgentShowcase() {
  const featured = getFeaturedAgents().slice(0, 3)
  const mostUsed = getMostUsedAgents().slice(0, 4)
  const newAgents = getNewAgents().slice(0, 3)
  const recommended = getRecommendedAgents().slice(0, 3)

  return (
    <div className="px-6 space-y-10">
      {/* Featured */}
      <section>
        <SectionHeader
          title="Featured Agents"
          description="Highlighted by the AI Hub team this week"
          href="/discover"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {featured.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      {/* Most Used */}
      <section>
        <SectionHeader
          title="Most Used This Month"
          description="Highest adoption across all teams"
          href="/discover"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mostUsed.map((agent) => (
            <AgentCard key={agent.id} agent={agent} variant="compact" />
          ))}
        </div>
      </section>

      {/* Two column: New + Recommended */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* New Agents */}
        <section>
          <SectionHeader
            title="Recently Added"
            description="New agents in the last 60 days"
            href="/discover"
          />
          <div className="flex flex-col gap-3">
            {newAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} variant="compact" />
            ))}
          </div>
        </section>

        {/* Recommended */}
        <section>
          <SectionHeader
            title="Recommended for Your Team"
            description="Based on Platform Engineering context"
            href="/discover"
          />
          <div className="flex flex-col gap-3">
            {recommended.map((agent) => (
              <AgentCard key={agent.id} agent={agent} variant="compact" />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
