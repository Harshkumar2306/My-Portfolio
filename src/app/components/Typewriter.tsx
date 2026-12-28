"use client";

import { useEffect, useState } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Typewriter({ text, speed = 50, delay = 300, className, style }: TypewriterProps) {
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let i = 0;
    const startTimeout = setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayed(text);
        setShowCursor(false);
        return;
      }
      setDisplayed('');
      setShowCursor(true);
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          hideTimer = setTimeout(() => setShowCursor(false), 2000);
        }
      }, speed);
    }, delay);
    return () => { clearTimeout(startTimeout); clearInterval(interval); clearTimeout(hideTimer); };
  }, [text, speed, delay]);

  return (
    <span className={className} style={style}>
      {displayed}
      <span
        style={{
          opacity: showCursor ? 1 : 0,
          transition: 'opacity 0.1s',
          fontWeight: 100,
          animation: 'blink 0.8s step-end infinite',
        }}
      >
        |
      </span>
    </span>
  );
}
