import { footer, site } from '../content/project'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>{site.name}</strong>
          <span className="small">{footer.version}</span>
        </div>
        <div className="footer__info">
          <p>{footer.project}</p>
          {site.team && (
            <p className="small">
              {site.team.name} · {site.team.members.join(' · ')}
            </p>
          )}
          <p className="footer__disclaimer">{footer.disclaimer}</p>
          <p className="small">{footer.sources}</p>
          <p className="footer__note">{footer.colorNote}</p>
        </div>
      </div>
    </footer>
  )
}
