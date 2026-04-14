import { useState, useEffect } from 'react'
import {
  Shield, Download, Package, Share2, Copy, CheckCircle2, FlaskConical,
  Info, ExternalLink, Sparkles, FileText, Link2, AlertTriangle
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

/** Small shared success state used across dialogs. */
function SuccessPanel({ title, body, onClose }) {
  return (
    <div className="text-center py-6 px-2">
      <div className="h-14 w-14 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-5 max-w-sm mx-auto">{body}</p>
      <Button variant="outline" size="sm" onClick={onClose}>Close</Button>
    </div>
  )
}

/* ─────────────────────────── Request Access ─────────────────────────── */

const ACCESS_REASONS = [
  'Evaluation for a new project',
  'Replacing an existing manual process',
  'Compliance or audit requirement',
  'Team pilot program',
  'Research and exploration',
  'Other',
]

export function RequestAccessDialog({ open, onOpenChange, agent }) {
  const [reason, setReason] = useState(ACCESS_REASONS[0])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setSubmitted(false)
        setReason(ACCESS_REASONS[0])
        setNotes('')
      }, 200)
    }
  }, [open])

  if (!agent) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {!submitted ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-lg bg-warning/10 text-warning flex items-center justify-center">
                  <Shield className="h-4 w-4" />
                </div>
                <DialogTitle>Request Access</DialogTitle>
              </div>
              <DialogDescription>
                This agent requires approval from <span className="font-medium text-foreground">{agent.ownerTeam}</span>. Provide a reason to help them review your request.
              </DialogDescription>
            </DialogHeader>

            <div className="p-3 rounded-lg border border-border bg-muted/40 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-lg shrink-0">
                🤖
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground truncate">{agent.name}</p>
                <p className="text-xs text-muted-foreground truncate">{agent.category} · {agent.ownerTeam}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Reason for request
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {ACCESS_REASONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Additional context <span className="text-muted-foreground/70">(optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly describe your use case, timeline, and expected volume..."
                  rows={4}
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button variant="brand" size="sm" onClick={() => setSubmitted(true)}>
                Submit Request
              </Button>
            </div>
          </>
        ) : (
          <SuccessPanel
            title="Access request submitted"
            body={`Your request has been sent to ${agent.ownerTeam}. You'll hear back within 2 business days.`}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ─────────────────────────── Download Config ─────────────────────────── */

export function DownloadConfigDialog({ open, onOpenChange, agent, useData }) {
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (!open) setTimeout(() => setDownloaded(false), 200)
  }, [open])

  if (!agent) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {!downloaded ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Download className="h-4 w-4" />
                </div>
                <DialogTitle>Download Configuration</DialogTitle>
              </div>
              <DialogDescription>
                Download the configuration package to integrate this agent with your CI/CD or internal tooling.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-card border border-border flex items-center justify-center">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground truncate">{useData.configPackageName}.zip</p>
                  <p className="text-xs text-muted-foreground">v{agent.version} · Configuration bundle</p>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Package contents</p>
                <ul className="space-y-1.5">
                  {useData.downloadableAssets.map((asset) => (
                    <li key={asset.name} className="flex items-center gap-2 text-xs">
                      <FileText className="h-3 w-3 text-muted-foreground shrink-0" />
                      <span className="text-foreground font-medium">{asset.name}</span>
                      <Badge variant="muted" className="text-[9px] h-4 px-1.5">{asset.type}</Badge>
                      <span className="text-muted-foreground ml-auto">{asset.size}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg bg-info/10 border border-info/20">
              <Info className="h-4 w-4 text-info shrink-0 mt-0.5" />
              <p className="text-xs text-info-foreground leading-relaxed">
                Review the config for team-specific values before committing to your repo.
              </p>
            </div>

            <div className="flex items-center gap-2 justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button variant="brand" size="sm" className="gap-1.5" onClick={() => setDownloaded(true)}>
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </>
        ) : (
          <SuccessPanel
            title="Configuration downloaded"
            body={`${useData.configPackageName}.zip has been saved. Extract it and follow the Quick Start guide to integrate.`}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ─────────────────────────── Download Prompt Pack ─────────────────────────── */

export function DownloadPromptPackDialog({ open, onOpenChange, agent, useData }) {
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (!open) setTimeout(() => setDownloaded(false), 200)
  }, [open])

  if (!agent) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {!downloaded ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </div>
                <DialogTitle>Download Prompt Pack</DialogTitle>
              </div>
              <DialogDescription>
                A curated bundle of starter prompts for {agent.name}, organized by use case.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-card border border-border flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-brand-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{useData.promptPackName}</p>
                  <p className="text-xs text-muted-foreground">{useData.promptPackSize} curated prompts</p>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Categories</p>
                <div className="flex flex-wrap gap-1.5">
                  {useData.promptPackCategories.map((cat) => (
                    <Badge key={cat} variant="muted" className="text-[10px]">{cat}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button variant="brand" size="sm" className="gap-1.5" onClick={() => setDownloaded(true)}>
                <Download className="h-4 w-4" />
                Download Pack
              </Button>
            </div>
          </>
        ) : (
          <SuccessPanel
            title="Prompt pack downloaded"
            body={`${useData.promptPackSize} prompts saved. Import them into your prompt library or use them directly.`}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ─────────────────────────── Share Link ─────────────────────────── */

export function ShareLinkDialog({ open, onOpenChange, agent }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) setTimeout(() => setCopied(false), 200)
  }, [open])

  if (!agent) return null

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/agent/${agent.id}`
    : `/agent/${agent.id}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
    } catch {
      /* clipboard may be blocked — still show the success UI */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Share2 className="h-4 w-4" />
            </div>
            <DialogTitle>Share {agent.name}</DialogTitle>
          </div>
          <DialogDescription>
            Anyone with this link in your organization can view the agent details and request access.
          </DialogDescription>
        </DialogHeader>

        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Share link</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-muted/40">
              <Link2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <Input
                readOnly
                value={shareUrl}
                className="border-0 bg-transparent shadow-none focus-visible:ring-0 text-xs h-auto py-0 font-mono"
              />
            </div>
            <Button
              variant={copied ? 'default' : 'outline'}
              size="sm"
              onClick={handleCopy}
              className={cn('gap-1.5 shrink-0', copied && 'bg-success text-white')}
            >
              {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/40 border border-border">
          <Info className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Links are scoped to your organization's SSO — external users will not be able to view them.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ─────────────────────────── Demo / Sandbox Launch ─────────────────────────── */

export function DemoLaunchDialog({ open, onOpenChange, agent, mode = 'demo' }) {
  const [launched, setLaunched] = useState(false)

  useEffect(() => {
    if (!open) setTimeout(() => setLaunched(false), 200)
  }, [open])

  if (!agent) return null

  const isSandbox = mode === 'sandbox'
  const title = isSandbox ? 'Launch Sandbox' : 'Open Demo'
  const description = isSandbox
    ? 'Launch an isolated sandbox environment with pre-loaded sample data. Safe for experimentation.'
    : "Launch a guided walkthrough of this agent's capabilities using synthetic data."

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {!launched ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center">
                  <FlaskConical className="h-4 w-4" />
                </div>
                <DialogTitle>{title}</DialogTitle>
              </div>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-brand-accent/20 to-brand-primary/10 border border-brand-accent/20 flex items-center justify-center">
                  <FlaskConical className="h-5 w-5 text-brand-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {isSandbox ? 'Isolated sandbox' : 'Guided demo'} — {agent.name}
                  </p>
                  <p className="text-xs text-muted-foreground">Pre-loaded with sample data</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Environment</span>
                  <span className="text-foreground font-medium">{isSandbox ? 'Sandbox' : 'Demo'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Data</span>
                  <span className="text-foreground font-medium">Synthetic</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Session length</span>
                  <span className="text-foreground font-medium">60 minutes</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/20">
              <AlertTriangle className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
              <p className="text-xs text-foreground leading-relaxed">
                This environment is isolated from production. Any changes you make will be discarded at the end of your session.
              </p>
            </div>

            <div className="flex items-center gap-2 justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button variant="brand" size="sm" className="gap-1.5" onClick={() => setLaunched(true)}>
                <ExternalLink className="h-4 w-4" />
                {isSandbox ? 'Launch Sandbox' : 'Start Demo'}
              </Button>
            </div>
          </>
        ) : (
          <SuccessPanel
            title={`${isSandbox ? 'Sandbox' : 'Demo'} launched`}
            body="Your environment is ready. In a real deployment, this would open in a new tab."
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
