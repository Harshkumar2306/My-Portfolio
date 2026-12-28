"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCheck,
  FaCopy,
  FaGithub,
  FaGlobe,
  FaLayerGroup,
  FaServer,
} from 'react-icons/fa6';
import type { ProjectData } from '@/data/projects';
import ProjectVisual from './ProjectVisual';
import MermaidDiagram from './MermaidDiagram';

export default function CaseStudyView({
  project,
  prev,
  next,
  related,
}: {
  project: ProjectData;
  prev: ProjectData;
  next: ProjectData;
  related: ProjectData | null;
}) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const maxNumeric = Math.max(
    ...project.visualDataPoints.map((d) => (typeof d.numeric === 'number' ? d.numeric : 0)),
    1
  );

  const handleCopy = async () => {
    if (!project.codeSnippet?.code) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <main
      className="cs-page"
      style={{ '--pv-accent': project.accent } as React.CSSProperties}
    >
      {/* Sticky Header Bar */}
      <header className="cs-topbar">
        <div className="container cs-topbar-inner">
          <Link href="/?section=1" className="cs-back-link mono">
            <FaArrowLeft size={11} /> BACK TO ARCHIVES
          </Link>

          <div className="cs-breadcrumb mono">
            <span>P.{String(project.index).padStart(2, '0')}</span>
            <span className="cs-sep">/</span>
            <span>{project.category.toUpperCase()}</span>
          </div>

          <div className="cs-topbar-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="archive-icon-btn"
            >
              <FaGithub size={12} /> GITHUB
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="archive-icon-btn archive-icon-live"
              >
                <FaGlobe size={12} /> LIVE DEMO
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="container cs-container">
        {/* Hero Split */}
        <section className="cs-hero">
          <div className="cs-hero-copy">
            <div className="cs-badge-row">
              <span
                className="cs-pill mono"
                style={{ borderColor: project.accent, color: project.accent, backgroundColor: `${project.accent}14` }}
              >
                {project.category}
              </span>
              <span className="cs-pill mono">
                <span className="archive-status-dot" style={{ backgroundColor: project.live ? '#16A34A' : project.accent }} />
                {project.status}
              </span>
            </div>

            <h1 className="cs-title">{project.fullTitle}</h1>
            <p className="cs-tagline mono">{project.tagline}</p>
            <p className="body-text cs-summary">{project.summary}</p>

            {/* Primary Links */}
            <div className="cs-link-row">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="submit-btn cs-cta-btn"
                >
                  <FaGlobe size={12} /> LAUNCH LIVE APP <FaArrowUpRightFromSquare size={10} />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-secondary-btn mono"
              >
                <FaGithub size={13} /> VIEW REPOSITORY
              </a>
              {project.extraLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-secondary-btn mono"
                >
                  {lnk.label.toUpperCase()} <FaArrowUpRightFromSquare size={10} />
                </a>
              ))}
            </div>
          </div>

          {/* Hero Blueprint Visual */}
          <div className="award-card-container cs-hero-visual-wrap" style={{ marginBottom: 0 }}>
            <div className="award-card-offset" style={{ top: '10px', left: '10px' }} />
            <div className="award-card cs-hero-visual-card">
              <ProjectVisual type={project.visualType} accent={project.accent} mode="hero" title={project.title} />
              <div className="cs-visual-footer mono">
                <span>{project.repoName}</span>
                <span>SYSTEM OVERVIEW</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Jump Nav */}
        <nav className="cs-jump-nav mono" aria-label="Case study sections">
          <a href="#metrics">01 OVERVIEW</a>
          <a href="#architecture">02 HOW IT WORKS</a>
          <a href="#pillars">03 KEY HIGHLIGHTS</a>
          {project.codeSnippet && <a href="#code">04 CODE EXAMPLE</a>}
          <a href="#files">05 TECH &amp; FILES</a>
        </nav>

        {/* Metrics Telemetry Strip */}
        <section id="metrics" className="cs-section">
          <div className="cs-metrics-grid">
            {project.metrics.map((m, i) => (
              <div key={m.label} className="award-card-container" style={{ marginBottom: 0 }}>
                <div className="award-card-offset" style={{ top: '6px', left: '6px' }} />
                <div className="award-card cs-metric-card">
                  <span className="card-index">M.{String(i + 1).padStart(2, '0')}</span>
                  <div className="cs-metric-value" style={{ color: i === 0 ? project.accent : '#1A1A1A' }}>
                    {m.value}
                  </div>
                  <div className="cs-metric-label">{m.label}</div>
                  {m.note && <p className="cs-metric-note">{m.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Diagram + Visual Breakdown */}
        <section id="architecture" className="cs-section">
          <div className="cs-section-head">
            <span className="label mono" style={{ color: project.accent }}>02 — HOW IT WORKS</span>
            <h2 className="cs-h2">System Flow &amp; Breakdown</h2>
          </div>

          <div className="cs-arch-grid">
            <div className="award-card-container" style={{ marginBottom: 0 }}>
              <div className="award-card-offset" style={{ top: '8px', left: '8px' }} />
              <div className="award-card" style={{ padding: 0 }}>
                <MermaidDiagram chart={project.architectureMermaid} title={`${project.title.toUpperCase()} — PIPELINE`} />
              </div>
            </div>

            {project.visualDataPoints.length > 0 && (
              <div className="award-card-container" style={{ marginBottom: 0 }}>
                <div className="award-card-offset" style={{ top: '8px', left: '8px' }} />
                <div className="award-card cs-chart-card">
                  <div className="blueprint-frame-bar" style={{ margin: 'calc(-1 * var(--space-3))', marginBottom: 'var(--space-2)' }}>
                    <span className="label mono" style={{ fontSize: '0.68rem', letterSpacing: '0.14em' }}>
                      {project.chartTitle}
                    </span>
                  </div>
                  <div className="cs-bars">
                    {project.visualDataPoints.map((d, idx) => {
                      const pct =
                        typeof d.numeric === 'number'
                          ? Math.max(8, Math.round((d.numeric / maxNumeric) * 100))
                          : 50;
                      return (
                        <div key={d.label} className="cs-bar-row">
                          <div className="cs-bar-meta">
                            <span className="cs-bar-label">{d.label}</span>
                            <span className="cs-bar-val mono">{d.value}</span>
                          </div>
                          <div className="cs-bar-track">
                            <div
                              className="cs-bar-fill"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: idx % 2 === 0 ? project.accent : '#1A1A1A',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Key Highlights */}
        <section id="pillars" className="cs-section">
          <div className="cs-section-head">
            <span className="label mono" style={{ color: project.accent }}>03 — KEY HIGHLIGHTS</span>
            <h2 className="cs-h2">What Makes It Work</h2>
          </div>

          <div className="cs-pillars-grid">
            {project.pillars.map((pillar, i) => (
              <article key={pillar.title} className="award-card-container" style={{ marginBottom: 0 }}>
                <div className="award-card-offset" style={{ top: '7px', left: '7px' }} />
                <div className="award-card cs-pillar-card">
                  <div className="cs-pillar-top">
                    <span className="cs-pillar-num mono" style={{ color: project.accent }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="cs-pillar-title">{pillar.title}</h3>
                      {pillar.subtitle && <p className="label label-muted mono">{pillar.subtitle}</p>}
                    </div>
                  </div>
                  <p className="body-text cs-pillar-detail">{pillar.detail}</p>
                  {pillar.files && pillar.files.length > 0 && (
                    <div className="cs-file-pills">
                      {pillar.files.map((f) => (
                        <code key={f} className="cs-file-pill mono">{f}</code>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Code Example */}
        {project.codeSnippet && (
          <section id="code" className="cs-section">
            <div className="cs-section-head">
              <span className="label mono" style={{ color: project.accent }}>04 — CODE EXAMPLE</span>
              <h2 className="cs-h2">A Look Inside the Code</h2>
            </div>

            <div className="award-card-container" style={{ marginBottom: 0 }}>
              <div className="award-card-offset" style={{ top: '8px', left: '8px' }} />
              <div className="cs-code-card">
                <div className="cs-code-bar">
                  <div className="cs-code-dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                  <code className="cs-code-filename mono">{project.codeSnippet.filename}</code>
                  <button type="button" className="cs-copy-btn mono" onClick={handleCopy}>
                    {copied ? <><FaCheck size={10} /> COPIED</> : <><FaCopy size={10} /> {copyError ? "COPY FAILED — SELECT TEXT" : "COPY"}</>}
                  </button>
                </div>
                <pre className="cs-code-pre mono">
                  <code>{project.codeSnippet.code}</code>
                </pre>
                {project.codeSnippet.caption && (
                  <div className="cs-code-caption">{project.codeSnippet.caption}</div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Files, Features, Tech Stack & Hosting */}
        <section id="files" className="cs-section">
          <div className="cs-section-head">
            <span className="label mono" style={{ color: project.accent }}>05 — TECH &amp; FILES</span>
            <h2 className="cs-h2">Tools, Endpoints &amp; Project Layout</h2>
          </div>

          <div className="cs-two-col">
            {/* Key Files */}
            <div className="award-card-container" style={{ marginBottom: 0 }}>
              <div className="award-card-offset" style={{ top: '7px', left: '7px' }} />
              <div className="award-card cs-panel">
                <h3 className="label mono cs-panel-title">
                  <FaLayerGroup size={12} /> KEY SOURCE FILES
                </h3>
                <ul className="cs-file-list">
                  {project.fileHighlights.map((f) => (
                    <li key={f.path}>
                      <code className="mono">{f.path}</code>
                      <span>{f.purpose}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* API / Stack / Deploy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {project.apiHighlights.length > 0 && (
                <div className="award-card-container" style={{ marginBottom: 0 }}>
                  <div className="award-card-offset" style={{ top: '7px', left: '7px' }} />
                  <div className="award-card cs-panel">
                    <h3 className="label mono cs-panel-title">
                      <FaServer size={12} /> WHAT YOU CAN DO / ENDPOINTS
                    </h3>
                    <ul className="cs-api-list">
                      {project.apiHighlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="award-card-container" style={{ marginBottom: 0 }}>
                <div className="award-card-offset" style={{ top: '7px', left: '7px' }} />
                <div className="award-card cs-panel">
                  <h3 className="label mono cs-panel-title">FULL TECHNOLOGY STACK</h3>
                  <div className="cs-tag-cloud">
                    {project.fullStack.map((t) => (
                      <span key={t} className="archive-tech-pill mono">{t}</span>
                    ))}
                  </div>
                  {project.deploymentTargets.length > 0 && (
                    <>
                      <h4 className="label label-muted mono" style={{ marginTop: '18px', marginBottom: '8px' }}>
                        DEPLOYMENT TARGETS
                      </h4>
                      <div className="cs-tag-cloud">
                        {project.deploymentTargets.map((dt) => (
                          <span key={dt} className="archive-metric-chip mono">{dt}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {project.extraDetails && (
            <div className="cs-note-box" style={{ borderLeftColor: project.accent }}>
              <span className="label mono" style={{ color: project.accent, display: 'block', marginBottom: '6px' }}>
                GOOD TO KNOW
              </span>
              <p className="body-text">{project.extraDetails}</p>
            </div>
          )}
        </section>

        {/* Related Companion Project */}
        {related && (
          <section className="cs-section">
            <div className="cs-related" style={{ borderColor: `${related.accent}55` }}>
              <div>
                <span className="label mono" style={{ color: related.accent }}>
                  COMPANION REPOSITORY
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>{related.title}</h3>
                <p className="body-text" style={{ marginTop: '4px' }}>{related.shortDesc}</p>
              </div>
              <Link href={`/projects/${related.id}?from=1`} className="submit-btn cs-cta-btn">
                EXPLORE {related.title.toUpperCase()} <FaArrowRight size={12} />
              </Link>
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <footer className="cs-pager">
          <Link href={`/projects/${prev.id}?from=1`} className="cs-pager-card">
            <span className="label label-muted mono">
              <FaArrowLeft size={10} /> PREVIOUS · P.{String(prev.index).padStart(2, '0')}
            </span>
            <strong>{prev.title}</strong>
          </Link>
          <Link href="/?section=1" className="cs-pager-center mono">
            ALL ARCHIVES
          </Link>
          <Link href={`/projects/${next.id}?from=1`} className="cs-pager-card cs-pager-right">
            <span className="label label-muted mono">
              NEXT · P.{String(next.index).padStart(2, '0')} <FaArrowRight size={10} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        </footer>
      </div>
    </main>
  );
}
