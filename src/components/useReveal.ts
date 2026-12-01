import { useEffect, type RefObject } from 'react'

/**
 * [data-reveal] 요소가 화면에 들어오면 .is-visible을 붙인다. reduced-motion은 CSS에서 처리.
 * key(현재 경로)가 바뀌면 새 페이지의 요소를 다시 찾는다.
 */
export function useReveal(key: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}

/** 요소가 처음 보일 때 한 번 콜백을 실행한다 (도식 애니메이션 시작용). */
export function useInViewOnce<T extends Element>(ref: RefObject<T | null>, onEnter: () => void, threshold = 0.45) {
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onEnter()
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
    // 최초 1회만 연결한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
