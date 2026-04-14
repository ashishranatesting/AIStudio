import { useState, useMemo, useRef, useEffect } from 'react'
import { useParams, Link, useSearchParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Play, RotateCcw, Heart, FileText, Copy, CheckCircle2,
  Loader2, AlertTriangle, Zap, Sparkles, ChevronRight, Bot, Clock,
  Building2, Tag, Shield, Terminal, Activity, Wand2
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useFavorites } from '@/context/FavoritesContext'
import { useRecentlyRun } from '@/hooks/useRecentlyRun'
import { getAgentById } from '@/data/agents'
import { getUseData } from '@/data/useData'
import { CATEGORY_ICONS, CATEGORY_COLORS, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const LIFECYCLE_VARIANTS = {
  Production: 'success',
  Beta: 'warning',
  Experimental: 'info',
  Deprecated: 'destructive',
}

const STATUS_META = {
  ready: { label: 'Ready', color: 'text-muted-foreground', dot: 'bg-muted-foreground', icon: Terminal },
  running: { label: 'Running', color: 'text-info', dot: 'bg-info animate-pulse', icon: Loader2 },
  completed: { label: 'Completed', color: 'text-success', dot: 'bg-success', icon: CheckCircle2 },
  failed: { label: 'Failed', color: 'text-destructive', dot: 'bg-destructive', icon: AlertTriangle },
}

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* ignore */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium rounded-md px-2 py-1 border transition-all',
        copied
          ? 'bg-success/10 border-success/30 text-success'
          : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/30'
      )}
    >
      {copied ? <CheckCircle2 className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied' : label}
    </button>
  )
}

