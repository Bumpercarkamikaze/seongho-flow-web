import { useState } from 'react'
import { statusLabel, type AssetStatus, type ImageAsset } from '../content/project'
import { useLightbox } from './Lightbox'

export function StatusTag({ status }: { status: AssetStatus }) {
  return <span className={`tag tag--${status}`}>{statusLabel[status]}</span>
}

/** 미확보 이미지 자리. 교체 가능한 영역임을 명확히 보여준다. */
export function Placeholder({ asset, className = '' }: { asset: ImageAsset; className?: string }) {
  return (
    <div className={`placeholder ${className}`} role="img" aria-label={`${asset.caption} — 시안 준비 중`}>
      <div className="placeholder__top">
        <StatusTag status="placeholder" />
        <span className="figure__id">{asset.id}</span>
      </div>
      <div>
        <p className="placeholder__title">{asset.caption}</p>
        {asset.requirement && <p className="placeholder__req">{asset.requirement}</p>}
      </div>
    </div>
  )
}

interface FigureProps {
  asset: ImageAsset
  priority?: boolean
  className?: string
}

/** 클릭 확대가 되는 이미지 + 캡션(상태·ID·비축척 표기). src가 없거나 로딩 실패 시 플레이스홀더. */
export function Figure({ asset, priority = false, className = '' }: FigureProps) {
  const [failed, setFailed] = useState(false)
  const openLightbox = useLightbox()

  const usable = Boolean(asset.src) && !failed

  return (
    <figure className={`figure ${className}`}>
      {usable ? (
        <button
          type="button"
          className="figure__frame"
          onClick={() => openLightbox(asset)}
          aria-label={`${asset.caption} — 크게 보기`}
        >
          <img
            src={asset.src!}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
          />
          <span className="figure__zoom" aria-hidden="true">
            ⤢ 확대
          </span>
        </button>
      ) : (
        <Placeholder asset={asset} />
      )}
      <figcaption className="figure__caption">
        <span className="figure__meta">
          <StatusTag status={usable ? asset.status : 'placeholder'} />
          <span className="figure__id">{asset.id}</span>
        </span>
        <span className="figure__title">{asset.caption}</span>
        {asset.note && <span className="figure__note">{asset.note}</span>}
      </figcaption>
    </figure>
  )
}
