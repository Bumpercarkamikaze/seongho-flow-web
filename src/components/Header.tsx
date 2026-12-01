import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { nav, site } from '../content/project'
import { Link, useRouter } from '../router'

/** 홈에서 스크롤 위치로 강조할 섹션 (상세 페이지는 경로로 강조) */
const HOME_SECTIONS = ['problem', 'solutions', 'impact']

export function Header() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [homeActive, setHomeActive] = useState<string | null>(null)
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
  }, [path])

  // 홈: 현재 보이는 섹션 표시
  useEffect(() => {
    setHomeActive(null)
    if (path !== '/') return
    const sections = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const top = document.getElementById('top')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setHomeActive(e.target.id === 'top' ? null : e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    if (top) io.observe(top)
    return () => io.disconnect()
  }, [path])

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

  const isActive = (item: (typeof nav)[number]) => (path === '/' ? homeActive === item.id : item.href === path)

  return (
    <header
      className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      style={{ '--progress': progress } as CSSProperties}
    >
      <div className="container header__inner">
        <Link to="/" className="header__brand" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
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
        <nav id="site-nav" className="header__nav" aria-label="사이트 메뉴">
          {nav.map((item) => {
            const active = isActive(item)
            return (
              <Link
                key={item.id}
                to={item.href}
                className={`header__link${active ? ' is-active' : ''}`}
                aria-current={active ? (item.href.startsWith('/#') ? 'true' : 'page') : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className="header__link-en">{item.en}</span>
              </Link>
            )
          })}
        </nav>
      </div>
      <span className="header__progress" aria-hidden="true" />
    </header>
  )
}
