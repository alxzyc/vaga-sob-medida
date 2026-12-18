import { ArrowUpRight, FileText, ShieldCheck, Sprout } from "lucide-react";
import { m } from "../messages";
export default function Overview({ setup = false }: { setup?: boolean }) {
  return (
    <div className="overview">
      <div className="page-intro">
        <div className="eyebrow">
          <span className="tiny-rule" />
          {m.nav.overview}
        </div>
        <h1>{setup ? m.setupTitle : m.welcome}</h1>
        <p>{setup ? m.setupDescription : m.overviewDescription}</p>
      </div>
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="outline-icon">
            <Sprout size={24} />
          </span>
          <h2>{m.principle}</h2>
          <p>{m.principleText}</p>
          <span className="subtle-label">
            <ShieldCheck size={16} />
            {m.security}
          </span>
        </div>
        <div className="resume-illustration" aria-hidden="true">
          <div className="paper">
            <div className="paper-heading">
              <FileText size={22} />
              <span className="paper-dot" />
            </div>
            <div className="paper-line title" />
            <div className="paper-line subtitle" />
            <div className="paper-divider" />
            <div className="paper-line short" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="paper-line" />
            ))}
            <div className="paper-divider" />
            <div className="paper-line short" />
            {[4, 5].map((i) => (
              <div key={i} className="paper-line" />
            ))}
            <span className="paper-stamp">
              <ShieldCheck size={22} />
            </span>
          </div>
        </div>
      </section>
      {setup && (
        <div className="setup-notice">
          <span className="notice-dot" />
          <div>
            <strong>{m.setupBadge}</strong>
            <p>{m.setupNote}</p>
          </div>
        </div>
      )}
      <section className="next-section">
        <div className="section-heading">
          <h2>{m.foundation}</h2>
          <span>{m.brand}</span>
        </div>
        <p className="section-description">{m.foundationDescription}</p>
        <div className="step-list">
          {m.steps.map((step) => (
            <article key={step.number} className="step">
              <span className="step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
