import { useEffect, useState } from 'react'

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function useWebGLSupport(): boolean {
  const [supported] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      return Boolean(gl)
    } catch {
      return false
    }
  })
  return supported
}

export function useIsLowPowerDevice(): boolean {
  const [lowPower] = useState<boolean>(() => {
    if (typeof navigator === 'undefined') return false
    const cores = navigator.hardwareConcurrency || 4
    return cores <= 2
  })
  return lowPower
}
