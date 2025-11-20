// c:\Users\legion\Documents\trae_projects\surgerboy\components\floating-pixels.tsx
'use client'

import { useEffect, useRef } from 'react'

export function FloatingPixels() {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let raf = 0
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 30
      const ny = (e.clientY / window.innerHeight - 0.5) * 30
      targetX = nx
      targetY = ny
    }
    const loop = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      el.style.setProperty('--mx', `${currentX}px`)
      el.style.setProperty('--my', `${currentY}px`)
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMouseMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="floating-pixels fixed inset-0 z-30 pointer-events-none" aria-hidden="true">
      {Array.from({ length: 96 }).map((_, i) => {
        const depth = 0.2 + ((i % 7) * 0.08)
        const left = `${(i * 37) % 100}%`
        const top = `${(i * 53) % 100}%`
        return <span key={i} style={{ ['--i' as any]: i, ['--depth' as any]: depth, left, top }} />
      })}
    </div>
  )
}