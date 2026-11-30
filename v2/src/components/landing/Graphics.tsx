/**
 * Landing-page graphics. Pure SVG + CSS animation, no libraries.
 * Every moving part is switched off under prefers-reduced-motion (see globals.css, "Landing").
 */

export function HeroClock() {
  const ticks = Array.from({ length: 60 });
  const R = 150;
  const C = 2 * Math.PI * 118;
  return (
    <div className="hero-clock">
      <svg viewBox="0 0 400 400" role="img" aria-labelledby="hc-title" className="h-full w-full">
        <title id="hc-title">A recovery clock: the chance of freezing stolen money drains with every minute</title>
        <defs>
          <radialGradient id="hc-face" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#1f2527" />
            <stop offset="100%" stopColor="#0c0f10" />
          </radialGradient>
          <linearGradient id="hc-gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f4c46c" />
            <stop offset="100%" stopColor="#b8741a" />
          </linearGradient>
        </defs>
        {/* orbit rings */}
        <circle cx="200" cy="200" r="190" fill="none" stroke="#2a3033" strokeDasharray="2 6" className="hc-orbit" />
        <circle cx="200" cy="200" r={R + 18} fill="url(#hc-face)" stroke="#353c3f" />
        {ticks.map((_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const long = i % 5 === 0;
          const r1 = R + 8, r2 = long ? R - 6 : R + 1;
          return <line key={i} x1={200 + r1 * Math.sin(a)} y1={200 - r1 * Math.cos(a)} x2={200 + r2 * Math.sin(a)} y2={200 - r2 * Math.cos(a)} stroke={long ? "#c9b48e" : "#4a5154"} strokeWidth={long ? 2 : 1} />;
        })}
        {/* odds ring: drains from 62% */}
        <circle cx="200" cy="200" r="118" fill="none" stroke="#262c2e" strokeWidth="10" />
        <circle cx="200" cy="200" r="118" fill="none" stroke="url(#hc-gold)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${C}`} className="hc-odds" style={{ ["--c" as string]: C }} transform="rotate(-90 200 200)" />
        {/* hands */}
        <g className="hc-minute"><line x1="200" y1="200" x2="200" y2="96" stroke="#e9dcc3" strokeWidth="4" strokeLinecap="round" /></g>
        <g className="hc-second"><line x1="200" y1="222" x2="200" y2="66" stroke="#e9a23b" strokeWidth="1.6" strokeLinecap="round" /><circle cx="200" cy="66" r="4" fill="#e9a23b" /></g>
        <circle cx="200" cy="200" r="7" fill="#e9a23b" stroke="#0c0f10" strokeWidth="3" />
        <rect x="148" y="246" width="104" height="54" rx="12" fill="#0c0f10" opacity=".85" />
        <text x="200" y="264" textAnchor="middle" className="hc-label">FREEZABLE NOW</text>
        <text x="200" y="292" textAnchor="middle" className="hc-big">60%+</text>
      </svg>
    </div>
  );
}

export function DecayChart() {
  // log-ish time axis: 0 → 40px, 1h → 200, 24h → 420, 7d → 600. y: 100% → 20, 0% → 220.
  return (
    <svg viewBox="-14 0 654 260" role="img" aria-labelledby="dc-t dc-d" className="decay-chart w-full">
      <title id="dc-t">Chance stolen money can still be frozen, by time since the fraud</title>
      <desc id="dc-d">Over 60 percent within minutes, 25 to 40 percent within 24 hours, 5 to 10 percent after seven days.</desc>
      {[0, 25, 50, 75].map((p) => (
        <g key={p}>
          <line x1="40" x2="620" y1={220 - p * 2} y2={220 - p * 2} stroke="var(--line)" strokeDasharray={p ? "3 5" : undefined} />
          <text x="30" y={224 - p * 2} textAnchor="end" className="dc-axis">{p}%</text>
        </g>
      ))}
      {[[40, "0"], [200, "1 hr"], [420, "24 hrs"], [600, "7 days"]].map(([x, l]) => (
        <text key={l as string} x={x as number} y="248" textAnchor="middle" className="dc-axis">{l}</text>
      ))}
      <path d="M40,96 L40,220 L620,220 L620,206 C560,203 480,170 420,155 C340,140 260,128 200,118 C140,108 80,100 40,96 Z" className="dc-area" />
      <path d="M40,96 C80,100 140,108 200,118 C260,128 340,140 420,155 C480,170 560,203 620,206" className="dc-line" pathLength={1} />
      {/* published ranges as bands, anchors as hollow dots */}
      <rect x="412" y="140" width="16" height="30" rx="8" className="dc-band" />
      <rect x="592" y="200" width="16" height="10" rx="5" className="dc-band" />
      <circle cx="40" cy="96" r="6" className="dc-anchor" />
      <circle cx="420" cy="155" r="6" className="dc-anchor" />
      <circle cx="600" cy="205" r="6" className="dc-anchor" />
      <g className="dc-callouts">
        <text x="54" y="84" className="dc-callout">60%+ in minutes</text>
        <text x="406" y="172" className="dc-callout" textAnchor="end">25–40% at a day</text>
        <text x="612" y="150" className="dc-callout" textAnchor="end">5–10% after a week</text>
      </g>
      <circle r="5" className="dc-runner"><animateMotion dur="7s" repeatCount="indefinite" path="M40,96 C80,100 140,108 200,118 C260,128 340,140 420,155 C480,170 560,203 620,206" /></circle>
    </svg>
  );
}

