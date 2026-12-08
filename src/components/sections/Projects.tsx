import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Github, Play } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'
import { TechIcon } from '../ui/TechIcon'
import { ProjectVisual } from '../visuals/ProjectVisuals'

export function Projects() {
  const reduced = useReducedMotion()

  return (
    <section id="projects" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              02 / SELECTED WORK
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
              Engineering Ideas Into Reality.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#71717A]">
            Four verified engineering systems spanning self-healing cloud operations, computer vision logistics, satellite intelligence, and embedded healthcare IoT.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, index) => {
            const visualFirst = index % 2 === 1

            return (
              <motion.article
                key={project.id}
                initial={reduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55 }}
              >
                <SpotlightCard
                  tilt
                  spotlightColor={`${project.accentPrimary}1F`}
                  className="p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid items-stretch gap-8 lg:grid-cols-12">
                    {/* Content Side */}
                    <div
                      className={`flex min-w-0 flex-col justify-between lg:col-span-6 ${
                        visualFirst ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div>
                        {/* Header Meta Row */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-xs tracking-wider text-[#A1A1AA]">
                            {project.number} / FEATURED PROJECT
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${project.accentBadgeClass}`}
                          >
                            <CheckCircle2 size={12} />
                            {project.status}
                          </span>
                        </div>

                        <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                          {project.category}
                        </p>

                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
                          {project.name}
                          {project.alternateName && (
                            <span className="ml-2.5 font-mono text-xs font-normal text-[#71717A]">
                              ({project.alternateName})
                            </span>
                          )}
                        </h3>

                        <p
                          className="mt-1 text-sm font-medium"
                          style={{ color: project.accentPrimary }}
                        >
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                          {project.cardSummary}
                        </p>

                        {/* Key Engineering Highlights */}
                        <ul className="mt-5 space-y-2">
                          {project.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA]"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: project.accentPrimary }}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Verified Metrics Strip */}
                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          {project.verifiedMetrics.slice(0, 2).map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-xl border border-white/[0.07] bg-[#09090D]/80 px-3 py-2.5"
                            >
                              <div className="font-mono text-sm font-semibold text-[#F5F5F7]">
                                {metric.value}
                              </div>
                              <div className="text-[11px] text-[#71717A]">{metric.label}</div>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Icons */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.techStack.slice(0, 8).map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090D] px-2.5 py-1 text-[11px] font-medium text-[#A1A1AA]"
                            >
                              <TechIcon name={tech} size={13} />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Required 3 Action Hyperlinks Inside Project Container */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                        <Link
                          to={project.demoRoute}
                          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#050505] transition hover:brightness-110 active:scale-[0.98]"
                          style={{
                            background: `linear-gradient(135deg, ${project.accentPrimary}, ${project.accentSecondary})`,
                          }}
                        >
                          <Play size={13} className="fill-current" />
                          <span>Explore Demo</span>
                        </Link>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090D] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24] hover:bg-[#16161D]"
                        >
                          <Github size={14} />
                          <span>Source Code</span>
                        </a>

                        <Link
                          to={project.caseStudyRoute}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] px-4 py-2.5 text-xs font-medium text-[#A1A1AA] transition hover:border-white/[0.2] hover:text-[#F5F5F7]"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>

                    {/* Visual Showcase Side */}
                    <div
                      className={`min-w-0 lg:col-span-6 ${
                        visualFirst ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <ProjectVisual projectId={project.id} />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
