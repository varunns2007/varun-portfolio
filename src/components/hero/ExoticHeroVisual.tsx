import { useEffect, useRef, useState } from 'react'
import { Activity, Compass, Cpu, Sparkles } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type LensMode = 'attractor' | 'sentinel' | 'canopix' | 'optigrid'

interface LensConfig {
  id: LensMode
  code: string
  label: string
  title: string
  subtitle: string
  primary: string
  secondary: string
  metricA: string
  metricB: string
}

const LENSES: LensConfig[] = [
  {
    id: 'attractor',
    code: '01',
    label: 'MANIFOLD',
    title: 'VARUN // NEURAL FIELD',
    subtitle: 'Interactive phase-space flow manifold',
    primary: '#8B5CF6',
    secondary: '#22D3EE',
    metricA: 'COORDS: 13.08°N 80.27°E',
    metricB: 'AI & ML SYSTEMS',
  },
  {
    id: 'sentinel',
    code: '02',
    label: 'SENTINEL',
    title: 'SENTINELLOOP // RECOVERY',
    subtitle: 'Memory-adaptive harmonic resonance',
    primary: '#A78BFA',
    secondary: '#3B82F6',
    metricA: 'IF F1: 0.9482 · RF F1: 0.9829',
    metricB: '6/6 PROBES VERIFIED',
  },
  {
    id: 'canopix',
    code: '03',
    label: 'CANOPIX',
    title: 'CANOPIX // SPECTRAL WAVE',
    subtitle: 'Sentinel-2 B04/B08 canopy contour field',
    primary: '#14B8A6',
    secondary: '#34D399',
    metricA: 'GSD: 10M · 6-FACTOR RISK',
    metricB: 'GEOJSON POLYGON ENGINE',
  },
  {
    id: 'optigrid',
    code: '04',
    label: 'WASTEGRID',
    title: 'SMARTWASTE // ENERGY CONTOUR',
    subtitle: 'YOLO11s batching & MILP convergence',
    primary: '#34D399',
    secondary: '#22D3EE',
    metricA: 'YOLO11s mAP50: 0.7409',
    metricB: 'MILP + OSRM ROUTING',
  },
]

interface Particle {
  x: number
  y: number
  age: number
  life: number
  hueShift: number
}

