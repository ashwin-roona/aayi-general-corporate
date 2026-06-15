import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const isMobile = window.matchMedia('(hover: none)').matches
    if (isMobile) return

    const move = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 5}px, ${e.clientY - 5}px, 0)`
      }
    }

    let rafId: number
    const animateRing = () => {
      ringPos.current.x += (posRef.current.x - ringPos.current.x) * 0.18
      ringPos.current.y += (posRef.current.y - ringPos.current.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - 18}px, ${ringPos.current.y - 18}px, 0)`
      }
      rafId = requestAnimationFrame(animateRing)
    }
    animateRing()

    const onEnter = () => {
      cursorRef.current?.classList.add('hovered')
      ringRef.current?.classList.add('hovered')
    }
    const onLeave = () => {
      cursorRef.current?.classList.remove('hovered')
      ringRef.current?.classList.remove('hovered')
    }

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [role="button"], .hoverable')
      .forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  )
}
