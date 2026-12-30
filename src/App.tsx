import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter, SiteHeader } from '@/components/SiteHeader'
import { TooltipProvider } from '@/components/ui/tooltip'
import { HomePage } from '@/pages/HomePage'
import { TeamPage } from '@/pages/TeamPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <TooltipProvider delayDuration={150}>
        <ScrollToTop />
        <div className="flex min-h-svh flex-col">
          <SiteHeader />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/team/:id" element={<TeamPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <SiteFooter />
        </div>
      </TooltipProvider>
    </HashRouter>
  )
}

