import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { SidebarProvider } from '@/context/SidebarContext'
import { FavoritesProvider } from '@/context/FavoritesContext'
import { AppShell } from '@/components/layout/AppShell'
import { HomePage } from '@/pages/HomePage'
import { DiscoverPage } from '@/pages/DiscoverPage'
import { AgentDetailPage } from '@/pages/AgentDetailPage'
import { LoginPage } from '@/pages/LoginPage'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { EvaluatePage } from '@/pages/EvaluatePage'
import { UsePage } from '@/pages/UsePage'
import { RunAgentPage } from '@/pages/RunAgentPage'
import { GovernPage } from '@/pages/GovernPage'
import { GrowPage } from '@/pages/GrowPage'
import { OwnerDashboardPage } from '@/pages/OwnerDashboardPage'
import { SubmitAgentPage } from '@/pages/SubmitAgentPage'
import { ReleasesPage } from '@/pages/ReleasesPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'

function PlaceholderRoute({ page }) {
  return <PlaceholderPage page={page} />
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <SidebarProvider>
          <BrowserRouter>
            <Routes>
              {/* Auth — no shell */}
              <Route path="/login" element={<LoginPage />} />

              {/* Redirect root */}
              <Route path="/" element={<Navigate to="/home" replace />} />

              {/* App shell wraps all authenticated routes */}
              <Route element={<AppShell />}>
                <Route path="/home" element={<HomePage />} />
                <Route path="/discover" element={<DiscoverPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/agent/:id" element={<AgentDetailPage />} />
                <Route path="/agent/:id/run" element={<RunAgentPage />} />
                <Route path="/agent/:id/demo" element={<RunAgentPage />} />

                {/* Pillar pages */}
                <Route path="/evaluate" element={<EvaluatePage />} />
                <Route path="/compare" element={<EvaluatePage />} />
                <Route path="/use" element={<UsePage />} />
                <Route path="/govern" element={<GovernPage />} />
                <Route path="/dashboard/admin" element={<GovernPage />} />
                <Route path="/grow" element={<GrowPage />} />

                {/* My Hub */}
                <Route path="/favorites" element={<PlaceholderRoute page="favorites" />} />
                <Route path="/dashboards" element={<OwnerDashboardPage />} />
                <Route path="/dashboard/owner" element={<OwnerDashboardPage />} />
                <Route path="/submit" element={<SubmitAgentPage />} />

                {/* Resources */}
                <Route path="/releases" element={<ReleasesPage />} />
                <Route path="/release-notes" element={<ReleasesPage />} />
                <Route path="/support" element={<PlaceholderRoute page="support" />} />
                <Route path="/settings" element={<PlaceholderRoute page="settings" />} />
                <Route path="/profile" element={<PlaceholderRoute page="profile" />} />

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </SidebarProvider>
      </FavoritesProvider>
    </ThemeProvider>
  )
}
