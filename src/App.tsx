import { Component, useLayoutEffect, type ReactNode } from 'react'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter } from '@/components/SiteFooter'
import { HomePage } from '@/pages/HomePage'
import { TeamPage } from '@/pages/TeamPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/** 渲染出错时给出提示，而不是整页空白 */
class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error) {
    console.error(error)
  }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-neutral-600">页面加载出错了。</p>
        <div className="mt-4 flex justify-center gap-3 text-sm">
          <Link to="/" className="text-primary" onClick={() => this.setState({ error: null })}>
            回到首页
          </Link>
          <button type="button" className="text-neutral-500" onClick={() => location.reload()}>
            刷新
          </button>
        </div>
      </main>
    )
  }
}

function AppRoutes() {
  const location = useLocation()
  // 同一配队的「手法 / 说明」共用一个页面实例，切换时保留进度、不整块重挂
  const boundaryKey = location.pathname.split('/').slice(0, 3).join('/')
  return (
    <ErrorBoundary key={boundaryKey}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/team/:id/*" element={<TeamPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </ErrorBoundary>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-svh flex-col">
        <div className="flex-1">
          <AppRoutes />
        </div>
        <SiteFooter />
      </div>
    </HashRouter>
  )
}