export function RunAgentPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const agent = getAgentById(id)
  const useData = useMemo(() => getUseData(id), [id])
  const { isFavorited, toggleFavorite } = useFavorites()
  const { markRun } = useRecentlyRun()

  const isWorkspace = searchParams.get('workspace') === '1'

  const [promptInput, setPromptInput] = useState(useData.examplePrompts?.[0]?.prompt || '')
  const [selectedPromptId, setSelectedPromptId] = useState(useData.examplePrompts?.[0]?.id || null)
  const [status, setStatus] = useState('ready')
  const [output, setOutput] = useState('')
  const [runHistory, setRunHistory] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  if (!agent) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <Bot className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-lg font-semibold">Agent not found</h2>
        <Button variant="outline" asChild>
          <Link to="/discover"><ArrowLeft className="mr-2 h-4 w-4" />Back to Discover</Link>
        </Button>
      </div>
    )
  }

  const statusMeta = STATUS_META[status]
  const StatusIcon = statusMeta.icon
  const categoryColor = CATEGORY_COLORS[agent.category] || ''
  const categoryIcon = CATEGORY_ICONS[agent.category] || '🤖'

  const handleRun = () => {
    if (status === 'running') return
    setStatus('running')
    setOutput('')
    timerRef.current = setTimeout(() => {
      setStatus('completed')
      setOutput(useData.sampleOutput)
      setRunHistory((prev) => [
        { id: Date.now(), status: 'completed', timestamp: new Date().toLocaleTimeString(), prompt: promptInput.slice(0, 60) },
        ...prev,
      ].slice(0, 5))
      markRun(agent.id)
    }, 1800)
  }

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setStatus('ready')
    setOutput('')
  }

  const handleSelectPrompt = (prompt) => {
    setSelectedPromptId(prompt.id)
    setPromptInput(prompt.prompt)
    setStatus('ready')
    setOutput('')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
        <Link to="/home" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/discover" className="hover:text-foreground transition-colors">Discover</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/agent/${agent.id}`} className="hover:text-foreground transition-colors">{agent.name}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">
          {isWorkspace ? 'Workspace' : 'Run'}
        </span>
      </nav>

      {/* Header strip */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card mb-5 p-5">
        <div className="absolute inset-0 bg-hero-gradient opacity-40" />
        <div className="relative flex items-start gap-4 flex-wrap">
          <div className={cn(
            'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br border text-3xl shadow-card',
            categoryColor
          )}>
            {categoryIcon}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1 className="text-xl font-bold text-foreground">{agent.name}</h1>
              <Badge variant={LIFECYCLE_VARIANTS[agent.lifecycleStatus]}>{agent.lifecycleStatus}</Badge>
              {isWorkspace && (
                <Badge variant="info" className="gap-1">
                  <Terminal className="h-3 w-3" />
                  Workspace Mode
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-2 max-w-2xl line-clamp-2">
              {agent.shortDescription}
            </p>
            <div className="flex items-center gap-3 flex-wrap text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Building2 className="h-3 w-3" />{agent.ownerTeam}</span>
              <span className="inline-flex items-center gap-1"><Tag className="h-3 w-3" />{agent.category}</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />Updated {formatDate(agent.updatedAt)}</span>
            </div>
          </div>

          {/* Status chip */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className={cn('inline-flex items-center gap-2 text-xs font-medium rounded-full border px-3 py-1', statusMeta.color, 'border-current/20')}>
              <span className={cn('h-1.5 w-1.5 rounded-full', statusMeta.dot)} />
              {statusMeta.label}
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="gap-1.5"
            >
              <Link to={`/agent/${agent.id}`}>
                <FileText className="h-3.5 w-3.5" />
                View Details
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        {/* Left: example prompts sidebar */}
        <div className="xl:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" />
                Example Prompts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {useData.examplePrompts.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handleSelectPrompt(prompt)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg border transition-all',
                    selectedPromptId === prompt.id
                      ? 'border-primary/40 bg-primary/8'
                      : 'border-border bg-card hover:border-primary/20 hover:bg-muted/30'
                  )}
                >
                  <div className="flex items-start gap-2 mb-1">
                    <Wand2 className={cn('h-3.5 w-3.5 mt-0.5 shrink-0', selectedPromptId === prompt.id ? 'text-primary' : 'text-muted-foreground')} />
                    <p className="text-xs font-semibold text-foreground leading-tight">{prompt.title}</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 pl-5">{prompt.prompt}</p>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Quick Start */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Zap className="h-3.5 w-3.5" />
                Quick Start
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2.5">
                {useData.quickStartSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-semibold">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Center: run console */}
        <div className="xl:col-span-2 space-y-4">
          {/* Prompt panel */}
          <Card>
            <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" />
                Prompt Input
              </CardTitle>
              <CopyButton text={promptInput} label="Copy Prompt" />
            </CardHeader>
            <CardContent>
              <textarea
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe what you'd like the agent to do..."
                rows={6}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring font-mono leading-relaxed"
              />
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <Button
                  variant="brand"
                  size="sm"
                  onClick={handleRun}
                  disabled={status === 'running' || !promptInput.trim()}
                  className="gap-2"
                >
                  {status === 'running' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Running…
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Run
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  disabled={status === 'ready'}
                  className="gap-1.5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleFavorite(agent.id)}
                  className={cn('gap-1.5', isFavorited(agent.id) && 'text-rose-400 border-rose-400/30')}
                >
                  <Heart className={cn('h-3.5 w-3.5', isFavorited(agent.id) && 'fill-rose-400')} />
                  {isFavorited(agent.id) ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 ml-auto" asChild>
                  <a href={useData.documentationLinks?.[0]?.url || '#'}>
                    <FileText className="h-3.5 w-3.5" />
                    View Docs
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Output panel */}
          <Card className={cn(
            'transition-all',
            status === 'running' && 'border-info/30',
            status === 'completed' && 'border-success/30',
            status === 'failed' && 'border-destructive/30'
          )}>
            <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Activity className="h-3.5 w-3.5" />
                Output
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className={cn('inline-flex items-center gap-1.5 text-[10px] font-medium rounded-full px-2 py-0.5', statusMeta.color)}>
                  <StatusIcon className={cn('h-3 w-3', status === 'running' && 'animate-spin')} />
                  {statusMeta.label}
                </span>
                {output && <CopyButton text={output} />}
              </div>
            </CardHeader>
            <CardContent>
              {status === 'ready' && (
                <div className="min-h-[220px] flex flex-col items-center justify-center text-center border border-dashed border-border rounded-lg p-6">
                  <Terminal className="h-8 w-8 text-muted-foreground mb-3" />
                  <p className="text-sm text-foreground font-medium mb-1">Ready to run</p>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    Select an example prompt or enter your own, then click Run to see the agent in action.
                  </p>
                </div>
              )}
              {status === 'running' && (
                <div className="min-h-[220px] flex flex-col items-center justify-center text-center border border-info/20 bg-info/5 rounded-lg p-6">
                  <Loader2 className="h-8 w-8 text-info animate-spin mb-3" />
                  <p className="text-sm text-foreground font-medium mb-1">Running agent…</p>
                  <p className="text-xs text-muted-foreground">Processing your request. This usually takes 1–2 seconds.</p>
                </div>
              )}
              {(status === 'completed' || status === 'failed') && output && (
                <pre className="min-h-[220px] max-h-[500px] overflow-auto p-4 rounded-lg bg-muted/40 border border-border text-xs text-foreground font-mono whitespace-pre-wrap leading-relaxed">
                  {output}
                </pre>
              )}
            </CardContent>
          </Card>

          {/* Sample input */}
          <Card>
            <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <FileText className="h-3.5 w-3.5" />
                Sample Input
              </CardTitle>
              <CopyButton text={useData.sampleInputJson} />
            </CardHeader>
            <CardContent>
              <pre className="p-3 rounded-lg bg-muted/40 border border-border text-[11px] text-foreground font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {useData.sampleInputJson}
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* Right: run info + history */}
        <div className="xl:col-span-1 space-y-4">
          {/* Run history */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                Session Runs
              </CardTitle>
            </CardHeader>
            <CardContent>
              {runHistory.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No runs yet in this session.
                </p>
              ) : (
                <ul className="space-y-2">
                  {runHistory.map((run) => (
                    <li key={run.id} className="p-2.5 rounded-lg border border-border bg-muted/30">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="h-3 w-3 text-success" />
                        <span className="text-[10px] text-muted-foreground font-mono">{run.timestamp}</span>
                      </div>
                      <p className="text-xs text-foreground truncate">{run.prompt}</p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Documentation */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <FileText className="h-3.5 w-3.5" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5">
                {useData.documentationLinks.map((doc) => (
                  <li key={doc.label}>
                    <a
                      href={doc.url}
                      className="flex items-center gap-2 p-2 rounded-md border border-border bg-card hover:border-primary/30 hover:bg-muted/30 transition-all group"
                    >
                      <FileText className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">{doc.label}</p>
                        <p className="text-[10px] text-muted-foreground">{doc.type}</p>
                      </div>
                      <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Supported systems */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Integrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {agent.supportedSystems.slice(0, 8).map((sys) => (
                  <span key={sys} className="inline-flex text-[10px] rounded border border-border bg-muted px-1.5 py-0.5 text-foreground">
                    {sys}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
