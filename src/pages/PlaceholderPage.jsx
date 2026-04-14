import { Link } from 'react-router-dom'
import { Construction, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PAGE_META = {
  evaluate: {
    title: 'Evaluate',
    description: 'Compare agents side-by-side, view detailed scorecards, read community reviews, and run structured evaluations to find the right agent for your use case.',
    coming: ['Agent comparison matrix', 'Evaluation rubrics', 'Community review threads', 'Benchmark results dashboard'],
  },
  use: {
    title: 'Use',
    description: 'Launch agents directly from the hub, manage active sessions, review your run history, and share agent configurations with your team.',
    coming: ['Direct agent launcher', 'Session management', 'Run history and logs', 'Team configuration sharing'],
  },
  govern: {
    title: 'Govern',
    description: 'Manage agent lifecycles, enforce access controls, track compliance status, and approve or deprecate agents across the platform.',
    coming: ['Lifecycle management dashboard', 'Access control configuration', 'Compliance monitoring', 'Approval workflows'],
  },
  grow: {
    title: 'Grow',
    description: 'Track adoption metrics, understand ROI impact, visualize team-level usage patterns, and drive platform-wide agent adoption.',
    coming: ['Adoption analytics', 'ROI impact dashboards', 'Team-level usage heatmaps', 'Adoption campaign tools'],
  },
  favorites: {
    title: 'Favorites',
    description: 'Your saved agents, quick-access bookmarks, and personal agent collections.',
    coming: ['Saved agent collections', 'Quick-launch shortcuts', 'Personal notes on agents'],
  },
  dashboards: {
    title: 'Dashboards',
    description: 'Metrics dashboards for platform health, agent performance, and organizational AI adoption.',
    coming: ['Platform health overview', 'Agent performance metrics', 'Custom dashboard builder'],
  },
  submit: {
    title: 'Submit Agent',
    description: 'Publish a new AI agent to the Hub. Walk through the structured submission process including technical review, security assessment, and governance approval.',
    coming: ['Submission wizard', 'Technical review checklist', 'Security assessment template', 'Governance approval workflow'],
  },
  'release-notes': {
    title: 'Release Notes',
    description: 'Changelog for all platform and agent updates.',
    coming: ['Platform release history', 'Agent update notifications', 'Subscribe to agent updates'],
  },
  support: {
    title: 'Help & Support',
    description: 'Documentation, FAQs, and contact channels for the AI Agent Hub platform.',
    coming: ['Platform documentation', 'FAQ knowledge base', 'Contact support team'],
  },
  settings: {
    title: 'Settings',
    description: 'Configure your platform preferences, notification settings, and integrations.',
    coming: ['Profile settings', 'Notification preferences', 'Integration configuration'],
  },
  profile: {
    title: 'My Profile',
    description: 'Your personal profile, activity history, and agent contributions.',
    coming: ['Activity timeline', 'Contributed agents', 'Usage statistics'],
  },
}

export function PlaceholderPage({ page }) {
  const meta = PAGE_META[page] || {
    title: page,
    description: 'This section is under active development.',
    coming: [],
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div className="relative mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/10 border border-primary/20 mx-auto">
          <Construction className="h-9 w-9 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-brand-accent flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">!</span>
        </div>
      </div>

      <h1 className="text-2xl font-bold text-foreground mb-2">{meta.title}</h1>
      <p className="text-sm text-muted-foreground max-w-md mb-8 leading-relaxed">{meta.description}</p>

      {meta.coming.length > 0 && (
        <div className="mb-8 w-full max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Coming soon</p>
          <ul className="space-y-2">
            {meta.coming.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-border bg-card text-sm text-muted-foreground text-left"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button variant="outline" asChild>
          <Link to="/home">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Button variant="brand" asChild>
          <Link to="/discover">Browse Agents</Link>
        </Button>
      </div>
    </div>
  )
}
