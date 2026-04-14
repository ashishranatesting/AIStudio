/**
 * Governance, lifecycle, growth, and release data.
 * All mock data for the Govern and Grow experiences.
 */

import { agents } from './agents'

/* ───────────────────────── Lifecycle ───────────────────────── */

export const LIFECYCLE_STATES = [
  { id: 'Draft', label: 'Draft', color: 'muted', description: 'Authored but not yet submitted for review' },
  { id: 'Pilot', label: 'Pilot', color: 'info', description: 'Running in limited pilot programs' },
  { id: 'Approved', label: 'Approved', color: 'primary', description: 'Passed review, ready to activate' },
  { id: 'Active', label: 'Active', color: 'success', description: 'Fully operational and available' },
  { id: 'Deprecated', label: 'Deprecated', color: 'warning', description: 'Scheduled for retirement — use successor' },
  { id: 'Retired', label: 'Retired', color: 'destructive', description: 'No longer available' },
]

export const lifecycleDistribution = {
  Draft: 4,
  Pilot: 6,
  Approved: 3,
  Active: 22,
  Deprecated: 5,
  Retired: 2,
}

/* ───────────────────────── Approval Queue ───────────────────────── */

export const approvalQueue = [
  {
    id: 'sub-001',
    name: 'Incident Postmortem Writer',
    submittedBy: 'Rachel Fong',
    submittedByEmail: 'rachel.fong@company.internal',
    submittedByTeam: 'SRE',
    submissionDate: '2026-04-08',
    category: 'Operations',
    description: 'Auto-generate structured blameless postmortems from PagerDuty incidents and Slack threads.',
    stage: 'Technical Review',
    stageNumber: 2,
    totalStages: 3,
    status: 'under-review',
    reviewers: ['Platform Engineering', 'Security'],
    daysInReview: 5,
  },
  {
    id: 'sub-002',
    name: 'Sales Coach AI',
    submittedBy: 'Victor Lin',
    submittedByEmail: 'victor.lin@company.internal',
    submittedByTeam: 'Revenue Operations',
    submissionDate: '2026-04-10',
    category: 'Support',
    description: 'Real-time coaching for sales reps during customer calls with objection handling suggestions.',
    stage: 'Security Review',
    stageNumber: 3,
    totalStages: 3,
    status: 'under-review',
    reviewers: ['Security', 'Legal'],
    daysInReview: 3,
  },
  {
    id: 'sub-003',
    name: 'Data Contract Validator',
    submittedBy: 'Hana Tanaka',
    submittedByEmail: 'hana.tanaka@company.internal',
    submittedByTeam: 'Data Platform',
    submissionDate: '2026-04-11',
    category: 'Data',
    description: 'Validate upstream data contracts and detect schema drift before production ingestion.',
    stage: 'Governance Review',
    stageNumber: 1,
    totalStages: 3,
    status: 'pending',
    reviewers: ['Data Governance'],
    daysInReview: 2,
  },
  {
    id: 'sub-004',
    name: 'PR Conflict Resolver',
    submittedBy: 'Marcus Okonkwo',
    submittedByEmail: 'marcus.o@company.internal',
    submittedByTeam: 'Backend Services',
    submissionDate: '2026-04-01',
    category: 'Engineering',
    description: 'Auto-resolve simple merge conflicts using semantic analysis of the changed code.',
    stage: 'Rejected',
    stageNumber: 0,
    totalStages: 3,
    status: 'rejected',
    reviewers: ['Platform Engineering'],
    daysInReview: 12,
    rejectionReason: 'Overlaps significantly with CodeReview AI capabilities. Recommend merging as a feature.',
  },
]

/* ───────────────────────── Activity Feed ───────────────────────── */

