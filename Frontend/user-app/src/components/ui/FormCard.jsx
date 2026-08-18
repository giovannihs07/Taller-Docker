export default function FormCard({ title, subtitle, children, footer }) {
  return (
    <div className="form-card">
      <header className="form-card__header">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </header>
      <div className="form-card__body">{children}</div>
      {footer && <footer className="form-card__footer">{footer}</footer>}
    </div>
  );
}
