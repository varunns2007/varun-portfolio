import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Github,
  Play,
  ShieldCheck,
} from 'lucide-react'
import { getProjectById, PROJECTS } from '../data/projects'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import { TechIcon } from '../components/ui/TechIcon'
import { ProjectVisual } from '../components/visuals/ProjectVisuals'
import { NotFound } from './NotFound'

export function ProjectCaseStudy() {
  const { projectId } = useParams<{ projectId: string }>()
  const project = getProjectById(projectId)
  const [showAllDetails, setShowAllDetails] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [projectId])

  if (!project) {
    return <NotFound />
  }

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id)
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  return (
    <main className="relative z-10 px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Top Navigation Back */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#101014] px-3.5 py-2 font-mono text-xs text-[#A1A1AA] transition hover:border-white/[0.22] hover:text-[#F5F5F7]"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={project.demoRoute}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#050505] transition hover:brightness-110"
              style={{
                background: `linear-gradient(135deg, ${project.accentPrimary}, ${project.accentSecondary})`,
              }}
            >
              <Play size={13} className="fill-current" />
              <span>Launch Interactive Demo</span>
            </Link>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#101014] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24]"
            >
              <Github size={14} />
              <span>Source Repository</span>
            </a>
          </div>
        </div>

        {/* Editorial Case Study Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-[#A1A1AA]">
              CASE STUDY // {project.number}
            </span>
            <span
              className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${project.accentBadgeClass}`}
            >
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            {project.name}
            {project.alternateName && (
              <span className="ml-3 font-mono text-base font-normal text-[#71717A]">
                ({project.alternateName})
              </span>
            )}
          </h1>
          <p className="text-lg font-medium" style={{ color: project.accentPrimary }}>
            {project.subtitle}
          </p>
          <p className="font-mono text-xs text-[#71717A]">{project.category}</p>
          <p className="max-w-3xl text-base leading-relaxed text-[#A1A1AA]">{project.overview}</p>
        </header>

        {/* Hero Interactive Visual */}
        <div className="mt-10">
          <ProjectVisual projectId={project.id} />
        </div>

        {/* Verified Metrics Strip */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {project.verifiedMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/[0.08] bg-[#101014] p-4"
            >
              <div className="font-display text-xl font-bold text-[#F5F5F7]">{m.value}</div>
              <div className="mt-1 text-xs font-medium text-[#A1A1AA]">{m.label}</div>
              <div className="mt-1 font-mono text-[10px] text-[#71717A]">{m.context}</div>
            </div>
          ))}
        </div>

        {/* Problem / Motivation / Solution */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <SpotlightCard className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#FB7185]">
              Problem Statement
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{project.problem}</p>
          </SpotlightCard>
          <SpotlightCard className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
              Engineering Motivation
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{project.motivation}</p>
          </SpotlightCard>
          <SpotlightCard className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
              Implemented Solution
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{project.solution}</p>
          </SpotlightCard>
        </div>

        {/* System Architecture Flow */}
        <section className="mt-10 rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
            System Architecture &amp; Component Responsibilities
          </p>
          <p className="mt-2 text-sm text-[#A1A1AA]">{project.innovation}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((stage, i) => (
              <div
                key={stage.name}
                className="rounded-xl border border-white/[0.07] bg-[#09090D] p-4"
              >
                <span className="font-mono text-[10px] text-[#71717A]">0{i + 1}</span>
                <h2 className="mt-1 font-display text-sm font-semibold text-[#F5F5F7]">
                  {stage.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{stage.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Repository Media (if present) */}
        {project.media.length > 0 && (
          <section className="mt-10 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F5F5F7]">
              Verified Repository Evidence
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {project.media.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-64 w-full object-cover object-center"
                    loading="lazy"
                  />
                  <figcaption className="border-t border-white/[0.07] px-4 py-3 font-mono text-[11px] text-[#A1A1AA]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Technology Stack */}
        <section className="mt-10 rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#F5F5F7]">Technology Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#09090D] px-3.5 py-2 text-xs font-medium text-[#F5F5F7]"
              >
                <TechIcon name={tech} size={15} />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Progressive Disclosure: Engineering Decisions, Limitations, Future Work */}
        <section className="mt-10 rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F5F5F7]">
                Implementation Deep Dive &amp; Scope Boundaries
              </h2>
              <p className="mt-1 text-xs text-[#71717A]">
                Key design trade-offs, verified limitations, and planned improvements
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllDetails((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090D] px-3.5 py-2 font-mono text-xs text-[#22D3EE] transition hover:border-[#22D3EE]/40"
            >
              <span>{showAllDetails ? 'Collapse Details' : 'Expand Deep Dive'}</span>
              {showAllDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                Implemented Features
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="rounded-xl border border-white/[0.06] bg-[#09090D] px-3.5 py-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                  >
                    • {feat}
                  </li>
                ))}
              </ul>
            </div>

            {showAllDetails && (
              <>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                    Engineering Decisions
                  </h3>
                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    {project.engineeringDecisions.map((d) => (
                      <div
                        key={d.title}
                        className="rounded-xl border border-white/[0.07] bg-[#09090D] p-4"
                      >
                        <h4 className="text-sm font-semibold text-[#F5F5F7]">{d.title}</h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                          {d.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                      <AlertTriangle size={13} /> Challenges &amp; Current Limitations
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {project.limitations.map((lim) => (
                        <li
                          key={lim}
                          className="rounded-xl border border-white/[0.06] bg-[#09090D] px-3.5 py-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                        >
                          {lim}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#34D399]">
                      <ShieldCheck size={13} /> Future Improvements
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {project.futureImprovements.map((imp) => (
                        <li
                          key={imp}
                          className="rounded-xl border border-white/[0.06] bg-[#09090D] px-3.5 py-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                        >
                          {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090D] p-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    Source Verification Notes
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#A1A1AA]">
                    {project.verificationNotes.map((note) => (
                      <li key={note}>• {note}</li>
                    ))}
                  </ul>
                </div>

                {/* Configurable Individual Contributions (hidden until confirmed) */}
                {project.contributions && project.contributions.length > 0 && (
                  <div className="rounded-xl border border-white/[0.08] bg-[#09090D] p-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                      Confirmed Individual Contributions
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs text-[#A1A1AA]">
                      {project.contributions.map((c) => (
                        <li key={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Next Project Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#101014] p-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
              Next Featured Project
            </span>
            <p className="mt-1 font-display text-lg font-bold text-[#F5F5F7]">
              {nextProject.name} — {nextProject.subtitle}
            </p>
          </div>
          <Link
            to={nextProject.caseStudyRoute}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090D] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.25]"
          >
            <span>Read Case Study</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  )
}