export const activityFeed = [
  {
    id: 'act-001',
    type: 'approved',
    actor: 'Priya Kumar',
    actorTeam: 'Platform Engineering',
    action: 'approved',
    target: 'Release Note Writer v1.4.2',
    targetType: 'agent-version',
    timestamp: '2026-04-13T09:42:00Z',
    relativeTime: '2 hours ago',
  },
  {
    id: 'act-002',
    type: 'submitted',
    actor: 'Hana Tanaka',
    actorTeam: 'Data Platform',
    action: 'submitted',
    target: 'Data Contract Validator',
    targetType: 'agent',
    timestamp: '2026-04-13T07:15:00Z',
    relativeTime: '4 hours ago',
  },
  {
    id: 'act-003',
    type: 'updated',
    actor: 'Alex Rivera',
    actorTeam: 'Platform Engineering',
    action: 'published',
    target: 'CodeReview AI v3.2.1',
    targetType: 'release',
    timestamp: '2026-04-12T18:30:00Z',
    relativeTime: '1 day ago',
  },
  {
    id: 'act-004',
    type: 'lifecycle',
    actor: 'Nina Valdez',
    actorTeam: 'Security',
    action: 'moved to Active',
    target: 'ComplianceChecker',
    targetType: 'agent',
    timestamp: '2026-04-12T14:22:00Z',
    relativeTime: '1 day ago',
  },
  {
    id: 'act-005',
    type: 'deprecated',
    actor: 'Sarah Miller',
    actorTeam: 'SRE',
    action: 'deprecated',
    target: 'Legacy Runbook Reader',
    targetType: 'agent',
    timestamp: '2026-04-11T11:05:00Z',
    relativeTime: '2 days ago',
  },
  {
    id: 'act-006',
    type: 'approved',
    actor: 'Emma Johansson',
    actorTeam: 'Governance',
    action: 'approved',
    target: 'TestGen AI v2.4.0',
    targetType: 'agent-version',
    timestamp: '2026-04-10T16:48:00Z',
    relativeTime: '3 days ago',
  },
  {
    id: 'act-007',
    type: 'rejected',
    actor: 'Platform Review Board',
    actorTeam: 'Governance',
    action: 'rejected',
    target: 'PR Conflict Resolver',
    targetType: 'submission',
    timestamp: '2026-04-09T10:00:00Z',
    relativeTime: '4 days ago',
  },
  {
    id: 'act-008',
    type: 'submitted',
    actor: 'Victor Lin',
    actorTeam: 'Revenue Operations',
    action: 'submitted',
    target: 'Sales Coach AI',
    targetType: 'agent',
    timestamp: '2026-04-08T13:20:00Z',
    relativeTime: '5 days ago',
  },
]

/* ───────────────────────── Compliance & Risk ───────────────────────── */

export const complianceFlags = {
  missingDocumentation: ['customer-insights-ai', 'legal-contract-analyzer'],
  missingOwner: [],
  flaggedAgents: [
    {
      agentId: 'threat-hunter-pro',
      issue: 'Pending SOC2 evidence bundle refresh (due 2026-04-30)',
      severity: 'medium',
    },
    {
      agentId: 'compliance-checker',
      issue: 'GDPR module still in Experimental — monitor adoption',
      severity: 'low',
    },
  ],
  staleReviews: ['release-note-writer'],
}

/* ───────────────────────── Health Scores ───────────────────────── */

export const agentHealth = {
  'code-review-ai': { healthScore: 96, uptime: 99.98, trend: 'up', incidents: 0, lastIncident: null },
  'deploy-guard': { healthScore: 94, uptime: 99.95, trend: 'stable', incidents: 1, lastIncident: '2026-03-28' },
  'release-note-writer': { healthScore: 91, uptime: 99.9, trend: 'up', incidents: 0, lastIncident: null },
  'test-gen-ai': { healthScore: 92, uptime: 99.92, trend: 'up', incidents: 0, lastIncident: null },
  'iam-access-auditor': { healthScore: 89, uptime: 99.85, trend: 'stable', incidents: 2, lastIncident: '2026-04-02' },
  'threat-hunter-pro': { healthScore: 88, uptime: 99.82, trend: 'down', incidents: 3, lastIncident: '2026-04-09' },
  'compliance-checker': { healthScore: 87, uptime: 99.8, trend: 'stable', incidents: 1, lastIncident: '2026-03-15' },
  'support-bot-360': { healthScore: 94, uptime: 99.94, trend: 'up', incidents: 1, lastIncident: '2026-03-20' },
  'data-insight-analyst': { healthScore: 90, uptime: 99.88, trend: 'up', incidents: 2, lastIncident: '2026-04-05' },
  'customer-insights-ai': { healthScore: 86, uptime: 99.75, trend: 'stable', incidents: 2, lastIncident: '2026-03-30' },
  'ops-runbook-ai': { healthScore: 93, uptime: 99.93, trend: 'up', incidents: 0, lastIncident: null },
  'cloud-cost-optimizer': { healthScore: 95, uptime: 99.96, trend: 'up', incidents: 0, lastIncident: null },
  'legal-contract-analyzer': { healthScore: 85, uptime: 99.7, trend: 'stable', incidents: 1, lastIncident: '2026-04-01' },
  'meeting-mind': { healthScore: 89, uptime: 99.86, trend: 'up', incidents: 1, lastIncident: '2026-03-25' },
  'hr-onboarding-buddy': { healthScore: 92, uptime: 99.91, trend: 'up', incidents: 0, lastIncident: null },
}

