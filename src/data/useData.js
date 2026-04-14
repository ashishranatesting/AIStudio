/**
 * Use-oriented data for agents: example prompts, documentation,
 * downloadable assets, quick-start steps, and sandbox/demo flags.
 * Keyed by agent ID.
 */

const GENERIC_DOCS = [
  { label: 'Getting Started', type: 'Guide', url: '#' },
  { label: 'API Reference', type: 'Reference', url: '#' },
  { label: 'Best Practices', type: 'Playbook', url: '#' },
]

export const useData = {
  'code-review-ai': {
    examplePrompts: [
      {
        id: 'cr-p1',
        title: 'Security-focused PR review',
        prompt: 'Review this PR for OWASP Top 10 vulnerabilities, secrets exposure, and insecure dependencies. Flag findings as critical/high/medium with remediation suggestions.',
      },
      {
        id: 'cr-p2',
        title: 'Code quality audit',
        prompt: 'Analyze this pull request for code smells, cyclomatic complexity, and adherence to our team style guide. Suggest refactors where complexity > 10.',
      },
      {
        id: 'cr-p3',
        title: 'New-hire onboarding review',
        prompt: 'Perform an explanatory review for a junior engineer. Focus on explaining why, not just what, and include links to internal coding standards.',
      },
    ],
    sampleInputJson: `{
  "prUrl": "https://github.com/acme/payments/pull/4213",
  "rulesetId": "backend-strict",
  "severityThreshold": "medium"
}`,
    sampleOutput: `✓ Review complete — 8 findings (2 high, 4 medium, 2 low)

HIGH · src/auth/token.ts:47
  Potential SQL injection — user input concatenated into query
  Suggested fix: Use parameterized query (prisma.user.findUnique)

HIGH · src/api/webhook.ts:112
  Missing signature verification on webhook endpoint
  Suggested fix: Verify HMAC-SHA256 against X-Signature header

MEDIUM · src/utils/hash.ts:23
  Weak hash algorithm (MD5) — use SHA-256 or Argon2 for passwords

Quality Score: 76 / 100 · Recommended action: Approve with changes`,
    quickStartSteps: [
      'Connect your GitHub/GitLab organization in Settings → Integrations',
      'Install the CodeReview AI webhook on repositories you want to scan',
      'Choose a ruleset (default: balanced) or configure a team-specific profile',
      'Open or update a PR — findings appear as inline comments within 30 seconds',
    ],
    documentationLinks: [
      { label: 'Integration Setup Guide', type: 'Guide', url: '#' },
      { label: 'Ruleset Configuration', type: 'Reference', url: '#' },
      { label: 'Custom Rules API', type: 'API Docs', url: '#' },
      { label: 'Migration from SonarQube', type: 'Playbook', url: '#' },
    ],
    downloadableAssets: [
      { name: 'codereview-config.yaml', type: 'Config', size: '4.2 KB', description: 'Default ruleset configuration' },
      { name: 'Prompt Pack v3', type: 'Prompts', size: '12 KB', description: '18 curated review prompts for different languages' },
      { name: 'CI Integration Templates', type: 'Templates', size: '8 KB', description: 'GitHub Actions, GitLab CI, Azure Pipelines snippets' },
    ],
    configPackageName: 'codereview-ai-v3.2.1',
    promptPackName: 'CodeReview Prompt Pack v3',
    promptPackSize: 18,
    promptPackCategories: ['Security', 'Performance', 'Readability', 'Testing'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'deploy-guard': {
    examplePrompts: [
      {
        id: 'dg-p1',
        title: 'Pre-deployment risk analysis',
        prompt: 'Analyze this deployment manifest for risk factors. Consider change combinations, blast radius, business calendar, and current service health.',
      },
      {
        id: 'dg-p2',
        title: 'CAB report generation',
        prompt: 'Generate a Change Advisory Board report for this production deployment including rollback plan and affected services.',
      },
    ],
    sampleInputJson: `{
  "manifest": "deploy-prod-2024-11.yaml",
  "targetEnv": "prod",
  "changeTicket": "CHG-00482"
}`,
    sampleOutput: `⚠ DeployGuard Analysis Complete · Risk Score: 68/100 (MEDIUM)

Blast Radius: 4 downstream services
  - payments-api (critical)
  - notification-service
  - reporting-gateway
  - audit-log-processor

Risk Factors:
  • Friday 4pm deployment window (−8 points)
  • 3 concurrent changes in same dependency graph (−12 points)
  • Payments service has pending P2 incident (−12 points)

Recommendation: Defer to Monday morning OR deploy to canary first with 30-min soak period.
Rollback plan: Revert to tag v2.3.0 · Estimated rollback time: 4 min`,
    quickStartSteps: [
      'Connect your CI/CD platform (Jenkins, GitHub Actions, ArgoCD)',
      'Point DeployGuard at your service dependency CMDB',
      'Configure risk threshold gates in your pipeline',
      'Trigger a test deployment — risk report appears before the deploy step',
    ],
    documentationLinks: [
      { label: 'Pipeline Integration', type: 'Guide', url: '#' },
      { label: 'Risk Scoring Model', type: 'Reference', url: '#' },
      { label: 'CAB Report Templates', type: 'Templates', url: '#' },
    ],
    downloadableAssets: [
      { name: 'deployguard-config.yaml', type: 'Config', size: '3.1 KB', description: 'Risk threshold defaults' },
      { name: 'CAB Report Template', type: 'Template', size: '18 KB', description: 'Fillable Change Advisory Board PDF template' },
    ],
    configPackageName: 'deployguard-v2.3.1',
    promptPackName: 'DeployGuard Prompt Pack v2',
    promptPackSize: 10,
    promptPackCategories: ['Risk Assessment', 'Change Management', 'Incident Response'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: false,
  },

  'release-note-writer': {
    examplePrompts: [
      {
        id: 'rnw-p1',
        title: 'Executive release summary',
        prompt: 'Generate an executive summary of the v2.1.0 release. Focus on business impact and customer-facing changes. Keep it under 200 words.',
      },
      {
        id: 'rnw-p2',
        title: 'Developer changelog',
        prompt: 'Generate a developer changelog for the range v2.0.0..v2.1.0 grouped by feature, fix, and breaking change.',
      },
    ],
    sampleInputJson: `{
  "versionRange": "v2.0.0..v2.1.0",
  "audience": "developer",
  "repoUrl": "github.com/acme/platform"
}`,
    sampleOutput: `# Release v2.1.0 — November 20, 2024

## ✨ Features
- **OAuth 2.1 support** — New authentication flow with PKCE (#3421)
- **Webhook retries** — Failed webhooks now retry with exponential backoff (#3456)
- **Dashboard API v2** — New endpoint /api/v2/metrics with aggregation support (#3478)

## 🐛 Bug Fixes
- Fix memory leak in connection pool under high load (#3445)
- Resolve race condition in background job scheduler (#3461)
- Correct timezone handling in daily digest emails (#3472)

## 💥 Breaking Changes
- Deprecated /api/v1/legacy-search endpoint (sunset 2025-03-01)

## 📦 Dependencies
- Upgraded node to 20.x LTS
- Updated postgres driver to 8.12`,
    quickStartSteps: [
      'Connect your git provider and ticket tracker (Jira/Linear)',
      'Select a version range (tags or branches)',
      'Pick your audience template: developer, product, or executive',
      'Generate — optionally auto-publish to Confluence or post to Slack',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'audience-templates.json', type: 'Templates', size: '6 KB', description: 'Developer, product, and exec templates' },
    ],
    configPackageName: 'release-note-writer-v1.4.2',
    promptPackName: 'Release Notes Prompt Pack',
    promptPackSize: 8,
    promptPackCategories: ['Developer', 'Product', 'Executive'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: false,
  },

  'test-gen-ai': {
    examplePrompts: [
      {
        id: 'tg-p1',
        title: 'Generate unit tests from requirements',
        prompt: 'Read this Jira ticket and generate a complete Jest test suite covering happy path, edge cases, and error handling.',
      },
      {
        id: 'tg-p2',
        title: 'BDD scenario generation',
        prompt: 'Generate Gherkin scenarios for this user story, including Given/When/Then for each acceptance criterion.',
      },
      {
        id: 'tg-p3',
        title: 'Coverage gap analysis',
        prompt: 'Analyze test coverage for this module and generate tests for untested branches.',
      },
    ],
    sampleInputJson: `{
  "source": "jira://PROJ-4812",
  "framework": "jest",
  "targetCoverage": 85
}`,
    sampleOutput: `✓ Generated 24 test cases across 4 test files

payments.service.test.ts (8 tests, 92% coverage)
  ✓ should create a payment with valid inputs
  ✓ should reject negative amounts
  ✓ should handle currency conversion edge cases
  ✓ should retry on network failure (3 attempts)
  ✓ should emit payment.created event
  ... 3 more

payments.validator.test.ts (6 tests, 100% coverage)
webhook.handler.test.ts (5 tests, 88% coverage)
payment.types.test.ts (5 tests, 95% coverage)

Coverage gap analysis: Missing tests for refund workflow (lines 234-267)`,
    quickStartSteps: [
      'Point TestGen AI at your source code, Jira tickets, or requirements doc',
      'Choose your test framework (Jest, PyTest, JUnit, NUnit, Go test)',
      'Set target coverage threshold',
      'Review generated tests, commit, and run in CI',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'testgen-config.yaml', type: 'Config', size: '2.8 KB', description: 'Framework and coverage defaults' },
      { name: 'BDD Prompt Pack', type: 'Prompts', size: '9 KB', description: 'Gherkin scenario templates' },
    ],
    configPackageName: 'testgen-ai-v2.4.0',
    promptPackName: 'TestGen Prompt Pack',
    promptPackSize: 14,
    promptPackCategories: ['Unit', 'Integration', 'BDD', 'Edge Cases'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'iam-access-auditor': {
    examplePrompts: [
      {
        id: 'iam-p1',
        title: 'Quarterly access review',
        prompt: 'Generate a quarterly access review for all privileged accounts. Flag any accounts with dormant sessions > 90 days or overly-permissive role bindings.',
      },
      {
        id: 'iam-p2',
        title: 'Privilege escalation detection',
        prompt: 'Scan the last 30 days of role binding changes for privilege escalations and compile evidence for the SOC2 audit.',
      },
    ],
    sampleInputJson: `{
  "scope": "privileged",
  "window": "90d",
  "exportFormat": "soc2-bundle"
}`,
    sampleOutput: `🔐 Access Audit Complete — 342 accounts scanned

Findings:
  ⚠ 14 overly-permissive role bindings (admin where editor would suffice)
  ⚠ 8 dormant accounts (no activity 90+ days)
  ⚠ 3 service accounts with stale credentials (rotate required)
  ✓ 0 unauthorized privilege escalations detected

Evidence Bundle: soc2-q4-2024.zip (ready for download)
Recommended remediations: 22 actions queued for review`,
    quickStartSteps: [
      'Connect your identity provider (Okta, Azure AD, Google Workspace)',
      'Grant read-only access to IAM role bindings and audit logs',
      'Configure policy thresholds and baseline roles',
      'Run your first scan — drift alerts enable automatically',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'iam-policy-baseline.json', type: 'Policy', size: '11 KB', description: 'Standard least-privilege baseline' },
      { name: 'SOC2 Evidence Template', type: 'Template', size: '24 KB', description: 'Audit-ready evidence bundle structure' },
    ],
    configPackageName: 'iam-access-auditor-v1.8',
    promptPackName: 'IAM Audit Prompt Pack',
    promptPackSize: 12,
    promptPackCategories: ['Access Review', 'Privilege Escalation', 'SOC2', 'Drift Detection'],
    demoAvailable: false,
    sandboxAvailable: false,
    requiresAccessRequest: true,
  },

  'threat-hunter-pro': {
    examplePrompts: [
      {
        id: 'th-p1',
        title: 'Anomaly hunt on authentication logs',
        prompt: 'Hunt for behavioral anomalies in the last 24 hours of authentication logs. Correlate across Okta, VPN, and AWS CloudTrail.',
      },
      {
        id: 'th-p2',
        title: 'Lateral movement detection',
        prompt: 'Detect possible lateral movement patterns in the production environment over the past 48 hours.',
      },
    ],
    sampleInputJson: `{
  "huntType": "auth-anomaly",
  "window": "24h",
  "sources": ["okta", "cloudtrail", "vpn"]
}`,
    sampleOutput: `🎯 Threat Hunt Complete — 3 high-priority signals identified

CRITICAL · Impossible travel detected
  User: marcus.o@acme.internal
  Login 1: 09:42 UTC from Seattle, WA (trusted device)
  Login 2: 10:01 UTC from Lagos, Nigeria (unknown device)
  Recommended action: Force re-auth + security team review

HIGH · Brute force pattern (blocked)
  Target: /api/auth/login
  Source: 45.142.212.0/24 · 412 attempts in 8 min
  Status: WAF blocked · Added to deny list

MEDIUM · Unusual privileged command
  User: svc-deploy (service account)
  Command: kubectl delete namespace production
  Context: No associated change ticket`,
    quickStartSteps: [
      'Connect log sources (SIEM, CloudTrail, Okta, endpoint telemetry)',
      'Tune behavioral baselines for your environment (~3 week learning period)',
      'Configure alert routing to SOC triage queue',
      'Run a test hunt — alerts flow to your SOC console',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'threat-hunter-config.yaml', type: 'Config', size: '5.4 KB', description: 'Detection baselines and thresholds' },
    ],
    configPackageName: 'threat-hunter-pro-v2.1',
    promptPackName: 'Threat Hunt Prompt Pack',
    promptPackSize: 20,
    promptPackCategories: ['Anomaly Detection', 'Lateral Movement', 'Credential Abuse', 'Insider Threat'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: true,
  },

  'compliance-checker': {
    examplePrompts: [
      {
        id: 'cc-p1',
        title: 'SOC2 control check',
        prompt: 'Run a SOC2 Type II control check against our current infrastructure and generate an evidence bundle.',
      },
      {
        id: 'cc-p2',
        title: 'GDPR data mapping',
        prompt: 'Map all PII data flows across our services and identify any compliance gaps against GDPR Article 30 requirements.',
      },
    ],
    sampleInputJson: `{
  "framework": "soc2-type2",
  "scope": "prod",
  "generateEvidence": true
}`,
    sampleOutput: `📋 Compliance Scan — SOC2 Type II

Control Status:
  ✓ 142 controls passing
  ⚠ 8 controls require attention
  ✗ 2 controls failing

Failing:
  CC6.1 — Logical access controls not consistently enforced on 3 S3 buckets
  CC7.2 — Security monitoring coverage gap in staging environment

Evidence bundle: soc2-q4-2024-evidence.zip (482 files)
Ready for auditor review`,
    quickStartSteps: [
      'Select your compliance framework(s): SOC2, NIST-CSF, GDPR, PCI-DSS',
      'Connect your cloud accounts and IAM',
      'Configure control mappings and exclusions',
      'Run your first scan and export the evidence bundle',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'soc2-mapping.json', type: 'Mapping', size: '32 KB', description: 'SOC2 Type II control mapping' },
      { name: 'evidence-bundle-template.zip', type: 'Template', size: '156 KB', description: 'Standard evidence folder structure' },
    ],
    configPackageName: 'compliance-checker-v1.5',
    promptPackName: 'Compliance Prompt Pack',
    promptPackSize: 16,
    promptPackCategories: ['SOC2', 'NIST-CSF', 'GDPR', 'PCI-DSS'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: true,
  },

  'support-bot-360': {
    examplePrompts: [
      {
        id: 'sb-p1',
        title: 'Handle customer inquiry',
        prompt: 'Respond to this customer support ticket using our knowledge base. Escalate if sentiment is negative or issue involves billing.',
      },
      {
        id: 'sb-p2',
        title: 'Multilingual ticket triage',
        prompt: 'Triage these 10 incoming tickets across English, Spanish, and Portuguese. Categorize, tag, and suggest initial response.',
      },
    ],
    sampleInputJson: `{
  "ticketId": "TKT-48291",
  "channel": "email",
  "tone": "professional"
}`,
    sampleOutput: `Response drafted for TKT-48291:

"Hi Sarah,

Thanks for reaching out. I see you're having trouble accessing the reporting dashboard after the latest update.

This is a known issue we're actively working on — our team identified a caching problem and we expect to have a fix deployed by end of day tomorrow.

In the meantime, you can access the legacy dashboard at /reports/legacy to continue your work. I've also added a note to your account so we can follow up once the fix is live.

Best regards,
The Support Team"

Sentiment: Neutral · Category: Technical Issue · Escalate: No`,
    quickStartSteps: [
      'Connect your ticketing platform (Zendesk, Intercom, ServiceNow)',
      'Import your knowledge base and FAQ articles',
      'Configure tone, escalation rules, and supported languages',
      'Enable deflection for Tier 1 categories — monitor the first week closely',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'tone-templates.json', type: 'Templates', size: '18 KB', description: 'Professional, friendly, and empathetic tone presets' },
      { name: 'escalation-rules.yaml', type: 'Config', size: '4 KB', description: 'Default escalation decision tree' },
    ],
    configPackageName: 'support-bot-360-v4.0',
    promptPackName: 'Support Prompt Pack',
    promptPackSize: 22,
    promptPackCategories: ['Tier 1', 'Escalation', 'Multilingual', 'Sentiment'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'data-insight-analyst': {
    examplePrompts: [
      {
        id: 'da-p1',
        title: 'Weekly KPI brief',
        prompt: 'Generate a natural language summary of this week\'s KPIs. Highlight anomalies and compare to prior 4 weeks.',
      },
      {
        id: 'da-p2',
        title: 'Ad-hoc business question',
        prompt: 'Which product categories had the highest growth last quarter and what drove it? Include a chart.',
      },
    ],
    sampleInputJson: `{
  "dataSource": "warehouse://snowflake/analytics",
  "question": "Weekly revenue trend by region",
  "outputFormat": "dashboard"
}`,
    sampleOutput: `📊 Weekly KPI Brief — Week of Nov 18, 2024

Overall Revenue: $4.82M (+12% WoW, +23% YoY) ✓
Active Users: 142K (+8% WoW)
Conversion: 3.4% (−0.2 pts WoW — investigate)

🚨 Anomaly Detected:
  EMEA region saw a 34% WoW spike in signups
  Likely driver: New partnership campaign launched Monday
  Recommended action: Monitor activation rates this week

Top-performing segment: Enterprise (+18% WoW)
Underperforming: SMB APAC (−4% WoW)`,
    quickStartSteps: [
      'Connect your data warehouse (Snowflake, BigQuery, Redshift)',
      'Point the agent at your semantic layer or dbt models',
      'Configure PII masking and row-level security rules',
      'Ask your first question in plain English',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'dashboard-templates.json', type: 'Templates', size: '28 KB', description: 'KPI brief, exec summary, and ops dashboards' },
      { name: 'semantic-layer-guide.pdf', type: 'Guide', size: '320 KB', description: 'Best practices for dbt + Data Insight Analyst' },
    ],
    configPackageName: 'data-insight-analyst-v3.1',
    promptPackName: 'Analytics Prompt Pack',
    promptPackSize: 15,
    promptPackCategories: ['KPI Briefs', 'Anomaly Detection', 'Ad-hoc Queries', 'Executive Summaries'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'customer-insights-ai': {
    examplePrompts: [
      {
        id: 'ci-p1',
        title: 'Churn risk analysis',
        prompt: 'Identify customers at high risk of churning in the next 30 days. Include health score factors and recommended actions.',
      },
      {
        id: 'ci-p2',
        title: 'Segment generation',
        prompt: 'Generate 5 high-value customer segments based on behavior and usage patterns for targeted campaigns.',
      },
    ],
    sampleInputJson: `{
  "analysis": "churn-risk",
  "lookback": "90d",
  "minContractValue": 50000
}`,
    sampleOutput: `🎯 Churn Risk Analysis — 23 high-risk accounts identified

CRITICAL RISK · Acme Inc. ($840K ARR)
  Health score: 32/100 (was 78 · 30d ago)
  Factors: Support ticket spike (+420%), feature usage drop (−61%)
  Recommended: Executive outreach within 48h

HIGH RISK · 7 accounts ($2.1M total ARR)
  Common pattern: Usage decline + contract renewal < 60 days away
  Recommended: Product QBR with value review

Summary: $8.4M ARR at risk · Suggested CSM actions: 23 tasks created`,
    quickStartSteps: [
      'Connect your CRM (Salesforce, HubSpot)',
      'Integrate product usage data from your event pipeline',
      'Configure health score weights for your business',
      'Enable automatic churn alerts for CSMs',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'health-score-model.json', type: 'Model', size: '8 KB', description: 'Customer health scoring weights' },
    ],
    configPackageName: 'customer-insights-ai-v2.2',
    promptPackName: 'Customer Insights Prompt Pack',
    promptPackSize: 12,
    promptPackCategories: ['Churn', 'Segmentation', 'Persona', 'Expansion'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: true,
  },

  'ops-runbook-ai': {
    examplePrompts: [
      {
        id: 'or-p1',
        title: 'Execute incident runbook',
        prompt: 'An alert fired for payments-api high latency. Pull the relevant runbook and correlate with recent deployments.',
      },
      {
        id: 'or-p2',
        title: 'Generate runbook from incident',
        prompt: 'Generate a new runbook from this post-mortem report and add it to the library.',
      },
    ],
    sampleInputJson: `{
  "alert": "payments-api-latency-p99",
  "service": "payments-api",
  "correlateChanges": true
}`,
    sampleOutput: `🚨 Runbook Retrieved: payments-api latency response

Related Recent Changes:
  • Deploy v4.12.1 at 14:23 UTC (23 min ago) — CANDIDATE ROOT CAUSE
  • Config change: connection pool size (16 → 8) · 28 min ago

Recommended Immediate Actions:
  1. Check connection pool utilization in Grafana
  2. If > 80%, revert config change (one-liner command below)
  3. If no resolution, rollback deploy v4.12.1

Rollback Command:
  kubectl rollout undo deployment/payments-api -n prod

Similar historical incidents: 3 (all resolved by rollback)
Suggested next: Check payment success rate dashboard`,
    quickStartSteps: [
      'Connect PagerDuty and your monitoring tools',
      'Import existing runbooks and post-mortem history',
      'Configure change correlation (link to your CI/CD)',
      'Set up auto-attachment to incident channels',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'runbook-templates.md', type: 'Templates', size: '22 KB', description: 'Standard runbook structure templates' },
    ],
    configPackageName: 'ops-runbook-ai-v2.5',
    promptPackName: 'Ops Runbook Prompt Pack',
    promptPackSize: 16,
    promptPackCategories: ['Incident Response', 'Runbook Generation', 'Post-Mortem', 'Auto-Triage'],
    demoAvailable: true,
    sandboxAvailable: false,
    requiresAccessRequest: false,
  },

  'cloud-cost-optimizer': {
    examplePrompts: [
      {
        id: 'cc2-p1',
        title: 'Monthly cost optimization',
        prompt: 'Analyze our cloud spend across AWS, GCP, and Azure for the last month. Identify top 10 optimization opportunities.',
      },
      {
        id: 'cc2-p2',
        title: 'Reserved Instance planning',
        prompt: 'Recommend Reserved Instance and Savings Plan commitments based on the past 12 months of usage.',
      },
    ],
    sampleInputJson: `{
  "accounts": ["prod", "staging", "dev"],
  "window": "30d",
  "includeRightsizing": true
}`,
    sampleOutput: `💰 Cloud Cost Analysis — 30 day window

Current spend: $847,240 (AWS: 68% · GCP: 24% · Azure: 8%)
Potential savings identified: $142,800 / month (17%)

Top Opportunities:
  1. Rightsizing: 23 overprovisioned EC2 instances → $34K/mo
  2. Reserved Instances: Commit to 3yr RIs for stable workloads → $42K/mo
  3. S3 lifecycle: Move 2.1 PB to Glacier tier → $18K/mo
  4. Unused load balancers: 14 idle ALBs → $3K/mo
  5. Orphaned EBS volumes: 87 unattached → $2K/mo

Budget Anomaly Alert:
  ⚠ Lambda spend up 340% in us-east-1 last 48h
  Cause: Runaway retry loop in image-processor function`,
    quickStartSteps: [
      'Connect your cloud accounts (read-only cost/billing access)',
      'Tag resources with team/project labels for attribution',
      'Set budget thresholds and anomaly alerts',
      'Review first optimization report within 24 hours',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'cost-policies.yaml', type: 'Config', size: '6 KB', description: 'Default cost thresholds and anomaly rules' },
      { name: 'Terraform Rightsizing Snippets', type: 'Templates', size: '14 KB', description: 'Ready-to-use rightsizing changes' },
    ],
    configPackageName: 'cloud-cost-optimizer-v3.0',
    promptPackName: 'FinOps Prompt Pack',
    promptPackSize: 14,
    promptPackCategories: ['Rightsizing', 'RI Planning', 'Anomaly Detection', 'Budget Attribution'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'legal-contract-analyzer': {
    examplePrompts: [
      {
        id: 'lca-p1',
        title: 'Vendor contract risk review',
        prompt: 'Review this vendor SaaS agreement for high-risk clauses: liability caps, IP assignment, auto-renewal, and data handling.',
      },
      {
        id: 'lca-p2',
        title: 'NDA comparison',
        prompt: 'Compare this vendor NDA against our standard template and flag any deviations.',
      },
    ],
    sampleInputJson: `{
  "contractFile": "vendor-msa-acme.pdf",
  "reviewType": "risk-flagging",
  "compareAgainst": "standard-msa-v3"
}`,
    sampleOutput: `⚖ Contract Risk Review — vendor-msa-acme.pdf

HIGH RISK · Section 8.2 (IP Assignment)
  "All deliverables and derivative works become the sole property of Vendor..."
  Our standard requires joint ownership. Redlines attached.

HIGH RISK · Section 12.1 (Auto-Renewal)
  Auto-renewal with 180-day cancellation notice
  Recommend: Negotiate to 30-day notice

MEDIUM · Section 5.3 (Liability Cap)
  Liability capped at 6 months fees vs our standard 12 months

STANDARD · Payment terms, confidentiality, governing law

Recommendation: Request revisions on 2 high-risk items before signing
Attorney review required · Do not sign as-is`,
    quickStartSteps: [
      'Upload your standard contract templates for comparison',
      'Define your organization\'s risk preferences and required clauses',
      'Drop a contract into the inbox or email integration',
      'Receive risk report within 5 minutes (attorney oversight required)',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'risk-taxonomy.json', type: 'Policy', size: '9 KB', description: 'Default contract risk taxonomy' },
    ],
    configPackageName: 'legal-contract-analyzer-v1.8',
    promptPackName: 'Legal Prompt Pack',
    promptPackSize: 10,
    promptPackCategories: ['Vendor MSA', 'NDA', 'DPA', 'Employment'],
    demoAvailable: false,
    sandboxAvailable: false,
    requiresAccessRequest: true,
  },

  'meeting-mind': {
    examplePrompts: [
      {
        id: 'mm-p1',
        title: 'Meeting summary with action items',
        prompt: 'Summarize this product planning meeting. Extract decisions, action items with owners, and open questions.',
      },
      {
        id: 'mm-p2',
        title: 'Customer call → CRM',
        prompt: 'Summarize this customer call and update the Salesforce opportunity with next steps and sentiment.',
      },
    ],
    sampleInputJson: `{
  "meetingId": "zoom-4821",
  "outputs": ["summary", "actionItems", "crm-update"],
  "crmTarget": "salesforce"
}`,
    sampleOutput: `📝 Meeting Summary — Product Planning (45 min · 8 attendees)

Key Decisions:
  • Ship OAuth 2.1 in v2.1 release (targeting Dec 15)
  • Defer webhook retries feature to Q1 2025
  • Hire 2 senior backend engineers for payments team

Action Items:
  ☐ Priya: Draft OAuth migration guide by Nov 25
  ☐ Marcus: Spike on webhook retry architecture by Dec 5
  ☐ Ana: Update the hiring plan with Finance by Nov 22

Open Questions:
  • Will legal sign off on the new data retention policy?
  • How do we handle customers still on OAuth 1.0?

Sentiment: Positive · Energy: High · Next meeting: Nov 25, 2pm`,
    quickStartSteps: [
      'Connect Zoom, Teams, or Google Meet (requires IT admin OAuth)',
      'Enable MeetingMind on your calendar — opt-in per meeting',
      'Configure summary delivery: Slack DM, email, or Confluence page',
      'Join a meeting — transcript and summary land within 60s after it ends',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'summary-templates.json', type: 'Templates', size: '8 KB', description: 'Product, 1:1, customer-call summary templates' },
    ],
    configPackageName: 'meeting-mind-v6.2',
    promptPackName: 'MeetingMind Prompt Pack',
    promptPackSize: 11,
    promptPackCategories: ['Product', 'Customer Calls', '1:1s', 'Exec Briefs'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },

  'hr-onboarding-buddy': {
    examplePrompts: [
      {
        id: 'hr-p1',
        title: 'New hire first-week plan',
        prompt: 'Generate a personalized first-week onboarding plan for a new senior backend engineer joining the payments team.',
      },
      {
        id: 'hr-p2',
        title: 'Answer common new-hire question',
        prompt: 'A new hire is asking how to request access to production databases. Provide the standard answer with internal links.',
      },
    ],
    sampleInputJson: `{
  "newHireId": "emp-10482",
  "role": "Senior Backend Engineer",
  "team": "Payments",
  "startDate": "2024-11-25"
}`,
    sampleOutput: `🎉 Welcome Plan — Alex Chen (Senior Backend Engineer, Payments)

Day 1 (Nov 25):
  ☐ 9:00 — IT Setup + Equipment pickup
  ☐ 10:30 — HR Orientation (Conference Room B)
  ☐ 12:00 — Welcome lunch with team (manager: Priya K.)
  ☐ 14:00 — Intro to internal tools (AI Agent Hub walkthrough)
  ☐ 15:30 — Architecture overview session

Week 1 Goals:
  • Complete security training modules (SOC2 required)
  • Pair with 2 team members on a small bug fix
  • Deploy first PR to staging
  • Schedule 1:1 with manager

30/60/90 Day Milestones:
  30d: Ship first production PR · Complete onboarding modules
  60d: Lead a small feature end-to-end
  90d: Present at team demo day`,
    quickStartSteps: [
      'Connect your HRIS (Workday, BambooHR, etc.)',
      'Import your onboarding policies and IT setup runbooks',
      'Configure team-specific onboarding templates',
      'New hires get welcomed automatically from day 1',
    ],
    documentationLinks: GENERIC_DOCS,
    downloadableAssets: [
      { name: 'onboarding-templates.json', type: 'Templates', size: '32 KB', description: 'Role-specific onboarding plans' },
    ],
    configPackageName: 'hr-onboarding-buddy-v1.6',
    promptPackName: 'Onboarding Prompt Pack',
    promptPackSize: 14,
    promptPackCategories: ['Welcome Plans', 'Policy FAQ', 'IT Setup', 'Team-Specific'],
    demoAvailable: true,
    sandboxAvailable: true,
    requiresAccessRequest: false,
  },
}

const FALLBACK = {
  examplePrompts: [
    { id: 'f-p1', title: 'Run sample request', prompt: 'Execute a sample request against this agent with default inputs.' },
    { id: 'f-p2', title: 'Check capabilities', prompt: 'List the capabilities and expected input format for this agent.' },
  ],
  sampleInputJson: '{\n  "input": "sample request"\n}',
  sampleOutput: '✓ Agent executed successfully\n\nSample output would appear here based on the inputs provided.',
  quickStartSteps: [
    'Review the agent documentation',
    'Configure any required integrations',
    'Send a test request',
    'Review output and iterate',
  ],
  documentationLinks: GENERIC_DOCS,
  downloadableAssets: [
    { name: 'agent-config.yaml', type: 'Config', size: '3 KB', description: 'Default configuration' },
  ],
  configPackageName: 'agent-config-default',
  promptPackName: 'Starter Prompt Pack',
  promptPackSize: 6,
  promptPackCategories: ['General', 'Starter'],
  demoAvailable: false,
  sandboxAvailable: false,
  requiresAccessRequest: false,
}

export function getUseData(agentId) {
  return useData[agentId] || FALLBACK
}
