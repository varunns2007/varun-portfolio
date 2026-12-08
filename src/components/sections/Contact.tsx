import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../ui/MagneticButton'
import { SpotlightCard } from '../ui/SpotlightCard'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const reduced = useReducedMotion()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative z-10 px-4 pb-28 pt-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SpotlightCard
          spotlightColor="rgba(139, 92, 246, 0.16)"
          className="relative overflow-hidden p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#22D3EE]/[0.1] blur-[100px]"
          />

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
                07 / CONTACT
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
                Let&apos;s Build Something Meaningful.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                I&apos;m interested in opportunities involving artificial intelligence, autonomous systems, cloud infrastructure, research and innovative engineering projects. I&apos;m always open to meaningful technical collaborations and learning opportunities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,92,246,0.5)] transition hover:brightness-110"
                  >
                    <Mail size={16} />
                    <span>Send an Email</span>
                  </a>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090D] px-5 py-3 font-mono text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24]"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[#34D399]" />
                      <span className="text-[#34D399]">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-[#22D3EE]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-xl border border-white/[0.08] bg-[#09090D]/90 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  EMAIL
                </span>
                <p className="mt-1 font-mono text-sm text-[#F5F5F7]">{PROFILE.email}</p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#09090D]/90 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  LOCATION
                </span>
                <p className="mt-1 flex items-center gap-2 text-sm text-[#F5F5F7]">
                  <MapPin size={15} className="text-[#22D3EE]" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#09090D]/90 p-4 text-sm font-medium text-[#F5F5F7] transition hover:border-white/[0.22]"
                >
                  <span className="flex items-center gap-2">
                    <Github size={16} /> GitHub
                  </span>
                  <ArrowUpRight size={15} className="text-[#71717A]" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#09090D]/90 p-4 text-sm font-medium text-[#F5F5F7] transition hover:border-white/[0.22]"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin size={16} className="text-[#22D3EE]" /> LinkedIn
                  </span>
                  <ArrowUpRight size={15} className="text-[#71717A]" />
                </a>
              </div>
            </div>
          </motion.div>
        </SpotlightCard>
      </div>
    </section>
  )
}
