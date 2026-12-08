import { useReducedMotion } from '../../hooks/useReducedMotion'

export function AmbientBackground() {
  const reduced = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]">
      {/* Engineering coordinate grid */}
      <div className="absolute inset-0 engineering-grid opacity-80 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_40%,transparent_100%)]" />

      {/* Subtle procedural micro-noise */}
      <div className="absolute inset-0 noise-overlay opacity-[0.035]" />

      {/* Ambient atmospheric illumination */}
      <div
        className={`absolute -top-48 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.08] blur-[140px] ${
          reduced ? '' : 'animate-[pulse_12s_ease-in-out_infinite]'
        }`}
      />
      <div
        className={`absolute top-1/3 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#22D3EE]/[0.06] blur-[140px] ${
          reduced ? '' : 'animate-[pulse_15s_ease-in-out_infinite_2s]'
        }`}
      />
      <div className="absolute bottom-[-18%] left-[12%] h-[440px] w-[440px] rounded-full bg-[#3B82F6]/[0.05] blur-[150px]" />
    </div>
  )
}
