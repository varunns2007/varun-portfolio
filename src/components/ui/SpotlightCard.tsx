import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
  tilt?: boolean
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(139, 92, 246, 0.14)',
  tilt = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState({ x: 50, y: 50, active: false })
  const [rotate, setRotate] = useState({ rx: 0, ry: 0 })
  const reduced = useReducedMotion()

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    setPos({ x: px, y: py, active: true })

    if (tilt && !window.matchMedia('(pointer: coarse)').matches) {
      const rx = ((py - 50) / 50) * -2.2
      const ry = ((px - 50) / 50) * 2.2
      setRotate({ rx, ry })
    }
  }

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }))
    setRotate({ rx: 0, ry: 0 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !reduced
          ? {
              transform: `perspective(1200px) rotateX(${rotate.rx}deg) rotateY(${rotate.ry}deg)`,
              transition: pos.active
                ? 'transform 0.15s ease-out, border-color 0.35s ease, box-shadow 0.35s ease'
                : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease',
            }
          : undefined
      }
      className={`relative overflow-hidden rounded-2xl obsidian-surface obsidian-surface-hover ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
