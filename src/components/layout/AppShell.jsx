import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { useTheme } from '@/context/ThemeContext'

// Holiday decorations
function HolidayDecorations() {
  const snowflakes = ['❄', '❅', '❆', '✦', '✧']
  const flakes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    symbol: snowflakes[i % snowflakes.length],
    left: `${5 + i * 8}%`,
    duration: `${8 + (i % 5) * 2}s`,
    delay: `${i * 0.8}s`,
    size: `${0.6 + (i % 3) * 0.3}rem`,
  }))

  return (
    <>
      <div className="holiday-lights" />
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake select-none pointer-events-none"
          style={{
            left: f.left,
            animationDuration: f.duration,
            animationDelay: f.delay,
            fontSize: f.size,
          }}
        >
          {f.symbol}
        </span>
      ))}
    </>
  )
}

export function AppShell() {
  const { theme } = useTheme()
  const isHoliday = theme === 'holiday'

  return (
    <div className="relative min-h-screen bg-background">
      {isHoliday && <HolidayDecorations />}

      {/* Ambient background gradient */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 mesh-bg opacity-60"
        aria-hidden="true"
      />

      {/* Top navbar */}
      <Navbar />

      {/* Body: sidebar + main content */}
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <Sidebar />
        <main className="flex-1 min-w-0 overflow-hidden">
          <div className="h-full animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
