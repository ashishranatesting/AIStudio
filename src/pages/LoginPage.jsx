import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, Sparkles, ArrowRight, Shield, Users, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher'

export function LoginPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSSO = () => {
    setLoading(true)
    setTimeout(() => navigate('/home'), 800)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand-primary/8 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-brand-secondary/8 blur-3xl" />

      {/* Theme switcher top-right */}
      <div className="absolute top-4 right-4">
        <ThemeSwitcher />
      </div>

      <div className="relative w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary shadow-glow mb-4 animate-float">
            <Bot className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold gradient-text-brand">AI Agent Hub</h1>
          <p className="text-sm text-muted-foreground mt-1">Internal Enterprise Platform</p>
        </div>

        {/* Login card */}
        <Card className="glow-border shadow-glow-sm">
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-foreground mb-1">Welcome back</h2>
              <p className="text-sm text-muted-foreground">
                Sign in with your company credentials
              </p>
            </div>

            {/* SSO Button */}
            <Button
              variant="brand"
              size="lg"
              className="w-full mb-4 gap-2"
              onClick={handleSSO}
              disabled={loading}
            >
              {loading ? (
                <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
              {loading ? 'Signing in...' : 'Sign in with SSO'}
              {!loading && <ArrowRight className="ml-1 h-4 w-4" />}
            </Button>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or use demo access</span>
              </div>
            </div>

            {/* Demo form */}
            <div className="space-y-3">
              <Input placeholder="your.email@company.internal" type="email" defaultValue="alex.rivera@company.internal" />
              <Input placeholder="Password" type="password" defaultValue="••••••••" />
              <Button variant="outline" className="w-full" onClick={handleSSO} disabled={loading}>
                Continue as Demo User
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { icon: Zap, label: '42 Agents', sub: 'Available now' },
            { icon: Users, label: '18 Teams', sub: 'Contributing' },
            { icon: Sparkles, label: '186K', sub: 'Monthly runs' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="text-center p-3 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm">
              <Icon className="h-4 w-4 text-primary mx-auto mb-1" />
              <p className="text-sm font-semibold text-foreground">{label}</p>
              <p className="text-[10px] text-muted-foreground">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
