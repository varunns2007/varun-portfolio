import { useEffect } from 'react'
import { Download, ExternalLink, Printer, ShieldAlert, X } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { PROJECTS } from '../../data/projects'
import { EDUCATION } from '../../data/education'
import { ACHIEVEMENTS } from '../../data/achievements'
import { CERTIFICATIONS } from '../../data/certifications'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#09090D] p-6 shadow-2xl sm:p-8">
        <div className="no-print mb-5 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
              Privacy-Safe Résumé Preview
            </p>
            <h2 id="resume-modal-title" className="mt-1 font-display text-2xl font-bold text-[#F5F5F7]">
              {PROFILE.fullName} — Engineering Profile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close résumé dialog"
            className="rounded-lg border border-white/[0.1] bg-[#101014] p-2 text-[#A1A1AA] transition hover:text-[#F5F5F7]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Privacy Notice */}
        <div className="no-print mb-6 flex items-start gap-3 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[0.07] p-4 text-xs leading-relaxed text-[#E4E4E7]">
          <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#F59E0B]" />
          <div>
            <p className="font-semibold text-[#F5F5F7]">
              Personal phone number withheld for public privacy.
            </p>
            <p className="mt-1 text-[#A1A1AA]">
              {PROFILE.resumePdfPath
                ? 'A privacy-safe PDF résumé is configured and ready for direct download.'
                : 'The supplied reference PDF contains a personal phone number and is excluded from public hosting until explicitly approved or replaced with a redacted PDF at public/documents/VARUN_NS_RESUME.pdf.'}
            </p>
          </div>
        </div>

        {/* Printable Privacy-Safe Résumé Summary */}
        <div className="space-y-6 rounded-xl border border-white/[0.08] bg-[#101014] p-5 text-sm text-[#A1A1AA] print:border-none print:bg-white print:p-0 print:text-black">
          <div className="border-b border-white/[0.08] pb-4">
            <h3 className="font-display text-xl font-bold text-[#F5F5F7] print:text-black">
              {PROFILE.fullName}
            </h3>
            <p className="mt-0.5 text-xs text-[#22D3EE] print:text-neutral-700">{PROFILE.degree}</p>
            <p className="mt-2 font-mono text-xs text-[#A1A1AA] print:text-neutral-600">
              {PROFILE.location} · {PROFILE.email} · github.com/varunns2007
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F7] print:text-black">
              Education
            </h4>
            <div className="mt-2 space-y-2">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div>
                    <span className="font-medium text-[#F5F5F7] print:text-black">{edu.program}</span>
                    <span className="text-[#71717A]"> — {edu.institution}</span>
                  </div>
                  <span className="font-mono text-[#22D3EE] print:text-black">
                    {edu.metricLabel}: {edu.metricValue} {edu.period ? `(${edu.period})` : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F7] print:text-black">
              Featured Projects
            </h4>
            <div className="mt-2 space-y-2.5">
              {PROJECTS.map((project) => (
                <div key={project.id} className="text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#F5F5F7] print:text-black">
                      {project.name} — {project.subtitle}
                    </span>
                    <span className="font-mono text-[11px] text-[#71717A]">{project.repoName}</span>
                  </div>
                  <p className="mt-0.5 text-[#A1A1AA] print:text-neutral-700">{project.cardSummary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F7] print:text-black">
                Achievements
              </h4>
              <ul className="mt-2 space-y-1 text-xs">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.id}>
                    <span className="text-[#F5F5F7] print:text-black">{a.title}:</span> {a.highlight}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F7] print:text-black">
                Certifications
              </h4>
              <ul className="mt-2 space-y-1 text-xs">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <span className="text-[#F5F5F7] print:text-black">{c.issuer}</span> — {c.title}
                    {c.score ? ` (${c.score}${c.distinction ? `, ${c.distinction}` : ''})` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {PROFILE.resumePdfPath ? (
              <a
                href={PROFILE.resumePdfPath}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7C3AED]"
              >
                <Download size={15} />
                Download Privacy-Safe PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-95"
              >
                <Printer size={15} />
                Print / Save Privacy-Safe Summary
              </button>
            )}
            <a
              href={`mailto:${PROFILE.email}?subject=Requesting%20Full%20R%C3%A9sum%C3%A9%20-%20Varun%20N%20S`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#101014] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.24]"
            >
              Request Full PDF via Email
              <ExternalLink size={14} />
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/[0.08] px-4 py-2.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