export function MoneyTrail() {
  const L1 = [{ x: 250, y: 70 }, { x: 250, y: 170 }, { x: 250, y: 270 }];
  const L2 = [{ x: 450, y: 40 }, { x: 450, y: 120 }, { x: 450, y: 210 }, { x: 450, y: 300 }];
  const OUT = [{ x: 650, y: 70, l: "Cash out" }, { x: 650, y: 170, l: "Crypto / exchange" }, { x: 650, y: 270, l: "Merchant spend" }];
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}`;
  const src = { x: 70, y: 170 };
  return (
    <svg viewBox="0 0 740 340" role="img" aria-labelledby="mt-t" className="money-trail w-full">
      <title id="mt-t">Stolen money fans out from your account through layers of mule accounts within minutes</title>
      {/* layer bands */}
      <rect x="205" y="14" width="90" height="312" rx="45" className="mt-band mt-band-1" />
      <rect x="405" y="14" width="90" height="312" rx="45" className="mt-band" />
      <text x="250" y="338" textAnchor="middle" className="mt-cap mt-cap-hot">LAYER 1 · FREEZABLE</text>
      <text x="450" y="338" textAnchor="middle" className="mt-cap">LAYER 2–3</text>
      {L1.map((n, i) => <path key={`a${i}`} d={curve(src, n)} className="mt-flow mt-flow-1" style={{ animationDelay: `${i * 0.25}s` }} />)}
      {L1.flatMap((a, i) => L2.filter((_, j) => j === i || j === i + 1).map((b, j) => <path key={`b${i}${j}`} d={curve(a, b)} className="mt-flow mt-flow-2" style={{ animationDelay: `${0.6 + i * 0.2}s` }} />))}
      {L2.map((a, i) => <path key={`c${i}`} d={curve(a, OUT[Math.min(i, 2)])} className="mt-flow mt-flow-3" style={{ animationDelay: `${1.2 + i * 0.2}s` }} />)}
      <g className="mt-node mt-src">
        <circle cx={src.x} cy={src.y} r="34" />
        <path d={`M${src.x - 14},${src.y + 10}h28M${src.x - 11},${src.y + 6}v-14M${src.x - 3.5},${src.y + 6}v-14M${src.x + 3.5},${src.y + 6}v-14M${src.x + 11},${src.y + 6}v-14M${src.x - 16},${src.y - 11}l16,-9l16,9z`} className="mt-glyph" />
        <text x={src.x} y={src.y + 54} textAnchor="middle" className="mt-lbl">Your account</text>
      </g>
      {L1.map((n, i) => <circle key={`n1${i}`} cx={n.x} cy={n.y} r="15" className="mt-node mt-hot" style={{ animationDelay: `${0.4 + i * 0.2}s` }} />)}
      {L2.map((n, i) => <circle key={`n2${i}`} cx={n.x} cy={n.y} r="12" className="mt-node mt-mule" />)}
      {OUT.map((n) => (
        <g key={n.l}>
          <circle cx={n.x} cy={n.y} r="20" className="mt-node mt-out" />
          <text x={n.x} y={n.y + 38} textAnchor="middle" className="mt-lbl">{n.l}</text>
        </g>
      ))}
    </svg>
  );
}
