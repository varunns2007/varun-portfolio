import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { useCountUp } from '../../hooks/useCountUp'
import { useIsLowPowerDevice, useReducedMotion, useWebGLSupport } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../ui/MagneticButton'
import { IntelligenceCoreFallback } from '../hero/IntelligenceCoreFallback'

const IntelligenceCoreCanvas = lazy(() => import('../hero/IntelligenceCoreCanvas'))

function MetricCard({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  label,
  detail,
  reduced,
}: {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
  detail: string
  reduced: boolean
}) {
  const { ref, display } = useCountUp({ target: value, decimals, disabled: reduced })

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/[0.08] bg-[#101014]/75 px-4 py-4 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      <div className="font-display text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
        {prefix && Number(display) < 10 && decimals === 0 ? prefix : ''}
        {display}
        <span className="text-[#22D3EE]">{suffix}</span>
      </div>
      <p className="mt-1 text-xs font-medium text-[#F5F5F7]">{label}</p>
      <p className="mt-0.5 font-mono text-[11px] text-[#71717A]">{detail}</p>
    </div>
  )
}

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const reduced = useReducedMotion()
  const webgl = useWebGLSupport()
  const lowPower = useIsLowPowerDevice()
  const show3D = webgl && !reduced && !lowPower

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/[0.1] bg-[#101014]/90 px-3 py-1.5 sm:px-3.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
              <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#A1A1AA] sm:text-[11px] sm:tracking-[0.16em]">
                {PROFILE.heroLabel}
              </span>
            </div>

            <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1AA] sm:text-sm sm:tracking-[0.22em]">
              {PROFILE.brand}{' '}
              <span className="font-mono text-xs font-normal tracking-normal text-[#71717A]">
                · {PROFILE.currentYear}
              </span>
            </p>

            <h1 className="mt-3 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-6xl">
              {PROFILE.heroHeadlineLine1}
              <span className="block bg-gradient-to-r from-[#F5F5F7] via-[#C4B5FD] to-[#22D3EE] bg-clip-text text-transparent">
                {PROFILE.heroHeadlineLine2}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {PROFILE.heroSubheadline}
            </p>

            <p className="mt-3 font-mono text-xs text-[#71717A]">
              {PROFILE.professionalTitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,92,246,0.55)] transition hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight size={16} />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#101014] px-5 py-3 text-sm font-medium text-[#F5F5F7] transition hover:border-white/[0.24] hover:bg-[#16161D] active:scale-[0.98]"
                >
                  <Download size={16} className="text-[#22D3EE]" />
                  <span>Download Résumé</span>
                </button>
              </MagneticButton>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#101014] text-[#A1A1AA] transition hover:border-white/[0.25] hover:text-[#F5F5F7]"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#101014] text-[#A1A1AA] transition hover:border-white/[0.25] hover:text-[#22D3EE]"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive 3D Core Visualization */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="h-[320px] min-w-0 w-full sm:h-[400px] lg:col-span-5 lg:h-[440px]"
          >
            {show3D ? (
              <Suspense fallback={<IntelligenceCoreFallback />}>
                <IntelligenceCoreCanvas />
              </Suspense>
            ) : (
              <IntelligenceCoreFallback />
            )}
          </motion.div>
        </div>

        {/* Hero Metric Strip */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4"
        >
          {PROFILE.heroMetrics.map((metric) => (
            <MetricCard
              key={metric.label}
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
              decimals={metric.decimals}
              label={metric.label}
              detail={metric.detail}
              reduced={reduced}
            />
          ))}
        </motion.div>

        {/* Restrained Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A] transition hover:text-[#A1A1AA]"
          >
            <span>Scroll to Explore</span>
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
