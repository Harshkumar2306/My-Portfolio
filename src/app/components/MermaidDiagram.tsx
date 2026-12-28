"use client";

import { useEffect, useId, useRef, useState } from 'react';
import { FaExpand, FaCompress } from 'react-icons/fa6';

let initialized = false;

function ensureMermaidInit(mermaid: typeof import('mermaid').default) {
  if (initialized) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: '13px',
      primaryColor: '#FFFFFF',
      primaryTextColor: '#1A1A1A',
      primaryBorderColor: '#1A1A1A',
      lineColor: '#1A1A1A',
      secondaryColor: '#F5F3EC',
      tertiaryColor: '#E6Ddfc',
      clusterBkg: '#F5F3EC',
      clusterBorder: '#1A1A1A',
      edgeLabelBackground: '#FFFFFF',
    },
    flowchart: {
      curve: 'basis',
      padding: 16,
      htmlLabels: true,
    },
  });
  initialized = true;
}

export default function MermaidDiagram({
  chart,
  title = 'SYSTEM ARCHITECTURE',
}: {
  chart: string;
  title?: string;
}) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let active = true;
    const renderId = `mmd-${reactId}-${Date.now()}`;

    import('mermaid')
      .then(({ default: mermaid }) => {
        ensureMermaidInit(mermaid);
        return mermaid.render(renderId, chart);
      })
      .then((res) => {
        if (!active) return;
        setSvg(res.svg);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Diagram render error');
      });

    return () => {
      active = false;
    };
  }, [chart, reactId]);

  const body = error ? (
    <div className="mermaid-fallback">
      <p className="label" style={{ marginBottom: '8px' }}>ARCHITECTURE DEFINITION</p>
      <pre>{chart}</pre>
    </div>
  ) : !svg ? (
    <div className="mermaid-loading label label-muted">Rendering architecture blueprint…</div>
  ) : (
    <div
      className="mermaid-svg-wrap"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );

  return (
    <>
      <div className="blueprint-frame">
        <div className="blueprint-frame-bar">
          <span className="label mono" style={{ fontSize: '0.68rem', letterSpacing: '0.16em' }}>
            {title}
          </span>
          <button
            type="button"
            className="blueprint-zoom-btn"
            ref={expandRef}
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Expand architecture diagram"
            aria-haspopup="dialog"
          >
            <FaExpand size={11} /> EXPAND
          </button>
        </div>
        <div className="blueprint-canvas">{body}</div>
      </div>

      <dialog
        ref={dialogRef}
        className="blueprint-dialog"
        aria-label={title + ' — full architecture diagram'}
        onClose={() => expandRef.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      >
        <div className="blueprint-modal-inner">
          <div className="blueprint-frame-bar">
            <span className="label mono" style={{ fontSize: '0.72rem' }}>{title} — FULL VIEW</span>
            <button type="button" autoFocus className="blueprint-zoom-btn" onClick={() => dialogRef.current?.close()} aria-label="Close expanded diagram">
              <FaCompress size={11} /> CLOSE
            </button>
          </div>
          <div className="blueprint-modal-canvas">
            {svg ? <div className="mermaid-svg-wrap" dangerouslySetInnerHTML={{ __html: svg.replaceAll(reactId, reactId + '-expanded') }} /> : body}
          </div>
        </div>
      </dialog>
    </>
  );
}
