import { motion } from 'framer-motion'
import { Award, Code2, ExternalLink, Terminal, Trophy } from 'lucide-react'
import { ACHIEVEMENTS, COMBINED_PROBLEM_SOLVING } from '../../data/achievements'
import { useCountUp } from '../../hooks/useCountUp'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'

const ICONS = {
  trophy: Trophy,
  code: Code2,
  terminal: Terminal,
  award: Award,
}

export function Achievements() {
  const reduced = useReducedMotion()
  const { ref: totalRef, display: totalDisplay } = useCountUp({
    target: COMBINED_PROBLEM_SOLVING.total,
    disabled: reduced,
  })

  return (
    <section id="achievements" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              04 / ACHIEVEMENTS
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
              Progress Through Challenge.
            </h2>
          </div>

          {/* Combined Problem-Solving Metric Banner */}
          <div
            ref={totalRef}
            className="flex items-center gap-4 rounded-2xl border border-[#22D3EE]/25 bg-[#101014]/90 px-5 py-3.5 shadow-obsidian"
          >
            <div className="font-display text-3xl font-bold text-[#F5F5F7]">
              {totalDisplay}
              <span className="text-[#22D3EE]">{COMBINED_PROBLEM_SOLVING.suffix}</span>
            </div>
            <div className="border-l border-white/[0.1] pl-4">
              <p className="text-xs font-semibold text-[#F5F5F7]">{COMBINED_PROBLEM_SOLVING.label}</p>
              <p className="font-mono text-[11px] text-[#71717A]">
                {COMBINED_PROBLEM_SOLVING.breakdown}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  spotlightColor={`${item.accent}1E`}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#09090D]"
                        style={{ color: item.accent }}
                      >
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full border border-white/[0.08] bg-[#09090D] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]">
                        {item.badge}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                      {item.title}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F7]">
                      {item.highlight}
                    </h3>
                    <p className="mt-1 text-xs font-medium" style={{ color: item.accent }}>
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>

                  {item.profileUrl && (
                    <a
                      href={item.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:underline"
                    >
                      <span>View Profile</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
