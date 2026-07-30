/**
 * Futuristic HUD chrome: viewport corner brackets, a vertical data rail
 * (desktop) and a slow ambient scanline sweep. Purely decorative.
 */
export default function HudFrame() {
  return (
    <div className="hud-frame" aria-hidden="true">
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />
      <span className="hud-rail">HK.OS // PORTFOLIO_v3.0 — 16.5062°N / 80.6480°E — SIG 98%</span>
    </div>
  );
}
