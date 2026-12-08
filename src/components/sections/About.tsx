import { motion } from 'framer-motion'
import { Compass, Cpu, Search, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'

const STEP_ICONS = {
  search: Search,
  compass: Compass,
  cpu: Cpu,
  shield: ShieldCheck,
}

export function About() {
  const reduced = useReducedMotion()

  return (
    <section id="about" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">01 / ABOUT</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
            Curiosity Meets Engineering.
          </h2>
        </motion.div>

        {/* Asymmetric Premium Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Narrative Card */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7" spotlightColor="rgba(139, 92, 246, 0.14)">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {PROFILE.aboutIntro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="grid gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    ACADEMIC STANDING
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#F5F5F7]">
                    Second Year · {PROFILE.academicPeriod}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    PROGRAM
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#F5F5F7]">B.E. CSE (AI &amp; ML)</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    BASE
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#F5F5F7]">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Career Interests Card */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-5" spotlightColor="rgba(34, 211, 238, 0.12)">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#22D3EE]">
              FOCUS &amp; EXPLORATION
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F5F7]">
              Technical Direction
            </h3>
            <div className="mt-5 space-y-3.5">
              {PROFILE.careerInterests.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.07] bg-[#09090D]/80 px-4 py-3"
                >
                  <h4 className="text-sm font-medium text-[#F5F5F7]">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#71717A]">{item.description}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Engineering Philosophy Flow */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-12" spotlightColor="rgba(59, 130, 246, 0.12)">
            <div className="flex flex-col justify-between gap-2 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#8B5CF6]">
                  ENGINEERING PHILOSOPHY
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F5F7]">
                  {PROFILE.philosophy}
                </p>
              </div>
              <span className="font-mono text-xs text-[#71717A]">
                Understand → Design → Build → Verify
              </span>
            </div>

            <div className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROFILE.philosophySteps.map((item, idx) => {
                const Icon = STEP_ICONS[item.icon]
                return (
                  <div
                    key={item.step}
                    className="relative rounded-xl border border-white/[0.07] bg-[#09090D]/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#16161D] text-[#22D3EE]">
                        <Icon size={16} />
                      </span>
                      <span className="font-mono text-[11px] text-[#71717A]">0{idx + 1}</span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-semibold text-[#F5F5F7]">
                      {item.step}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.caption}
                    </p>
                  </div>
                )
              })}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
