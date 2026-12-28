"use client";

import { useEffect, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

interface ScrambleTextProps {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Decrypt-style text scramble: characters resolve left-to-right
 * from random glyphs into the final string. Runs once on mount.
 */
export default function ScrambleText({ text, duration = 1000, delay = 200, className }: ScrambleTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setOutput(text));
      return () => cancelAnimationFrame(frame);
    }

    let raf: number;
    const start = performance.now() + delay;

    const tick = (now: number) => {
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      const reveal = Math.floor(p * text.length);
      let s = text.slice(0, reveal);
      for (let i = reveal; i < text.length; i++) {
        s += text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOutput(s);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, delay]);

  return <span className={className}>{output}</span>;
}
