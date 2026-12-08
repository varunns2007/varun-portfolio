import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, FileCheck2, Shield } from 'lucide-react'
import { CERTIFICATIONS, type CertificationItem } from '../../data/certifications'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'

function IssuerBadge({ issuer }: { issuer: CertificationItem['issuer'] }) {
  const styles: Record<CertificationItem['issuer'], { border: string; text: string; bg: string }> = {
    NPTEL: {
      border: 'border-[#F59E0B]/30',
      text: 'text-[#F59E0B]',
      bg: 'bg-[#F59E0B]/10',
    },
    Udemy: {
      border: 'border-[#8B5CF6]/35',
      text: 'text-[#A78BFA]',
      bg: 'bg-[#8B5CF6]/10',
    },
    Simplilearn: {
      border: 'border-[#22D3EE]/30',
      text: 'text-[#22D3EE]',
      bg: 'bg-[#22D3EE]/10',
    },
  }
  const st = styles[issuer]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${st.border} ${st.text} ${st.bg}`}
    >
      <Shield size={12} />
      {issuer}
    </span>
  )
}

export function Certifications() {
  const [issuerFilter, setIssuerFilter] = useState<'ALL' | 'NPTEL' | 'Udemy' | 'Simplilearn'>('ALL')
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null)
  const reduced = useReducedMotion()

  const filtered = CERTIFICATIONS.filter((c) =>
    issuerFilter === 'ALL' ? true : c.issuer === issuerFilter,
  )

  return (
    <section id="certifications" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              05 / CERTIFICATIONS
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
              Learning Beyond the Classroom.
            </h2>
          </motion.div>

          <div
            role="group"
            aria-label="Filter certifications by issuer"
            className="inline-flex self-start rounded-xl border border-white/[0.08] bg-[#101014] p-1 font-mono text-xs"
          >
            {(['ALL', 'NPTEL', 'Udemy', 'Simplilearn'] as const).map((issuer) => (
              <button
                key={issuer}
                type="button"
                onClick={() => setIssuerFilter(issuer)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  issuerFilter === issuer
                    ? 'border border-white/[0.15] bg-white/[0.08] text-[#F5F5F7]'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                {issuer}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => {
            const hasArtifact = Boolean(cert.certificateFile || cert.verificationUrl)

            return (
              <motion.div
                key={cert.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(139, 92, 246, 0.12)"
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <IssuerBadge issuer={cert.issuer} />
                      {cert.distinction && (
                        <span className="rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#34D399]">
                          {cert.distinction}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#F5F5F7]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-[#71717A]">
                      {cert.category}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    {cert.score ? (
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                          Verified Score
                        </span>
                        <p className="font-display text-xl font-bold text-[#F5F5F7]">
                          {cert.score}
                        </p>
                      </div>
                    ) : (
                      <span className="font-mono text-[11px] text-[#71717A]">
                        Coursework Completed
                      </span>
                    )}

                    {hasArtifact ? (
                      cert.certificateFile ? (
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#22D3EE] transition hover:bg-[#22D3EE]/20"
                        >
                          <FileCheck2 size={13} />
                          View Certificate
                        </button>
                      ) : (
                        <a
                          href={cert.verificationUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#22D3EE] transition hover:bg-[#22D3EE]/20"
                        >
                          <span>View Certificate</span>
                          <ExternalLink size={12} />
                        </a>
                      )
                    ) : (
                      <span className="font-mono text-[10px] text-[#71717A]">
                        Credential on request
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        {/* Certificate Viewer Modal (activates only when owner supplies files in public/certificates/) */}
        {activeCert && activeCert.certificateFile && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <div className="w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#09090D] p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-[#22D3EE]">{activeCert.issuer}</p>
                  <h3 className="font-display text-lg font-bold text-[#F5F5F7]">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F5F7]"
                >
                  Close
                </button>
              </div>
              {activeCert.certificateFile.endsWith('.pdf') ? (
                <iframe
                  src={activeCert.certificateFile}
                  title={activeCert.title}
                  className="h-[60vh] w-full rounded-xl border border-white/[0.08]"
                />
              ) : (
                <img
                  src={activeCert.certificateFile}
                  alt={activeCert.title}
                  className="max-h-[65vh] w-full rounded-xl object-contain"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
