import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AmbientBackground } from './components/ui/AmbientBackground'
import { Navbar } from './components/navigation/Navbar'
import { ResumeModal } from './components/navigation/ResumeModal'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'

const ProjectCaseStudy = lazy(() =>
  import('./pages/ProjectCaseStudy').then((m) => ({ default: m.ProjectCaseStudy })),
)
const ProjectDemo = lazy(() =>
  import('./pages/ProjectDemo').then((m) => ({ default: m.ProjectDemo })),
)
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound })),
)

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-24">
      <div className="rounded-xl border border-white/[0.08] bg-[#101014] px-4 py-2 font-mono text-xs text-[#A1A1AA]">
        Loading engineering module...
      </div>
    </div>
  )
}

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#050505] text-[#F5F5F7]">
        <AmbientBackground />
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home onOpenResume={() => setResumeOpen(true)} />} />
            <Route path="/projects/:projectId" element={<ProjectCaseStudy />} />
            <Route path="/projects/:projectId/demo" element={<ProjectDemo />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </BrowserRouter>
  )
}

export default App
