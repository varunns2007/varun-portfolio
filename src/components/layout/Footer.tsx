import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROFILE } from '../../data/profile'

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()
  const year = new Date().getFullYear()

  const goTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="no-print relative z-10 border-t border-white/[0.08] bg-[#050505]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold tracking-tight text-[#F5F5F7]">
                {PROFILE.monogram.replace('.', '')}
                <span className="text-[#22D3EE]">.</span>
              </span>
              <span className="h-4 w-px bg-white/[0.12]" />
              <span className="text-sm font-medium text-[#F5F5F7]">{PROFILE.fullName}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#71717A]">
              {PROFILE.professionalTitle}. Second-year B.E. CSE (AI &amp; ML) student at{' '}
              {PROFILE.college}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => goTo(link.id)}
                className="text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101014] text-[#A1A1AA] transition hover:border-white/[0.2] hover:text-[#F5F5F7]"
            >
              <Github size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101014] text-[#A1A1AA] transition hover:border-white/[0.2] hover:text-[#22D3EE]"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Varun N S"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101014] text-[#A1A1AA] transition hover:border-white/[0.2] hover:text-[#8B5CF6]"
            >
              <Mail size={16} />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101014] px-3 font-mono text-xs text-[#A1A1AA] transition hover:border-white/[0.2] hover:text-[#F5F5F7]"
            >
              <ArrowUp size={14} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {year} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-[#A1A1AA]">
            {PROFILE.footerSignature}
          </p>
        </div>
      </div>
    </footer>
  )
}
