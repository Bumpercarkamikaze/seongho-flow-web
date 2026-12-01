import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { nav, site } from '../content/project'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const menuBtn = useRef<HTMLButtonElement>(null)

  // 스크롤 상태 + 진행률
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const max = document.documentElement.scrollHeight - window.innerHeight
        setScrolled(y > 24)
        setProgress(max > 0 ? Math.min(1, y / max) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // 현재 섹션 표시
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const top = document.getElementById('top')
    const ioTop = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
      rootMargin: '-45% 0px -50% 0px',
    })
    if (top) ioTop.observe(top)
    return () => {
      io.disconnect()
      ioTop.disconnect()
    }
  }, [])

  // 모바일 메뉴: ESC로 닫기, 넓은 화면으로 바뀌면 닫기
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 861px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <header
      className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      style={{ '--progress': progress } as CSSProperties}
    >
      <div className="container container--wide header__inner">
        <a href="#top" className="header__brand" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <button
          ref={menuBtn}
          type="button"
          className="header__menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="header__menu-icon" aria-hidden="true" />
          <span className="sr-only">{open ? '메뉴 닫기' : '메뉴 열기'}</span>
        </button>
        <nav id="site-nav" className="header__nav" aria-label="섹션 이동">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`header__link${active === item.id ? ' is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <span className="header__link-en">{item.en}</span>
            </a>
          ))}
        </nav>
      </div>
      <span className="header__progress" aria-hidden="true" />
    </header>
  )
}
