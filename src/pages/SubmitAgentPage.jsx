import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  UploadCloud, CheckCircle2, ChevronRight, Bot, User, Building2, Tag,
  Zap, GitBranch, FileText, Users, BarChart3, AlertTriangle, Shield,
  Lock, Wand2, Sparkles, X, Plus
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/components/layout/PageHeader'
import { CATEGORIES, ACCESS_TYPES, SUBMISSION_LIFECYCLE_OPTIONS } from '@/data/governanceData'
import { mockUser } from '@/data/navigation'
import { cn } from '@/lib/utils'

function FormSection({ icon: Icon, title, description, step, children }) {
  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-3 flex-row items-start gap-3 space-y-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-semibold text-foreground">{title}</CardTitle>
            {step && (
              <span className="text-[10px] font-mono rounded-full bg-muted px-1.5 py-0.5 text-muted-foreground">
                Step {step}
              </span>
            )}
          </div>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  )
}

function Field({ label, required, hint, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-foreground mb-1.5 flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </label>
      {children}
      {hint && <p className="text-[10px] text-muted-foreground mt-1">{hint}</p>}
    </div>
  )
}

const inputCls = 'w-full h-9 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring'
const textareaCls = 'w-full px-3 py-2 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring'

/* Reusable tag/chip input */
function ChipInput({ values, onChange, placeholder }) {
  const [text, setText] = useState('')
  const handleAdd = () => {
    const trimmed = text.trim()
    if (!trimmed || values.includes(trimmed)) return
    onChange([...values, trimmed])
    setText('')
  }
  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      handleAdd()
    }
  }
  return (
    <div>
      <div className="flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder}
          className={inputCls}
        />
        <Button type="button" variant="outline" size="sm" onClick={handleAdd} className="shrink-0 h-9 gap-1">
          <Plus className="h-3.5 w-3.5" />
          Add
        </Button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {values.map((v) => (
            <span key={v} className="inline-flex items-center gap-1 text-[11px] rounded-full bg-primary/10 border border-primary/20 text-primary px-2 py-0.5">
              {v}
              <button type="button" onClick={() => onChange(values.filter((x) => x !== v))} className="hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export function SubmitAgentPage() {
  const [form, setForm] = useState({
    name: '',
    shortDescription: '',
    longDescription: '',
    owner: mockUser.name,
    ownerTeam: mockUser.team,
    ownerContact: mockUser.email,
    category: CATEGORIES[0],
    tags: [],
    keyFeatures: [],
    supportedSystems: [],
    inputs: '',
    outputs: '',
    useCases: [],
    businessValue: '',
    limitations: '',
    securityNotes: '',
    complianceNotes: '',
    dependencies: [],
    accessType: ACCESS_TYPES[0],
    lifecycleStatus: SUBMISSION_LIFECYCLE_OPTIONS[0],
    documentationLinks: [],
    samplePrompts: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <Card>
          <CardContent className="pt-10 pb-10 text-center">
            <div className="h-16 w-16 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Submission received</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              <span className="font-semibold text-foreground">{form.name || 'Your agent'}</span> has been submitted for review. The platform team will evaluate it through our 3-step review process.
            </p>

            <div className="max-w-md mx-auto p-4 rounded-xl border border-border bg-muted/30 mb-6">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-muted-foreground">Review progress</span>
                <span className="font-semibold text-foreground">Step 1 of 3</span>
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Governance Review', active: true, done: false },
                  { label: 'Technical Review', active: false, done: false },
                  { label: 'Security Review', active: false, done: false },
                ].map((stage, i) => (
                  <div key={stage.label} className="flex items-center gap-2">
                    <div className={cn(
                      'h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0',
                      stage.active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}>
                      {i + 1}
                    </div>
                    <span className={cn('text-xs', stage.active ? 'text-foreground font-medium' : 'text-muted-foreground')}>
                      {stage.label}
                    </span>
                    {stage.active && <Badge variant="info" className="text-[9px]">In Progress</Badge>}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-5">
              Average review time: <span className="font-semibold text-foreground">2 weeks</span>. You'll receive updates in your Owner Dashboard.
            </p>

            <div className="flex items-center gap-2 justify-center">
              <Button variant="outline" size="sm" onClick={() => { setSubmitted(false); setForm((f) => ({ ...f, name: '' })) }}>
                Submit Another
              </Button>
              <Button variant="brand" size="sm" asChild>
                <Link to="/dashboard/owner">Go to Owner Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <PageHeader
        breadcrumbs={[{ label: 'Submit Agent' }]}
        icon={UploadCloud}
        kicker="New Submission"
        title="Submit New Agent"
        description="Publish a new AI agent to the internal catalog. Submissions go through a 3-step review: Governance, Technical, and Security."
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Step 1 — Basic info */}
        <FormSection
          icon={Bot}
          title="Basic Information"
          description="Name, description, and category for your agent"
          step={1}
        >
          <Field label="Agent Name" required>
            <input
              className={inputCls}
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. Incident Postmortem Writer"
              required
            />
          </Field>

          <Field label="Short Description" required hint="A one-line summary shown on agent cards">
            <input
              className={inputCls}
              value={form.shortDescription}
              onChange={(e) => update('shortDescription', e.target.value)}
              placeholder="Auto-generate structured postmortems from PagerDuty incidents and Slack threads."
              maxLength={160}
              required
            />
          </Field>

          <Field label="Long Description" required hint="Explain what your agent does, how, and who it's for">
            <textarea
              className={textareaCls}
              rows={4}
              value={form.longDescription}
              onChange={(e) => update('longDescription', e.target.value)}
              placeholder="Describe the agent's capabilities and use cases..."
              required
            />
          </Field>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Category" required>
              <select
                className={inputCls}
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Tags" hint="Press Enter to add — max 8">
              <ChipInput
                values={form.tags}
                onChange={(v) => update('tags', v.slice(0, 8))}
                placeholder="e.g. devops, observability"
              />
            </Field>
          </div>
        </FormSection>

        {/* Step 2 — Ownership & Access */}
        <FormSection
          icon={User}
          title="Ownership & Access"
          description="Who owns this agent and who can use it"
          step={2}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Owner Name" required>
              <input
                className={inputCls}
                value={form.owner}
                onChange={(e) => update('owner', e.target.value)}
                required
              />
            </Field>
            <Field label="Owner Team" required>
              <input
                className={inputCls}
                value={form.ownerTeam}
                onChange={(e) => update('ownerTeam', e.target.value)}
                required
              />
            </Field>
          </div>

          <Field label="Owner Contact Email" required>
            <input
              type="email"
              className={inputCls}
              value={form.ownerContact}
              onChange={(e) => update('ownerContact', e.target.value)}
              required
            />
          </Field>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Access Type" required>
              <select
                className={inputCls}
                value={form.accessType}
                onChange={(e) => update('accessType', e.target.value)}
              >
                {ACCESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Initial Lifecycle Status" required>
              <select
                className={inputCls}
                value={form.lifecycleStatus}
                onChange={(e) => update('lifecycleStatus', e.target.value)}
              >
                {SUBMISSION_LIFECYCLE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>
        </FormSection>

        {/* Step 3 — Capabilities */}
        <FormSection
          icon={Zap}
          title="Capabilities & Features"
          description="What can this agent actually do?"
          step={3}
        >
          <Field label="Key Features" hint="One feature per line — add 3–6 for best results">
            <ChipInput
              values={form.keyFeatures}
              onChange={(v) => update('keyFeatures', v)}
              placeholder="e.g. Auto-tag incidents by severity"
            />
          </Field>

          <Field label="Supported Systems / Integrations" hint="Systems your agent can integrate with">
            <ChipInput
              values={form.supportedSystems}
              onChange={(v) => update('supportedSystems', v)}
              placeholder="e.g. PagerDuty, Slack, Jira"
            />
          </Field>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Inputs" hint="What does your agent accept?">
              <textarea
                className={textareaCls}
                rows={3}
                value={form.inputs}
                onChange={(e) => update('inputs', e.target.value)}
                placeholder="- Incident ID (required)&#10;- Severity threshold&#10;- Output format"
              />
            </Field>
            <Field label="Outputs" hint="What does it produce?">
              <textarea
                className={textareaCls}
                rows={3}
                value={form.outputs}
                onChange={(e) => update('outputs', e.target.value)}
                placeholder="- Structured postmortem (Markdown)&#10;- Action items list&#10;- Confluence page URL"
              />
            </Field>
          </div>
        </FormSection>

        {/* Step 4 — Value & Use */}
        <FormSection
          icon={BarChart3}
          title="Business Value & Use Cases"
          description="Help reviewers understand the impact"
          step={4}
        >
          <Field label="Use Cases" hint="Concrete scenarios this agent helps with">
            <ChipInput
              values={form.useCases}
              onChange={(v) => update('useCases', v)}
              placeholder="e.g. Post-incident review automation"
            />
          </Field>

          <Field label="Business Value" required hint="Quantify impact where possible (time saved, cost reduced, etc.)">
            <textarea
              className={textareaCls}
              rows={3}
              value={form.businessValue}
              onChange={(e) => update('businessValue', e.target.value)}
              placeholder="Saves ~3 hours per postmortem across the SRE team — roughly 36 hours/month."
              required
            />
          </Field>
        </FormSection>

        {/* Step 5 — Security & Limitations */}
        <FormSection
          icon={Shield}
          title="Security, Compliance & Guardrails"
          description="Risk and compliance context"
          step={5}
        >
          <Field label="Limitations & Guardrails" hint="Known constraints or edge cases">
            <textarea
              className={textareaCls}
              rows={3}
              value={form.limitations}
              onChange={(e) => update('limitations', e.target.value)}
              placeholder="- Requires human review for public postmortems&#10;- Does not handle multi-region incidents yet"
            />
          </Field>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Security Notes" required>
              <textarea
                className={textareaCls}
                rows={3}
                value={form.securityNotes}
                onChange={(e) => update('securityNotes', e.target.value)}
                placeholder="Read-only access. No secrets stored. Sandboxed processing."
                required
              />
            </Field>
            <Field label="Compliance Notes">
              <textarea
                className={textareaCls}
                rows={3}
                value={form.complianceNotes}
                onChange={(e) => update('complianceNotes', e.target.value)}
                placeholder="SOC2 reviewed. Approved for internal use only."
              />
            </Field>
          </div>

          <Field label="Dependencies" hint="External services, models, or APIs this depends on">
            <ChipInput
              values={form.dependencies}
              onChange={(v) => update('dependencies', v)}
              placeholder="e.g. OpenAI GPT-4, PagerDuty API"
            />
          </Field>
        </FormSection>

        {/* Step 6 — Documentation & Samples */}
        <FormSection
          icon={FileText}
          title="Documentation & Sample Prompts"
          description="Help users get started quickly"
          step={6}
        >
          <Field label="Documentation Links" hint="Paste full URLs to internal docs, Confluence pages, or READMEs">
            <ChipInput
              values={form.documentationLinks}
              onChange={(v) => update('documentationLinks', v)}
              placeholder="https://confluence.internal/..."
            />
          </Field>

          <Field label="Sample Prompts" hint="Example prompts that show the agent in action — one per line">
            <textarea
              className={textareaCls}
              rows={4}
              value={form.samplePrompts}
              onChange={(e) => update('samplePrompts', e.target.value)}
              placeholder="Generate a blameless postmortem for incident INC-4821.&#10;Extract action items from this incident thread and assign owners."
            />
          </Field>
        </FormSection>

        {/* Submit footer */}
        <div className="sticky bottom-0 -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 border-t border-border bg-background/80 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 max-w-5xl mx-auto">
            <p className="text-xs text-muted-foreground hidden sm:block">
              Your submission will enter the <span className="font-semibold text-foreground">Governance Review</span> stage.
            </p>
            <div className="flex items-center gap-2 ml-auto">
              <Button type="button" variant="outline" size="sm" asChild>
                <Link to="/discover">Cancel</Link>
              </Button>
              <Button type="submit" variant="brand" size="sm" className="gap-1.5">
                <UploadCloud className="h-4 w-4" />
                Submit for Review
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
