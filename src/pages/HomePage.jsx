import { HeroSection } from '@/components/home/HeroSection'
import { StatsSection } from '@/components/home/StatsSection'
import { AgentShowcase } from '@/components/home/AgentShowcase'
import { AnnouncementsPanel } from '@/components/home/AnnouncementsPanel'
import { CTASection } from '@/components/home/CTASection'
import { Separator } from '@/components/ui/separator'

export function HomePage() {
  return (
    <div className="min-h-full">
      {/* Hero */}
      <HeroSection />

      {/* Stats */}
      <StatsSection />

      <Separator className="mx-6 mb-8 opacity-40" />

      {/* CTA pillars */}
      <CTASection />

      <Separator className="mx-6 mb-8 opacity-40" />

      {/* Agent showcase */}
      <AgentShowcase />

      {/* Announcements */}
      <div className="px-6 py-10">
        <AnnouncementsPanel />
      </div>
    </div>
  )
}
