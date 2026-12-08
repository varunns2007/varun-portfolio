import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

interface NavbarProps {
  onOpenResume: () => void
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(isHome ? NAV_ITEMS.map((i) => i.id) : [])

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(top > 24)
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, top / docHeight)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    if (!isHome) {
      navigate(`/#${sectionId}`)
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-white/[0.11] bg-[#09090D]/85 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.9)]'
            : 'border-white/[0.08] bg-[#09090D]/65 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.75)]'
        }`}
      >
        {/* Left: Original VN. Monogram */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-white/[0.04]"
          aria-label="Varun N S Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#101014] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M6.5 9.5L12 22.5L17.5 9.5"
                stroke="#F5F5F7"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.5 22.5V9.5L26 22.5V9.5"
                stroke="#22D3EE"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#F5F5F7]">
            VN<span className="text-[#22D3EE]">.</span>
          </span>
        </button>

        {/* Center: Section Navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-[#F5F5F7]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.1] bg-white/[0.06]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>

        {/* Right: External & Resume Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Varun N S GitHub Profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101014]/80 text-[#A1A1AA] transition-all hover:border-white/[0.18] hover:text-[#F5F5F7] sm:inline-flex"
          >
            <Github size={16} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Varun N S LinkedIn Profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101014]/80 text-[#A1A1AA] transition-all hover:border-white/[0.18] hover:text-[#22D3EE] sm:inline-flex"
          >
            <Linkedin size={16} />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1.5 font-mono text-xs font-medium text-[#F5F5F7] transition-all hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/25"
          >
            <FileText size={14} className="text-[#22D3EE]" />
            <span>Résumé</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101014] text-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </nav>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.1] bg-[#09090D]/95 p-4 backdrop-blur-xl shadow-2xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#F5F5F7]'
                        : 'border-white/[0.06] bg-[#101014] text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#101014] py-2 text-xs font-medium text-[#A1A1AA]"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#101014] py-2 text-xs font-medium text-[#A1A1AA]"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
