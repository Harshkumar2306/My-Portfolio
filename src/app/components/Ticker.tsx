/**
 * Seamless mono marquee strip (desktop only, styled in globals.css).
 * Two identical halves translate -50% for an infinite loop.
 */
export default function Ticker({ items }: { items: string[] }) {
  const row = items.join('  //  ') + '  //  ';
  return (
    <div className="ticker-strip" aria-hidden="true">
      <div className="ticker-track">
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  );
}
