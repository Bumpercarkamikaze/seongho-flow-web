/**
 * 최소 라우터 (History API) — 의존성 없이 '/', '/space-flow', '/pickup-wall', '/quickshelf'를 전환한다.
 * Cloudflare Pages는 최상위 404.html이 없으면 모든 경로에 index.html을 돌려주므로(SPA 모드) 새로고침·직접 접속도 동작한다.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react'

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

interface RouterValue {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

export const useRouter = () => useContext(RouterContext)

function scrollToHash(hash: string, smooth: boolean) {
  if (hash.length < 2) return false
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return false
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
  return true
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  const pathRef = useRef(path)
  pathRef.current = path

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const onPop = () => {
      const next = normalize(window.location.pathname)
      if (next !== pathRef.current) setPath(next)
      else scrollToHash(window.location.hash, true)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    const next = normalize(url.pathname)
    window.history.pushState(null, '', url.pathname + url.search + url.hash)
    if (next === pathRef.current) {
      if (!scrollToHash(url.hash, true)) window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setPath(next)
  }, [])

  // 페이지가 바뀌면: 해시가 있으면 그 위치로, 없으면 맨 위로
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (!scrollToHash(window.location.hash, false)) window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(id)
  }, [path])

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

/** 사이트 안 이동용 링크. 새 탭(⌘/Ctrl 클릭) 등 브라우저 기본 동작은 그대로 둔다. */
export function Link({ to, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank')
          return
        e.preventDefault()
        navigate(to)
      }}
    />
  )
}
