import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { SKILL_CATEGORIES } from '../../data/skills'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SpotlightCard } from '../ui/SpotlightCard'
import { TechIcon } from '../ui/TechIcon'

type FilterMode = 'all' | 'practical' | 'exploring'

export function Skills() {
  const [filter, setFilter] = useState<FilterMode>('all')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const reduced = useReducedMotion()

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="skills" className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
              03 / TECHNICAL ARSENAL
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
              The Technologies Behind My Work.
            </h2>
          </motion.div>

          {/* Practical vs Currently Exploring Filter */}
          <div
            role="group"
            aria-label="Filter technologies by experience stage"
            className="inline-flex self-start rounded-xl border border-white/[0.08] bg-[#101014] p-1 font-mono text-xs"
          >
            {(
              [
                { id: 'all', label: 'All Technologies' },
                { id: 'practical', label: 'Practical Experience' },
                { id: 'exploring', label: 'Currently Exploring' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  filter === opt.id
                    ? 'bg-[#8B5CF6]/20 text-[#F5F5F7] border border-[#8B5CF6]/35'
                    : 'text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const visibleItems = category.items.filter((item) =>
              filter === 'all' ? true : item.status === filter,
            )
            if (visibleItems.length === 0) return null

            const isExpanded = expanded[category.id] ?? true
            const isWide = idx === 0 || idx === 1

            return (
              <SpotlightCard
                key={category.id}
                spotlightColor={`${category.accent}1A`}
                className={`p-5 sm:p-6 ${isWide ? 'lg:col-span-1' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: category.accent }}
                      />
                      <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-[#71717A]">{category.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${category.title}`}
                    className="rounded-lg border border-white/[0.08] bg-[#09090D] p-1.5 text-[#71717A] transition hover:text-[#F5F5F7]"
                  >
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {visibleItems.map((skill) => (
                      <div
                        key={skill.name}
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#09090D]/90 px-3 py-2 text-xs font-medium text-[#F5F5F7] transition hover:border-white/[0.2]"
                      >
                        <TechIcon name={skill.name} slug={skill.iconSlug} size={15} />
                        <span>{skill.name}</span>
                        {skill.status === 'exploring' && (
                          <span className="rounded bg-[#22D3EE]/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#22D3EE]">
                            Exploring
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
