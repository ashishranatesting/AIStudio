import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Play, Shield, Download, Sparkles, Share2, ExternalLink, FlaskConical,
  FileText, Copy, Heart
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getUseData } from '@/data/useData'
import { useFavorites } from '@/context/FavoritesContext'
import {
  RequestAccessDialog,
  DownloadConfigDialog,
  DownloadPromptPackDialog,
  ShareLinkDialog,
  DemoLaunchDialog,
} from '@/components/use/ActionDialogs'
import { cn } from '@/lib/utils'

/**
 * Full set of Use actions, displayed as a responsive button cluster.
 * Can be dropped into the agent detail hero or any launcher surface.
 */
export function ActionBar({ agent, variant = 'default' }) {
  const navigate = useNavigate()
  const useData = getUseData(agent.id)
  const { isFavorited, toggleFavorite } = useFavorites()

  const [accessOpen, setAccessOpen] = useState(false)
  const [configOpen, setConfigOpen] = useState(false)
  const [promptOpen, setPromptOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [sandboxOpen, setSandboxOpen] = useState(false)

  const isRestricted = agent.accessType === 'Restricted' || agent.accessType === 'Request-based' || useData.requiresAccessRequest

  return (
    <>
      <div className={cn(
        'flex flex-wrap items-center gap-2',
        variant === 'compact' && 'gap-1.5'
      )}>
        {/* Primary action — Run */}
        <Button
          variant="brand"
          size={variant === 'compact' ? 'sm' : 'default'}
          onClick={() => navigate(`/agent/${agent.id}/run`)}
          className="gap-2"
        >
          <Play className="h-4 w-4" />
          Run Agent
        </Button>

        {/* Launch workspace — mirrors Run but routes with workspace intent */}
        <Button
          variant="outline"
          size={variant === 'compact' ? 'sm' : 'default'}
          onClick={() => navigate(`/agent/${agent.id}/run?workspace=1`)}
          className="gap-1.5"
        >
          <ExternalLink className="h-4 w-4" />
          Launch Workspace
        </Button>

        {/* Conditional: Request Access */}
        {isRestricted && (
          <Button
            variant="outline"
            size={variant === 'compact' ? 'sm' : 'default'}
            onClick={() => setAccessOpen(true)}
            className="gap-1.5"
          >
            <Shield className="h-4 w-4" />
            Request Access
          </Button>
        )}

        {/* Demo */}
        {useData.demoAvailable && (
          <Button
            variant="outline"
            size={variant === 'compact' ? 'sm' : 'default'}
            onClick={() => setDemoOpen(true)}
            className="gap-1.5"
          >
            <FlaskConical className="h-4 w-4" />
            Open Demo
          </Button>
        )}

        {/* Sandbox */}
        {useData.sandboxAvailable && (
          <Button
            variant="outline"
            size={variant === 'compact' ? 'sm' : 'default'}
            onClick={() => setSandboxOpen(true)}
            className="gap-1.5"
          >
            <FlaskConical className="h-4 w-4" />
            Open Sandbox
          </Button>
        )}

        {/* Docs */}
        <Button
          variant="outline"
          size={variant === 'compact' ? 'sm' : 'default'}
          className="gap-1.5"
          asChild
        >
          <a href={useData.documentationLinks?.[0]?.url || '#'}>
            <FileText className="h-4 w-4" />
            View Documentation
          </a>
        </Button>

        {/* Download config */}
        <Button
          variant="outline"
          size={variant === 'compact' ? 'sm' : 'default'}
          onClick={() => setConfigOpen(true)}
          className="gap-1.5"
        >
          <Download className="h-4 w-4" />
          Download Config
        </Button>

        {/* Download prompt pack */}
        <Button
          variant="outline"
          size={variant === 'compact' ? 'sm' : 'default'}
          onClick={() => setPromptOpen(true)}
          className="gap-1.5"
        >
          <Sparkles className="h-4 w-4" />
          Prompt Pack
        </Button>

        {/* Share */}
        <Button
          variant="outline"
          size={variant === 'compact' ? 'sm' : 'default'}
          onClick={() => setShareOpen(true)}
          className="gap-1.5"
        >
          <Share2 className="h-4 w-4" />
          Share
        </Button>

        {/* Favorite */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => toggleFavorite(agent.id)}
          className={isFavorited(agent.id) ? 'text-rose-400 border-rose-400/30' : ''}
          title={isFavorited(agent.id) ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={cn('h-4 w-4', isFavorited(agent.id) && 'fill-rose-400')} />
        </Button>
      </div>

      {/* Dialogs */}
      <RequestAccessDialog open={accessOpen} onOpenChange={setAccessOpen} agent={agent} />
      <DownloadConfigDialog open={configOpen} onOpenChange={setConfigOpen} agent={agent} useData={useData} />
      <DownloadPromptPackDialog open={promptOpen} onOpenChange={setPromptOpen} agent={agent} useData={useData} />
      <ShareLinkDialog open={shareOpen} onOpenChange={setShareOpen} agent={agent} />
      <DemoLaunchDialog open={demoOpen} onOpenChange={setDemoOpen} agent={agent} mode="demo" />
      <DemoLaunchDialog open={sandboxOpen} onOpenChange={setSandboxOpen} agent={agent} mode="sandbox" />
    </>
  )
}