/* ───────────────────────── Agent Issues ───────────────────────── */

export const agentIssues = [
  {
    id: 'iss-001',
    agentId: 'threat-hunter-pro',
    title: 'False positive rate elevated on Okta anomaly detector',
    severity: 'high',
    status: 'investigating',
    reportedBy: 'Alex Fernandez',
    reportedDate: '2026-04-11',
  },
  {
    id: 'iss-002',
    agentId: 'meeting-mind',
    title: 'Google Meet beta: intermittent transcript sync issues',
    severity: 'medium',
    status: 'in-progress',
    reportedBy: 'Isabelle Torres',
    reportedDate: '2026-04-09',
  },
  {
    id: 'iss-003',
    agentId: 'customer-insights-ai',
    title: 'HubSpot integration edge case on deleted contacts',
    severity: 'low',
    status: 'triaged',
    reportedBy: 'Natasha Patel',
    reportedDate: '2026-04-07',
  },
]

/* ───────────────────────── Pending Updates ───────────────────────── */

export const pendingUpdates = [
  {
    id: 'upd-001',
    agentId: 'code-review-ai',
    version: '3.3.0',
    summary: 'Rust language support, dependency vulnerability scanner v2, improved ML-based refactor suggestions',
    status: 'pending-release',
    targetDate: '2026-04-25',
    author: 'Platform Engineering',
  },
  {
    id: 'upd-002',
    agentId: 'test-gen-ai',
    version: '2.5.0',
    summary: 'Playwright and Cypress support, improved BDD scenario generation',
    status: 'in-qa',
    targetDate: '2026-05-02',
    author: 'Quality Engineering',
  },
  {
    id: 'upd-003',
    agentId: 'release-note-writer',
    version: '1.5.0',
    summary: 'AI-generated executive summaries with sentiment awareness',
    status: 'pending-release',
    targetDate: '2026-04-20',
    author: 'Platform Engineering',
  },
]

/* ───────────────────────── Release Notes ───────────────────────── */

