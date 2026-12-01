import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { ImageAsset } from '../content/project'

type OpenFn = (asset: ImageAsset) => void
const LightboxContext = createContext<OpenFn>(() => {})

export const useLightbox = () => useContext(LightboxContext)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [asset, setAsset] = useState<ImageAsset | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const returnFocus = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDivElement>(null)

  const open = useCallback<OpenFn>((a) => {
    returnFocus.current = document.activeElement as HTMLElement
    setZoomed(false)
    setAsset(a)
  }, [])

  const close = useCallback(() => {
    setAsset(null)
    returnFocus.current?.focus()
  }, [])

  useEffect(() => {
    if (!asset) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
      // 간단한 포커스 트랩
      if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('button')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [asset, close])

  const hint = ['이미지를 누르면 원본 크기로 볼 수 있습니다', 'ESC 또는 배경을 눌러 닫기']
  if (asset?.note) hint.push(asset.note)

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {asset && asset.src && (
        <div ref={dialog} className="lightbox" role="dialog" aria-modal="true" aria-label={`${asset.caption} 확대 보기`}>
          <div className="lightbox__bar">
            <p className="lightbox__title">
              <span className="mono">{asset.id}</span>&nbsp;&nbsp;{asset.caption}
            </p>
            <div className="lightbox__actions">
              <button className="lightbox__btn" type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed}>
                {zoomed ? '화면에 맞추기' : '원본 크기'}
              </button>
              <button ref={closeBtn} className="lightbox__btn" type="button" onClick={close}>
                닫기 ✕
              </button>
            </div>
          </div>
          <div
            className={`lightbox__stage${zoomed ? ' is-zoomed' : ''}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) close()
            }}
          >
            <img
              src={asset.src}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>
          <p className="lightbox__hint">{hint.join(' · ')}</p>
        </div>
      )}
    </LightboxContext.Provider>
  )
}
