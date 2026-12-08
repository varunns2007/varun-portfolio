import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { EDUCATION } from '../../data/education'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Education() {
  const reduced = useReducedMotion()

  return (
    <section id="education" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            06 / EDUCATION
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            The Foundation of My Engineering Journey.
          </h2>
        </motion.div>

        {/* Vertical Academic Timeline */}
        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Illuminated Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2.5 top-3 w-px bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE]/50 to-transparent sm:left-3.5"
          />

          <div className="space-y-6">
            {EDUCATION.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={reduced ? undefined : { opacity: 0, x: -12 }}
                whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-10 sm:h-7 sm:w-7 ${
                    idx === 0
                      ? 'border-[#22D3EE] bg-[#050505] shadow-[0_0_18px_rgba(34,211,238,0.45)]'
                      : 'border-white/[0.18] bg-[#101014]'
                  }`}
                >
                  <GraduationCap
                    size={12}
                    className={idx === 0 ? 'text-[#22D3EE]' : 'text-[#A1A1AA]'}
                  />
                </span>

                <SpotlightCard
                  spotlightColor={idx === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(139, 92, 246, 0.1)'}
                  className="p-6 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                          {entry.level}
                        </span>
                        {entry.period && (
                          <span className="rounded-full border border-white/[0.1] bg-[#09090D] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                            {entry.period}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#F5F5F7]">
                        {entry.institution}
                        {entry.location && (
                          <span className="font-normal text-[#A1A1AA]"> · {entry.location}</span>
                        )}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#A1A1AA]">{entry.program}</p>
                    </div>

                    <div className="shrink-0 rounded-xl border border-white/[0.1] bg-[#09090D] px-4 py-2.5 text-left sm:text-right">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                        {entry.metricLabel}
                      </span>
                      <span className="font-display text-2xl font-bold text-[#F5F5F7]">
                        {entry.metricValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
                    <span className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-[#A1A1AA]">
                      {entry.status}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4">
                    {entry.highlights.map((h) => (
                      <li key={h} className="text-xs leading-relaxed text-[#A1A1AA]">
                        • {h}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