export const releaseNotes = [
  {
    id: 'rel-001',
    agentId: 'code-review-ai',
    agentName: 'CodeReview AI',
    version: '3.2.1',
    releaseDate: '2026-04-12',
    category: 'Engineering',
    summary: 'Go and Rust language support with improved ML suggestions.',
    features: [
      'Native Go language analysis with goroutine race detection',
      'Rust support including borrow checker hints',
      'AI-powered refactor suggestions now 35% faster',
    ],
    improvements: [
      'Reduced analysis time for large PRs by 22%',
      'Improved inline comment formatting on GitLab',
    ],
    fixes: [
      'Fixed false positive for Swift property wrappers',
      'Resolved timeout issue on PRs with > 400 files',
    ],
    author: 'Platform Engineering',
  },
  {
    id: 'rel-002',
    agentId: 'meeting-mind',
    agentName: 'MeetingMind',
    version: '6.2.1',
    releaseDate: '2026-04-08',
    category: 'Productivity',
    summary: 'Google Meet support in beta and better action item extraction.',
    features: [
      'Google Meet support (Beta, requires admin OAuth approval)',
      'Smarter action item extraction with owner inference',
    ],
    improvements: [
      'Summary generation 2x faster on long meetings',
      'Better handling of overlapping speakers',
    ],
    fixes: [
      'Fixed CRM field mapping for custom Salesforce objects',
    ],
    author: 'Productivity Team',
  },
  {
    id: 'rel-003',
    agentId: 'compliance-checker',
    agentName: 'ComplianceChecker',
    version: '1.5.0',
    releaseDate: '2026-04-03',
    category: 'Security',
    summary: 'GDPR and PCI-DSS framework mapping added (Experimental).',
    features: [
      'GDPR Article 30 data mapping (Experimental)',
      'PCI-DSS v4 control mapping (Experimental)',
      'Continuous evidence bundle generation',
    ],
    improvements: [
      'SOC2 control mapping accuracy improved to 98.5%',
    ],
    fixes: [
      'Fixed CSV export encoding for non-ASCII characters',
    ],
    author: 'Security & GRC',
  },
  {
    id: 'rel-004',
    agentId: 'cloud-cost-optimizer',
    agentName: 'Cloud Cost Optimizer',
    version: '3.0.0',
    releaseDate: '2026-03-28',
    category: 'Operations',
    summary: 'Major release — multi-cloud support and Terraform rightsizing.',
    features: [
      'Azure and GCP cost recommendations (AWS previously supported)',
      'Terraform rightsizing change generation',
      'Budget anomaly detection with Slack/Teams alerts',
    ],
    improvements: [
      'Reserved Instance recommendation engine rewritten',
      'Cost attribution by team, project, and service',
    ],
    fixes: [],
    author: 'Infrastructure Platform',
  },
  {
    id: 'rel-005',
    agentId: 'iam-access-auditor',
    agentName: 'IAM Access Auditor',
    version: '1.8.0',
    releaseDate: '2026-03-22',
    category: 'IAM',
    summary: 'Privilege escalation detection and SOC2 evidence automation.',
    features: [
      'Real-time privilege escalation detection across IdPs',
      'Automated SOC2 evidence bundle generation',
      'Drift alerts for role binding changes',
    ],
    improvements: [
      'Scan performance improved 3x on large orgs',
    ],
    fixes: [
      'Fixed session token expiry handling',
    ],
    author: 'Identity & Access',
  },
  {
    id: 'rel-006',
    agentId: 'data-insight-analyst',
    agentName: 'DataInsight Analyst',
    version: '3.1.0',
    releaseDate: '2026-03-15',
    category: 'Data',
    summary: 'Natural language querying with dbt semantic layer support.',
    features: [
      'dbt semantic layer integration for accurate metrics',
      'Chart auto-selection based on query type',
    ],
    improvements: [
      'Query generation accuracy improved to 94%',
      'Anomaly detection now runs on schedule',
    ],
    fixes: [],
    author: 'Data Platform',
  },
]

/* ───────────────────────── Growth / Adoption ───────────────────────── */

export const growthMetrics = {
  totalLaunches: 186240,
  totalLaunchesChange: '+23% vs last month',
  totalDownloads: 42180,
  totalDownloadsChange: '+18% vs last month',
  totalUsers: 1840,
  totalUsersChange: '+312 this month',
  totalTeamsAdopting: 18,
  totalTeamsChange: '+3 this quarter',
  hoursSavedPerWeek: 3200,
  productionAgents: 22,
}

export const teamAdoption = [
  { team: 'Platform Engineering', agentsUsing: 8, launches: 42180, favorites: 62, trend: 'up' },
  { team: 'Security', agentsUsing: 6, launches: 28340, favorites: 48, trend: 'up' },
  { team: 'Quality Engineering', agentsUsing: 5, launches: 21820, favorites: 35, trend: 'up' },
  { team: 'SRE', agentsUsing: 7, launches: 24510, favorites: 41, trend: 'stable' },
  { team: 'Customer Support', agentsUsing: 4, launches: 19200, favorites: 28, trend: 'up' },
  { team: 'Data Analytics', agentsUsing: 5, launches: 18640, favorites: 31, trend: 'up' },
  { team: 'Product', agentsUsing: 3, launches: 12850, favorites: 24, trend: 'up' },
  { team: 'HR', agentsUsing: 2, launches: 8420, favorites: 18, trend: 'up' },
  { team: 'Finance', agentsUsing: 3, launches: 7410, favorites: 14, trend: 'stable' },
  { team: 'Legal', agentsUsing: 2, launches: 2870, favorites: 9, trend: 'up' },
]

