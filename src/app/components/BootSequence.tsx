"use client";

import { useEffect, useState } from 'react';

const LINES: { text: string; ok: string | null }[] = [
  { text: '> HK.OS v3.0 — cold boot', ok: null },
  { text: '> mounting neural interface', ok: 'OK' },
  { text: '> loading project archives [12/12]', ok: 'OK' },
  { text: '> calibrating render pipeline', ok: 'OK' },
  { text: '> establishing uplink', ok: 'OK' },
  { text: '> all systems nominal', ok: '100%' },
];

/**
 * Fast terminal-style boot overlay (~1.8s). Skippable via click/keypress.
 * Shown once per session by the parent (sessionStorage gate).
 */
export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone();
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => timers.push(setTimeout(() => setCount(i + 1), 150 + i * 140)));
    const total = 150 + LINES.length * 140 + 400;
    timers.push(setTimeout(() => setFading(true), total));
    timers.push(setTimeout(onDone, total + 420));

    const handleKey = () => skip();
    window.addEventListener('keydown', handleKey);

    function skip() {
      setFading(true);
      setTimeout(onDone, 200);
    }

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => {
    if (fading) return;
    setFading(true);
    setTimeout(onDone, 200);
  };

  const progress = Math.round((count / LINES.length) * 100);

  return (
    <div
      className={`boot-overlay ${fading ? 'fading' : ''}`}
      onClick={skip}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); skip(); } }}
      role="button"
      tabIndex={0}
      aria-label="Skip intro sequence"
    >
      <div className="boot-terminal">
        <div className="boot-head">
          <span>HK.OS // BOOT_SEQUENCE</span>
          <span>{progress}%</span>
        </div>
        {LINES.slice(0, count).map((l, i) => (
          <div className="boot-line" key={i}>
            <span>{l.text}</span>
            {l.ok && <span className="ok">[{l.ok}]</span>}
          </div>
        ))}
        <div className="boot-bar">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="boot-skip">Click anywhere to skip</div>
      </div>
    </div>
  );
}
