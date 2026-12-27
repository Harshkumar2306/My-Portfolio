"use client";

import type { ProjectVisualType } from '@/data/projects';

interface ProjectVisualProps {
  type: ProjectVisualType;
  accent: string;
  mode?: 'card' | 'hero';
  title?: string;
}

export default function ProjectVisual({
  type,
  accent,
  mode = 'card',
  title = 'Project blueprint',
}: ProjectVisualProps) {
  const isHero = mode === 'hero';
  const gridId = `bp-grid-${type}-${mode}`;

  return (
    <div
      className={`project-visual ${isHero ? 'project-visual-hero' : 'project-visual-card'}`}
      style={{ '--pv-accent': accent } as React.CSSProperties}
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="xMidYMid slice"
        className="project-visual-svg"
        role="img"
        aria-label={`${title} technical schematic`}
      >
        <defs>
          <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(26,26,26,0.06)" strokeWidth="0.7" />
          </pattern>
          <linearGradient id={`${gridId}-fade`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <rect width="400" height="180" fill="#F9F7F2" />
        <rect width="400" height="180" fill={`url(#${gridId})`} />
        <rect width="400" height="180" fill={`url(#${gridId}-fade)`} />

        {/* Subtle corner crosshairs */}
        <g stroke="rgba(26,26,26,0.28)" strokeWidth="1" fill="none">
          <path d="M 10 20 L 10 10 L 20 10" />
          <path d="M 380 10 L 390 10 L 390 20" />
          <path d="M 10 160 L 10 170 L 20 170" />
          <path d="M 380 170 L 390 170 L 390 160" />
        </g>

        {type === 'axiom-llm-v2' && (
          <g>
            {/* 24-layer Transformer stack schematic */}
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">AXIOM V2 · 476M · GQA 16Q/4KV · ROPE</text>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = 34 + i * 44;
              return (
                <g key={i}>
                  <rect x={x} y="54" width="32" height="72" rx="3" fill="#fff" stroke="#1A1A1A" strokeWidth="1.2" />
                  <rect x={x + 4} y="60" width="24" height="16" rx="1.5" fill={accent} fillOpacity={0.18 + i * 0.1} stroke={accent} strokeWidth="0.9" />
                  <rect x={x + 4} y="82" width="24" height="8" rx="1" fill="#E2DFD8" />
                  <rect x={x + 4} y="96" width="24" height="24" rx="1.5" fill="#1A1A1A" fillOpacity={0.08 + i * 0.03} stroke="#1A1A1A" strokeWidth="0.7" />
                  {i < 5 && <line x1={x + 32} y1="90" x2={x + 44} y2="90" stroke="#1A1A1A" strokeWidth="1.2" />}
                </g>
              );
            })}
            {/* Residual skip arc */}
            <path d="M 50 54 C 50 34, 270 34, 270 54" fill="none" stroke={accent} strokeWidth="1.3" strokeDasharray="4 3" />
            {/* Hybrid RAG side node */}
            <g transform="translate(306, 52)">
              <rect width="74" height="76" rx="4" fill="#1A1A1A" />
              <text x="10" y="18" fontFamily="monospace" fontSize="7" fill="#E6Ddfc" fontWeight="700">HYBRID RAG</text>
              <rect x="10" y="26" width="54" height="12" rx="2" fill="rgba(255,255,255,0.12)" />
              <text x="15" y="34" fontFamily="monospace" fontSize="6" fill="#fff">FAISS Dense</text>
              <rect x="10" y="42" width="54" height="12" rx="2" fill="rgba(255,255,255,0.12)" />
              <text x="15" y="50" fontFamily="monospace" fontSize="6" fill="#fff">BM25 Sparse</text>
              <rect x="10" y="58" width="54" height="12" rx="2" fill={accent} />
              <text x="17" y="66" fontFamily="monospace" fontSize="6" fill="#fff" fontWeight="700">SSE Stream</text>
            </g>
            <line x1="286" y1="90" x2="306" y2="90" stroke={accent} strokeWidth="1.6" />
            <text x="34" y="148" fontFamily="monospace" fontSize="8" fill="#1A1A1A" fontWeight="700">24 LAYERS · d_model 1024 · SwiGLU 2816 · 4.5B TOKENS</text>
            <rect x="34" y="156" width="220" height="4" rx="2" fill="#E2DFD8" />
            <rect x="34" y="156" width="121" height="4" rx="2" fill={accent} />
            <rect x="155" y="156" width="59" height="4" rx="2" fill="#1A1A1A" />
          </g>
        )}

        {type === 'axiom-llm-v1' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">AXIOM V1 (LLM2) · 114,082,560 PARAMS</text>
            {/* 12 decoder bars */}
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x={30 + i * 21}
                y={128 - (28 + ((i * 11) % 36) + i * 3)}
                width="14"
                height={28 + ((i * 11) % 36) + i * 3}
                rx="1.5"
                fill={i % 3 === 0 ? accent : '#1A1A1A'}
                fillOpacity={0.2 + (i / 12) * 0.65}
              />
            ))}
            <line x1="24" y1="130" x2="288" y2="130" stroke="#1A1A1A" strokeWidth="1.2" />
            {/* Weight tie badge */}
            <path d="M 37 136 C 37 154, 268 154, 268 136" fill="none" stroke="#1A1A1A" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="108" y="143" width="88" height="14" rx="2" fill="#fff" stroke="#1A1A1A" strokeWidth="1" />
            <text x="152" y="152.5" textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill="#1A1A1A" fontWeight="700">WEIGHT TIED LM HEAD</text>
            <g transform="translate(300, 48)">
              <rect width="78" height="82" rx="4" fill="#fff" stroke="#1A1A1A" strokeWidth="1.2" />
              <text x="10" y="18" fontFamily="monospace" fontSize="7" fill="#666">GPT CONFIG</text>
              <text x="10" y="34" fontFamily="monospace" fontSize="9" fill="#1A1A1A" fontWeight="800">L=12 H=12</text>
              <text x="10" y="48" fontFamily="monospace" fontSize="7" fill="#444">GQA 12Q/4KV</text>
              <text x="10" y="61" fontFamily="monospace" fontSize="7" fill="#444">ctx: 1,024</text>
              <text x="10" y="74" fontFamily="monospace" fontSize="7" fill={accent} fontWeight="700">7.5B tokens</text>
            </g>
          </g>
        )}

        {type === 'offline-escrow' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">ZERO-TRUST OFFLINE P2P · QR / NEARBY</text>
            {/* Device A */}
            <rect x="34" y="50" width="66" height="92" rx="8" fill="#fff" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="44" y="64" width="46" height="46" rx="2" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1" />
            {/* Mini QR matrix */}
            <rect x="49" y="69" width="12" height="12" fill="#1A1A1A" />
            <rect x="73" y="69" width="12" height="12" fill="#1A1A1A" />
            <rect x="49" y="93" width="12" height="12" fill="#1A1A1A" />
            <rect x="65" y="77" width="6" height="6" fill={accent} />
            <rect x="73" y="88" width="10" height="10" fill="#1A1A1A" />
            <text x="67" y="128" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1A1A1A" fontWeight="700">SENDER</text>

            {/* Radio Waves */}
            <g fill="none" stroke={accent} strokeWidth="1.5">
              <path d="M 118 76 A 26 26 0 0 1 118 116" opacity="0.9" />
              <path d="M 129 68 A 36 36 0 0 1 129 124" opacity="0.55" />
              <path d="M 140 60 A 46 46 0 0 1 140 132" opacity="0.3" />
            </g>

            {/* Escrow Badge */}
            <rect x="160" y="66" width="80" height="58" rx="4" fill="#1A1A1A" />
            <text x="200" y="84" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#E6Ddfc" fontWeight="700">ESCROW LOCK</text>
            <text x="200" y="99" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#fff" fontWeight="800">24h TTL</text>
            <text x="200" y="114" textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill={accent}>6 SEC CHECKS</text>

            {/* Device B */}
            <g fill="none" stroke={accent} strokeWidth="1.5">
              <path d="M 282 76 A 26 26 0 0 0 282 116" opacity="0.9" />
              <path d="M 271 68 A 36 36 0 0 0 271 124" opacity="0.55" />
              <path d="M 260 60 A 46 46 0 0 0 260 132" opacity="0.3" />
            </g>
            <rect x="300" y="50" width="66" height="92" rx="8" fill="#fff" stroke="#1A1A1A" strokeWidth="1.5" />
            <circle cx="333" cy="88" r="18" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5" />
            <path d="M 325 88 L 331 94 L 342 82" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="333" y="128" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1A1A1A" fontWeight="700">RECEIVER</text>
            <text x="200" y="162" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">HIVE LOCAL LEDGER  ⇄  3s RIVERPOD SYNC QUEUE</text>
          </g>
        )}

        {type === 'bank-ledger' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">DOUBLE-ENTRY CLOUD LEDGER · NEXT.JS 16</text>
            {/* Ledger Blocks */}
            {[
              { x: 26, y: 50, tag: 'POST /sync/tx', val: 'uuid::rx' },
              { x: 146, y: 50, tag: 'ESCROW ENGINE', val: '2-WAY MATCH' },
              { x: 266, y: 50, tag: 'MONGODB ATLAS', val: 'ATOMIC SET' },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={b.y} width="108" height="48" rx="4" fill={i === 1 ? '#1A1A1A' : '#fff'} stroke="#1A1A1A" strokeWidth="1.3" />
                <text x={b.x + 10} y={b.y + 18} fontFamily="monospace" fontSize="6.8" fill={i === 1 ? '#E6Ddfc' : '#666'} fontWeight="700">{b.tag}</text>
                <text x={b.x + 10} y={b.y + 36} fontFamily="monospace" fontSize="10" fill={i === 1 ? '#fff' : '#1A1A1A'} fontWeight="800">{b.val}</text>
                {i < 2 && <line x1={b.x + 108} y1={b.y + 24} x2={b.x + 120} y2={b.y + 24} stroke={accent} strokeWidth="2" />}
              </g>
            ))}
            {/* Transaction sparkline */}
            <rect x="26" y="112" width="348" height="48" rx="4" fill="#fff" stroke="#1A1A1A" strokeWidth="1" />
            <path d="M 40 146 L 78 138 L 116 142 L 154 128 L 192 134 L 230 120 L 268 126 L 306 118 L 358 122" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 40 146 L 78 138 L 116 142 L 154 128 L 192 134 L 230 120 L 268 126 L 306 118 L 358 122 L 358 152 L 40 152 Z" fill={accent} fillOpacity="0.12" />
            <circle cx="230" cy="120" r="3.5" fill={accent} />
            <circle cx="306" cy="118" r="3.5" fill="#1A1A1A" />
            <text x="38" y="125" fontFamily="monospace" fontSize="7" fill="#666">CLERK AUTH · ONLINE UPI + OFFLINE SYNC</text>
          </g>
        )}

        {type === 'survival-ml' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">COMPETING-RISK SURVIVAL · MACRO STRESS</text>
            {/* Grid axes */}
            <line x1="36" y1="142" x2="262" y2="142" stroke="#1A1A1A" strokeWidth="1.2" />
            <line x1="36" y1="48" x2="36" y2="142" stroke="#1A1A1A" strokeWidth="1.2" />
            {/* Stress band */}
            <path d="M 36 136 Q 110 122, 180 94 T 258 64 L 258 96 Q 180 116, 110 132 T 36 138 Z" fill={accent} fillOpacity="0.16" />
            {/* Default curve */}
            <path d="M 36 136 Q 110 122, 180 94 T 258 64" fill="none" stroke={accent} strokeWidth="2.4" />
            {/* Prepay curve */}
            <path d="M 36 136 Q 115 102, 185 88 T 258 80" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeDasharray="5 3" />
            <text x="192" y="60" fontFamily="monospace" fontSize="6.8" fill={accent} fontWeight="700">CIF DEFAULT</text>
            <text x="196" y="106" fontFamily="monospace" fontSize="6.8" fill="#1A1A1A">CIF PREPAY</text>
            {/* Right KPI cards */}
            <g transform="translate(278, 48)">
              <rect width="98" height="28" rx="3" fill="#fff" stroke="#1A1A1A" strokeWidth="1.1" />
              <text x="8" y="12" fontFamily="monospace" fontSize="6.5" fill="#666">12m AUC (HGB)</text>
              <text x="8" y="23" fontFamily="monospace" fontSize="10" fill={accent} fontWeight="800">0.960</text>
            </g>
            <g transform="translate(278, 82)">
              <rect width="98" height="28" rx="3" fill="#fff" stroke="#1A1A1A" strokeWidth="1.1" />
              <text x="8" y="12" fontFamily="monospace" fontSize="6.5" fill="#666">DRIFT RULES</text>
              <text x="8" y="23" fontFamily="monospace" fontSize="10" fill="#1A1A1A" fontWeight="800">14 CHECKS</text>
            </g>
            <g transform="translate(278, 116)">
              <rect width="98" height="28" rx="3" fill="#1A1A1A" />
              <text x="8" y="12" fontFamily="monospace" fontSize="6.5" fill="#E6Ddfc">PYTEST SUITE</text>
              <text x="8" y="23" fontFamily="monospace" fontSize="10" fill="#fff" fontWeight="800">58 / 58 PASS</text>
            </g>
            <text x="36" y="158" fontFamily="monospace" fontSize="7.5" fill="#444">ZERO-LEAKAGE · ECE 0.024 · PSI + MAD + CRAMÉR V</text>
          </g>
        )}

        {type === 'nmt-transformer' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">113.29M SEQ2SEQ · EN / HI / TA / TE</text>
            {/* Encoder stack */}
            <rect x="28" y="54" width="66" height="84" rx="4" fill="#fff" stroke="#1A1A1A" strokeWidth="1.3" />
            <text x="61" y="70" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#1A1A1A" fontWeight="800">8× ENC</text>
            {[0, 1, 2, 3].map((r) => (
              <rect key={r} x="38" y={78 + r * 14} width="46" height="9" rx="1.5" fill={accent} fillOpacity={0.22 + r * 0.16} />
            ))}
            {/* Cross-attention heatmap */}
            <g transform="translate(132, 52)">
              {Array.from({ length: 6 }).map((_, r) =>
                Array.from({ length: 6 }).map((__, c) => {
                  const diag = Math.max(0.08, 1 - Math.abs(r - c) * 0.34);
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 14}
                      y={r * 14}
                      width="12"
                      height="12"
                      rx="1.5"
                      fill={diag > 0.6 ? accent : '#1A1A1A'}
                      fillOpacity={diag * 0.85}
                    />
                  );
                })
              )}
              <text x="42" y="96" textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill="#666">CROSS-ATTENTION</text>
            </g>
            {/* Decoder stack */}
            <rect x="252" y="64" width="66" height="74" rx="4" fill="#1A1A1A" />
            <text x="285" y="80" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#E6Ddfc" fontWeight="800">4× DEC</text>
            {[0, 1, 2].map((r) => (
              <rect key={r} x="262" y={88 + r * 14} width="46" height="9" rx="1.5" fill={accent} fillOpacity={0.5 + r * 0.2} />
            ))}
            {/* Connections */}
            <line x1="94" y1="96" x2="132" y2="96" stroke="#1A1A1A" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="216" y1="96" x2="252" y2="96" stroke={accent} strokeWidth="1.5" />
            {/* Language pills */}
            {['EN', 'हिं', 'த', 'తె'].map((l, i) => (
              <g key={l} transform={`translate(334, ${54 + i * 22})`}>
                <rect width="40" height="17" rx="3" fill="#fff" stroke="#1A1A1A" strokeWidth="1" />
                <text x="20" y="12" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#1A1A1A" fontWeight="700">{l}</text>
              </g>
            ))}
            <text x="28" y="160" fontFamily="monospace" fontSize="7.5" fill="#444">ROPE + SWIGLU + QK-NORM · 34.22 BLEU (hi→en)</text>
          </g>
        )}

        {type === 'voice-dag' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">5-NODE LANGGRAPH · VAPI TELEPHONY</text>
            {/* Audio waveform */}
            <g transform="translate(24, 58)">
              {[8, 18, 28, 14, 34, 22, 10, 26, 16, 8].map((h, i) => (
                <rect key={i} x={i * 5} y={24 - h / 2} width="3" height={h} rx="1.5" fill={accent} />
              ))}
              <text x="24" y="54" textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill="#666">VAPI WS</text>
            </g>
            {/* DAG Nodes */}
            {[
              { x: 96, y: 66, t: 'INGEST' },
              { x: 162, y: 46, t: 'SENTIMENT' },
              { x: 162, y: 92, t: 'EVALUATE' },
              { x: 242, y: 66, t: 'CONF<0.6?' },
              { x: 318, y: 66, t: 'STATE SYNC' },
            ].map((n, i) => (
              <g key={i}>
                <rect x={n.x} y={n.y} width="58" height="28" rx="4" fill={i === 3 ? '#1A1A1A' : '#fff'} stroke="#1A1A1A" strokeWidth="1.2" />
                <text x={n.x + 29} y={n.y + 17} textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill={i === 3 ? '#E6Ddfc' : '#1A1A1A'} fontWeight="700">{n.t}</text>
              </g>
            ))}
            <g stroke="#1A1A1A" strokeWidth="1.2" fill="none">
              <path d="M 74 80 L 96 80" stroke={accent} strokeWidth="1.6" />
              <path d="M 154 74 L 162 60" />
              <path d="M 154 86 L 162 106" />
              <path d="M 220 60 L 242 74" />
              <path d="M 220 106 L 242 86" />
              <path d="M 300 80 L 318 80" stroke={accent} strokeWidth="1.6" />
            </g>
            <text x="200" y="152" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">ASYNC SEMAPHORE(5) · 4-TIER LLM FALLBACK · HITL GATE</text>
          </g>
        )}

        {type === 'radar-scope' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">20 HZ PHYSICS · 60 FPS HIDPI RADAR</text>
            {/* Radar Scope */}
            <g transform="translate(150, 96)">
              <circle r="68" fill="#11161A" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle r="48" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="0.8" />
              <circle r="28" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="0.8" />
              <line x1="-68" y1="0" x2="68" y2="0" stroke="rgba(56,189,248,0.18)" strokeWidth="0.7" />
              <line x1="0" y1="-68" x2="0" y2="68" stroke="rgba(56,189,248,0.18)" strokeWidth="0.7" />
              {/* Sweep wedge */}
              <path d="M 0 0 L 48 -48 A 68 68 0 0 1 68 0 Z" fill="#38BDF8" fillOpacity="0.18" />
              <line x1="0" y1="0" x2="48" y2="-48" stroke="#38BDF8" strokeWidth="1.4" />
              {/* Runway */}
              <line x1="-18" y1="4" x2="18" y2="-4" stroke="#E2E8F0" strokeWidth="2" />
              {/* Aircraft blips */}
              <circle cx="-26" cy="-22" r="2.8" fill="#38BDF8" />
              <line x1="-26" y1="-22" x2="-14" y2="-16" stroke="#38BDF8" strokeWidth="1" />
              <text x="-48" y="-28" fontFamily="monospace" fontSize="6" fill="#E0F2FE">AI204 FL180</text>
              <circle cx="22" cy="18" r="2.8" fill="#F59E0B" />
              <circle cx="22" cy="18" r="10" fill="none" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="2 2" />
              <text x="28" y="30" fontFamily="monospace" fontSize="6" fill="#FDE68A">6E512 TA</text>
            </g>
            {/* Telemetry panel */}
            <g transform="translate(244, 48)">
              <rect width="130" height="98" rx="4" fill="#fff" stroke="#1A1A1A" strokeWidth="1.2" />
              <text x="10" y="18" fontFamily="monospace" fontSize="7" fill="#666">SECTOR STATUS</text>
              <text x="10" y="34" fontFamily="monospace" fontSize="11" fill="#1A1A1A" fontWeight="800">20Hz / 60FPS</text>
              <text x="10" y="52" fontFamily="monospace" fontSize="7.2" fill={accent} fontWeight="700">TCAS: 5u RA / 12u TA</text>
              <text x="10" y="67" fontFamily="monospace" fontSize="7.2" fill="#444">RWY: 09L / 27R</text>
              <text x="10" y="82" fontFamily="monospace" fontSize="7.2" fill="#444">GATES: A1–A6 (15 max)</text>
            </g>
          </g>
        )}

        {type === 'webrtc-mesh' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">WEBRTC P2P MESH · WEB + EXPO 57</text>
            {/* Full mesh lines */}
            {(() => {
              const pts = [
                { x: 112, y: 66, label: 'P1' },
                { x: 200, y: 48, label: 'P2' },
                { x: 288, y: 66, label: 'P3' },
                { x: 146, y: 128, label: 'P4' },
                { x: 254, y: 128, label: 'P5' },
              ];
              return (
                <>
                  {pts.map((a, i) =>
                    pts.slice(i + 1).map((b, j) => (
                      <line
                        key={`${i}-${j}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={(i + j) % 2 === 0 ? accent : '#1A1A1A'}
                        strokeOpacity={0.42}
                        strokeWidth="1.2"
                      />
                    ))
                  )}
                  {/* Signaling hub */}
                  <rect x="172" y="82" width="56" height="22" rx="11" fill="#1A1A1A" />
                  <text x="200" y="96" textAnchor="middle" fontFamily="monospace" fontSize="6.5" fill="#E6Ddfc" fontWeight="700">SOCKET.IO</text>
                  {pts.map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="13" fill="#fff" stroke={i === 1 ? accent : '#1A1A1A'} strokeWidth="1.8" />
                      <text x={p.x} y={p.y + 3} textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#1A1A1A" fontWeight="800">{p.label}</text>
                    </g>
                  ))}
                </>
              );
            })()}
            <text x="200" y="162" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">METERED TURN TLS:443 · SENT / DELIVERED / READ</text>
          </g>
        )}

        {type === 'vision-net' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">EFFICIENTNETV2-M · 23 MARINE SPECIES</text>
            {/* Feature pyramid */}
            {[
              { x: 28, y: 48, w: 32, h: 90 },
              { x: 70, y: 58, w: 28, h: 70 },
              { x: 108, y: 68, w: 24, h: 50 },
              { x: 142, y: 76, w: 20, h: 34 },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill={accent} fillOpacity={0.18 + i * 0.18} stroke="#1A1A1A" strokeWidth="1.1" />
            ))}
            {/* Dual head probabilities */}
            <g transform="translate(190, 48)">
              <text x="0" y="8" fontFamily="monospace" fontSize="7" fill="#666">ACCURACY ABLATION</text>
              {[
                { l: 'Base', v: 87.4, c: '#94A3B8' },
                { l: '+Tax', v: 89.2, c: '#64748B' },
                { l: '+EMA', v: 91.5, c: '#1A1A1A' },
                { l: '+TTA', v: 94.2, c: accent },
              ].map((row, i) => (
                <g key={row.l} transform={`translate(0, ${18 + i * 21})`}>
                  <text x="0" y="10" fontFamily="monospace" fontSize="7" fill="#1A1A1A" fontWeight="700">{row.l}</text>
                  <rect x="34" y="2" width="110" height="10" rx="2" fill="#E2DFD8" />
                  <rect x="34" y="2" width={row.v * 1.1} height="10" rx="2" fill={row.c} />
                  <text x="150" y="10" fontFamily="monospace" fontSize="7" fill="#1A1A1A" fontWeight="700">{row.v}%</text>
                </g>
              ))}
            </g>
            <text x="200" y="160" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">53.5M PARAMS · 99.12% ROC-AUC · WIKIPEDIA AGENT</text>
          </g>
        )}

        {type === 'spectral-map' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">SENTINEL-2 · K-MEANS NDVI / SAVI / NDWI</text>
            {/* Satellite raster matrix */}
            <g transform="translate(34, 48)">
              {[
                '#15803D', '#16A34A', '#22C55E', '#84CC16', '#EAB308', '#15803D', '#16A34A',
                '#166534', '#15803D', '#84CC16', '#FACC15', '#CA8A04', '#22C55E', '#15803D',
                '#14532D', '#166534', '#22C55E', '#EAB308', '#DC2626', '#EAB308', '#16A34A',
                '#166534', '#15803D', '#4ADE80', '#84CC16', '#EAB308', '#22C55E', '#166534',
                '#14532D', '#15803D', '#16A34A', '#22C55E', '#4ADE80', '#16A34A', '#14532D',
              ].map((col, idx) => {
                const r = Math.floor(idx / 7);
                const c = idx % 7;
                return <rect key={idx} x={c * 24} y={r * 19} width="22" height="17" rx="1.5" fill={col} fillOpacity="0.82" />;
              })}
              {/* Polygon AOI overlay */}
              <polygon points="18,16 142,10 156,74 36,88" fill="none" stroke="#fff" strokeWidth="1.8" strokeDasharray="4 2" />
            </g>
            {/* Spectral bands legend */}
            <g transform="translate(228, 52)">
              <rect width="144" height="86" rx="4" fill="#fff" stroke="#1A1A1A" strokeWidth="1.2" />
              <text x="12" y="18" fontFamily="monospace" fontSize="7" fill="#666">3-CLASS K-MEANS</text>
              <circle cx="16" cy="36" r="4" fill="#15803D" />
              <text x="26" y="39" fontFamily="monospace" fontSize="7.5" fill="#1A1A1A">Healthy Canopy</text>
              <circle cx="16" cy="54" r="4" fill="#EAB308" />
              <text x="26" y="57" fontFamily="monospace" fontSize="7.5" fill="#1A1A1A">Moderate Stress</text>
              <circle cx="16" cy="72" r="4" fill="#DC2626" />
              <text x="26" y="75" fontFamily="monospace" fontSize="7.5" fill="#1A1A1A">Critical Zone</text>
            </g>
            <text x="200" y="160" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">20m RESOLUTION · 25,000 ha MAX AOI · &lt;35% CLOUD</text>
          </g>
        )}

        {type === 'metro-graph' && (
          <g>
            <text x="20" y="28" fontFamily="monospace" fontSize="8" fill="#666" letterSpacing="1.2">DELHI METRO · 136 STATIONS · 0 NPM DEPS</text>
            {/* Stylized transit map */}
            <g fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 32 96 L 146 96 L 236 96 L 368 82" stroke="#2563EB" />
              <path d="M 188 42 L 188 96 L 188 148" stroke="#EAB308" />
              <path d="M 64 56 L 188 70 L 320 58" stroke="#DC2626" />
              <path d="M 240 44 L 240 96 L 296 146" stroke="#7C3AED" />
              <path d="M 52 132 L 146 96" stroke="#16A34A" />
              <path d="M 118 148 L 188 118 L 240 96" stroke="#EA580C" strokeDasharray="6 4" />
            </g>
            {/* Interchange nodes */}
            {[
              { x: 146, y: 96, l: 'Kirti' },
              { x: 188, y: 96, l: 'Rajiv' },
              { x: 240, y: 96, l: 'Mandi' },
              { x: 188, y: 70, l: 'Kash.' },
              { x: 320, y: 58, l: 'Dil.' },
              { x: 64, y: 56, l: 'Rith.' },
            ].map((s, i) => (
              <g key={i}>
                <circle cx={s.x} cy={s.y} r="5.5" fill="#fff" stroke="#1A1A1A" strokeWidth="2" />
                {i < 3 && <text x={s.x} y={s.y + 16} textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#1A1A1A" fontWeight="700">{s.l}</text>}
              </g>
            ))}
            <text x="200" y="164" textAnchor="middle" fontFamily="monospace" fontSize="7.5" fill="#444">C++14 BFS CLI  +  DIJKSTRA TRANSFER-AWARE WEB ROUTER</text>
          </g>
        )}
      </svg>
    </div>
  );
}
