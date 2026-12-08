import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Github, Info } from 'lucide-react'
import { getProjectById } from '../data/projects'
import { SentinelDemo } from '../demos/SentinelDemo'
import { SmartWasteGridDemo } from '../demos/SmartWasteGridDemo'
import { CanopixDemo } from '../demos/CanopixDemo'
import { LensGuardDemo } from '../demos/LensGuardDemo'
import { NotFound } from './NotFound'

export function ProjectDemo() {
  const { projectId } = useParams<{ projectId: string }>()
  const project = getProjectById(projectId)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [projectId])

  if (!project) {
    return <NotFound />
  }

  return (
    <main className="relative z-10 px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#101014] px-3.5 py-2 font-mono text-xs text-[#A1A1AA] transition hover:border-white/[0.22] hover:text-[#F5F5F7]"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={project.caseStudyRoute}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#101014] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24]"
            >
              <BookOpen size={14} />
              <span>View Case Study</span>
            </Link>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#101014] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24]"
            >
              <Github size={14} />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Simulation Disclosure Banner */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#22D3EE]/30 bg-[#22D3EE]/[0.07] p-4 text-xs text-[#E4E4E7]">
          <Info size={16} className="mt-0.5 shrink-0 text-[#22D3EE]" />
          <div>
            <p className="font-mono font-semibold text-[#F5F5F7]">
              Interactive project walkthrough — illustrative simulation, not a live production system.
            </p>
            <p className="mt-1 text-[#A1A1AA]">
              Designed to demonstrate the workflow, state transitions, and decision logic of{' '}
              <span className="text-[#F5F5F7]">{project.name}</span> using simulated client-side data.
            </p>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#71717A]">
            {project.number} / INTERACTIVE WALKTHROUGH
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
            {project.name} — Interactive Demo
          </h1>
          <p className="mt-1 text-sm font-medium" style={{ color: project.accentPrimary }}>
            {project.subtitle}
          </p>
        </div>

        {/* Project-Specific Interactive Simulator */}
        {project.id === 'sentinel' && <SentinelDemo />}
        {project.id === 'smartwastegrid' && <SmartWasteGridDemo />}
        {project.id === 'canopix' && <CanopixDemo />}
        {project.id === 'lensguard' && <LensGuardDemo />}
      </div>
    </main>
  )
}