export const growthCollections = [
  {
    id: 'fastest-growing',
    label: 'Fastest Growing',
    description: 'Agents with the steepest adoption curves in the last 30 days',
    icon: 'TrendingUp',
    getAgents: () => [...agents].sort((a, b) => b.launchCount - a.launchCount).slice(0, 6),
  },
  {
    id: 'top-rated',
    label: 'Top Rated',
    description: 'Highest rated agents across all categories',
    icon: 'Star',
    getAgents: () => [...agents].sort((a, b) => b.rating - a.rating).slice(0, 6),
  },
  {
    id: 'most-used',
    label: 'Most Used',
    description: 'Agents launched by the most teams',
    icon: 'Rocket',
    getAgents: () => agents.filter((a) => a.isMostUsed).slice(0, 6),
  },
  {
    id: 'new-this-month',
    label: 'New This Month',
    description: 'Recently launched or updated agents',
    icon: 'Sparkles',
    getAgents: () =>
      [...agents]
        .filter((a) => a.isNew || new Date(a.updatedAt) > new Date('2024-11-01'))
        .slice(0, 6),
  },
]

export const successHighlights = [
  {
    id: 'success-01',
    agentId: 'cloud-cost-optimizer',
    team: 'Infrastructure Platform',
    headline: '$340K quarterly cloud savings',
    story: 'Rolled out Cloud Cost Optimizer across all 14 AWS accounts. Identified 23 rightsizing opportunities and 3-year RI commitments that reduced spend by $340K in Q1.',
    metrics: [
      { label: 'Savings', value: '$340K', sub: 'per quarter' },
      { label: 'Accounts', value: '14', sub: 'scanned' },
    ],
  },
  {
    id: 'success-02',
    agentId: 'code-review-ai',
    team: 'Backend Services',
    headline: '60% faster PR review cycles',
    story: 'Integrated CodeReview AI into all backend repos. Cycle time dropped from 4 hours to 45 minutes, new engineers onboarded faster, zero critical security findings in production for 90 days.',
    metrics: [
      { label: 'Cycle time', value: '−81%', sub: 'reduction' },
      { label: 'Security findings', value: '0', sub: 'in prod' },
    ],
  },
  {
    id: 'success-03',
    agentId: 'ops-runbook-ai',
    team: 'SRE',
    headline: 'MTTR down from 45 to 15 minutes',
    story: 'Auto-attached runbook retrieval to every PagerDuty alert. On-call engineers now have correlated change history and suggested commands within 10 seconds of alert firing.',
    metrics: [
      { label: 'MTTR', value: '−67%', sub: 'P2 incidents' },
      { label: 'On-call pages', value: '−34%', sub: 'less burden' },
    ],
  },
  {
    id: 'success-04',
    agentId: 'support-bot-360',
    team: 'Customer Support',
    headline: 'First-contact resolution +24 pts',
    story: 'Deployed SupportBot 360 across all support tiers. First-contact resolution jumped from 58% to 82%, customer satisfaction up 31%, agent burnout measurably reduced.',
    metrics: [
      { label: 'FCR', value: '+24 pts', sub: '58% → 82%' },
      { label: 'CSAT', value: '+31%', sub: 'YoY' },
    ],
  },
]

/* ───────────────────────── Form options ───────────────────────── */

export const CATEGORIES = ['Engineering', 'QA', 'IAM', 'Security', 'Support', 'Data', 'Operations', 'Productivity']
export const ACCESS_TYPES = ['Open', 'Restricted', 'Request-based']
export const SUBMISSION_LIFECYCLE_OPTIONS = ['Draft', 'Pilot', 'Approved']

/* ───────────────────────── Helpers ───────────────────────── */

export function getAgentHealth(agentId) {
  return agentHealth[agentId] || { healthScore: 88, uptime: 99.8, trend: 'stable', incidents: 0, lastIncident: null }
}

export function getIssuesForAgent(agentId) {
  return agentIssues.filter((i) => i.agentId === agentId)
}

export function getReleasesForAgent(agentId) {
  return releaseNotes.filter((r) => r.agentId === agentId)
}
