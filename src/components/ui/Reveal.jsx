import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'

/**
 * ظهور هادئ عند التمرير.
 * المحتوى يظهر افتراضيًا في HTML الثابت (بدون JS)، ثم تُضاف الحركة بعد التحميل
 * للعناصر التي تقع أسفل الشاشة فقط. يحترم تقليل الحركة.
 */
export function Reveal({ children, className, delay = 0, y = 18, as = 'div' }) {
  const Tag = as
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return undefined

    const rect = element.getBoundingClientRect()
    const startsBelowFold = rect.top > window.innerHeight * 0.92
    if (!startsBelowFold) return undefined

    setVisible(false)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn(
        visible
          ? 'opacity-100 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
          : 'opacity-0',
        className,
      )}
      style={{
        transform: visible ? 'none' : `translateY(${y}px)`,
        transitionDelay: visible && delay ? `${delay}s` : undefined,
      }}
    >
      {children}
    </Tag>
  )
}

export default Reveal
