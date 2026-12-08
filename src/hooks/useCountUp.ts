import { useEffect, useRef, useState } from 'react'

interface UseCountUpOptions {
  target: number
  duration?: number
  decimals?: number
  disabled?: boolean
}

export function useCountUp({
  target,
  duration = 1200,
  decimals = 0,
  disabled = false,
}: UseCountUpOptions) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [display, setDisplay] = useState<string>(() =>
    decimals > 0 ? target.toFixed(decimals) : String(target),
  )
  const hasRunRef = useRef(false)

  useEffect(() => {
    if (disabled) {
      setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target))
      return
    }
    const el = ref.current
    if (!el || hasRunRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasRunRef.current) {
          hasRunRef.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(1, elapsed / duration)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = target * eased
            setDisplay(
              decimals > 0
                ? current.toFixed(decimals)
                : String(Math.round(current)),
            )
            if (progress < 1) {
              requestAnimationFrame(tick)
            } else {
              setDisplay(decimals > 0 ? target.toFixed(decimals) : String(target))
            }
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, decimals, disabled])

  return { ref, display }
}