export function ExoticHeroVisual() {
  const [activeLens, setActiveLens] = useState<LensMode>('attractor')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0.5, y: 0.5, active: false })
  const reduced = useReducedMotion()

  const lens = LENSES.find((l) => l.id === activeLens) || LENSES[0]

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let visible = true
    let t = 0

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(260, Math.floor(rect.width))
      height = Math.max(260, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#07070B'
      ctx.fillRect(0, 0, width, height)
    }

    resize()

    const count = width < 420 ? 140 : 240
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      age: Math.floor(Math.random() * 140),
      life: 110 + (i % 70),
      hueShift: i / count,
    }))

    const fieldAngle = (nx: number, ny: number, time: number): number => {
      const cx = nx - 0.5
      const cy = ny - 0.5
      const r = Math.hypot(cx, cy) + 0.001

      if (activeLens === 'attractor') {
        const spiral = Math.atan2(cy, cx) + Math.PI * 0.52
        const ripple = Math.sin(cx * 7.2 + time * 0.7) * Math.cos(cy * 6.5 - time * 0.5)
        return spiral + ripple * 1.45 - r * 1.15
      }
      if (activeLens === 'sentinel') {
        const wave = Math.sin(cx * 9.0 - time * 1.1) + Math.cos(cy * 8.0 + time * 0.8)
        return wave * 1.35 + Math.atan2(cy, cx) * 0.35
      }
      if (activeLens === 'canopix') {
        const contour = Math.sin(nx * 6.4 + Math.cos(ny * 5.2 + time * 0.4)) * 2.2
        return contour + Math.cos((nx + ny) * 4.0 - time * 0.35) * 0.9
      }
      // optigrid
      const lattice = Math.sin(cx * 10.5) * Math.cos(cy * 10.5) * 2.4
      return lattice + Math.atan2(-cy, -cx) * 0.45 + Math.sin(time * 0.6) * 0.4
    }

    const drawFrame = () => {
      // Soft obsidian trail decay for long luminous silk ribbons
      ctx.fillStyle = 'rgba(7, 7, 11, 0.052)'
      ctx.fillRect(0, 0, width, height)

      // Subtle polar measurement reticle
      ctx.save()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.032)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.34, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.19, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      const px = pointerRef.current.x * width
      const py = pointerRef.current.y * height

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const nx = p.x / width
        const ny = p.y / height
        let angle = fieldAngle(nx, ny, t)

        if (pointerRef.current.active) {
          const dx = px - p.x
          const dy = py - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < 150 && dist > 4) {
            const pull = (1 - dist / 150) * 0.95
            angle = angle * (1 - pull) + (Math.atan2(dy, dx) + Math.PI * 0.42) * pull
          }
        }

        const speed = activeLens === 'sentinel' ? 1.85 : 1.55
        const nextX = p.x + Math.cos(angle) * speed
        const nextY = p.y + Math.sin(angle) * speed

        const fade = Math.sin((p.age / p.life) * Math.PI)
        ctx.strokeStyle = p.hueShift > 0.46 ? lens.secondary : lens.primary
        ctx.globalAlpha = Math.max(0.14, fade * 0.85)
        ctx.lineWidth = p.hueShift > 0.78 ? 1.85 : 1.2
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(nextX, nextY)
        ctx.stroke()

        p.x = nextX
        p.y = nextY
        p.age += 1

        if (p.age >= p.life || p.x < -10 || p.x > width + 10 || p.y < -10 || p.y > height + 10) {
          // Respawn preferentially near central harmonic ring for dense core glow
          const theta = Math.random() * Math.PI * 2
          const radius = (0.08 + Math.random() * 0.36) * Math.min(width, height)
          p.x = width / 2 + Math.cos(theta) * radius * 1.15
          p.y = height / 2 + Math.sin(theta) * radius * 0.95
          p.age = 0
        }
      }
      ctx.globalAlpha = 1
    }

    // Warm-up passes so the initial frame immediately renders lush luminous ribbons
    const warmupPasses = reduced ? 45 : 26
    for (let step = 0; step < warmupPasses; step++) {
      t += 0.018
      drawFrame()
    }
    if (reduced) {
      return
    }

    const tick = () => {
      if (visible && !document.hidden) {
        t += 0.014
        drawFrame()
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    const onVisibility = () => {
      visible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting) && !document.hidden
      },
      { threshold: 0.05 },
    )
    observer.observe(container)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [activeLens, lens.primary, lens.secondary, reduced])

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        }
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false
      }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.1] bg-[#07070B] shadow-obsidian"
    >
      {/* Live Harmonic Flow-Field Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Atmospheric vignette & top-bottom readability scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_28%,rgba(5,5,5,0.68)_100%)]"
      />

      {/* Precision Corner Crosshairs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-white/[0.04] rounded-2xl" />

      {/* Top Observatory Readout */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-5 pt-4">
        <div className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#09090D]/80 px-3 py-1 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: lens.secondary, boxShadow: `0 0 8px ${lens.secondary}` }}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F7]">
            {lens.title}
          </span>
        </div>

        <span className="hidden rounded-full border border-white/[0.08] bg-[#09090D]/75 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA] backdrop-blur-md sm:inline-block">
          INTERACTIVE FIELD
        </span>
      </div>

      {/* Central Floating Precision Emblem */}
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="rounded-2xl border border-white/[0.12] bg-[#09090D]/55 px-5 py-3 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#22D3EE]">
            {lens.metricB}
          </p>
          <p className="mt-1 font-display text-2xl font-bold tracking-wider text-[#F5F5F7] sm:text-3xl">
            VARUN<span style={{ color: lens.secondary }}>.</span>
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">{lens.metricA}</p>
        </div>
      </div>

      {/* Bottom Interactive Mode Switcher */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#09090D]/80 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2 pb-2 font-mono text-[10px] text-[#71717A]">
          <span className="flex items-center gap-1.5 truncate">
            {activeLens === 'attractor' && <Sparkles size={11} className="text-[#22D3EE]" />}
            {activeLens === 'sentinel' && <Activity size={11} className="text-[#A78BFA]" />}
            {activeLens === 'canopix' && <Compass size={11} className="text-[#14B8A6]" />}
            {activeLens === 'optigrid' && <Cpu size={11} className="text-[#34D399]" />}
            <span className="truncate">{lens.subtitle}</span>
          </span>
          <span className="hidden shrink-0 text-[#A1A1AA] sm:inline">MOVE CURSOR TO PERTURB</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {LENSES.map((item) => {
            const isActive = item.id === activeLens
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLens(item.id)}
                className={`rounded-xl border px-2 py-1.5 text-center font-mono text-[10px] transition ${
                  isActive
                    ? 'border-white/[0.2] bg-white/[0.08] text-[#F5F5F7]'
                    : 'border-white/[0.06] bg-[#101014]/70 text-[#71717A] hover:text-[#A1A1AA]'
                }`}
              >
                <span className="hidden sm:inline">{item.code} </span>
                {item.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
