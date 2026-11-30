/**
 * Animated graphics for the action room. SVG + CSS only; every animation is off
 * under prefers-reduced-motion (globals.css, "App motion").
 */

/** Gauge ring for the recovery clock. Fills to the current odds, with a slow sweeping hand. */
export function OddsRing({ p, color }: { p: number; color: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 128 128" className="odds-ring h-[112px] w-[112px] shrink-0 sm:h-[128px] sm:w-[128px]" aria-hidden="true">
      {Array.from({ length: 40 }).map((_, i) => {
        const a = (i / 40) * Math.PI * 2;
        return <line key={i} x1={64 + 61 * Math.sin(a)} y1={64 - 61 * Math.cos(a)} x2={64 + (i % 5 ? 58 : 55) * Math.sin(a)} y2={64 - (i % 5 ? 58 : 55) * Math.cos(a)} stroke="var(--line-strong)" strokeWidth={i % 5 ? 1 : 1.6} />;
      })}
      <circle cx="64" cy="64" r={r} fill="none" stroke="var(--surface-sunken)" strokeWidth="9" />
      <circle cx="64" cy="64" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round"
        strokeDasharray={c} className="odds-ring-fill" style={{ ["--c" as string]: c, ["--off" as string]: c * (1 - p) }} transform="rotate(-90 64 64)" />
      <g className="odds-ring-hand"><line x1="64" y1="64" x2="64" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" /><circle cx="64" cy="20" r="3" fill={color} /></g>
      <circle cx="64" cy="64" r="5" fill={color} />
      <circle cx="64" cy="64" r="5" fill="none" stroke={color} className="odds-ring-ping" />
    </svg>
  );
}

/** Live network of where the money has spread: node size and flow strength follow each layer's share. */
export function FlowGraph({ layers }: { layers: { key: string; share: number; gone: boolean }[] }) {
  const W = 560, H = 150;
  const cols = layers.length + 1;
  const x = (i: number) => 34 + (i * (W - 68)) / (cols - 1);
  const counts = [1, ...layers.map((_, i) => Math.min(2 + i * 2, 5))];
  const nodes = counts.map((n, ci) => Array.from({ length: n }).map((_, k) => ({ x: x(ci), y: n === 1 ? H / 2 : 22 + (k * (H - 44)) / (n - 1) })));
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="flow-graph mt-5 w-full" role="img" aria-label="Animated map of the money spreading across layers of accounts">
      {nodes.slice(1).map((col, ci) => {
        const prev = nodes[ci];
        const share = layers[ci].share;
        const gone = layers[ci].gone;
        return col.map((b, k) => {
          const a = prev[Math.min(Math.floor((k * prev.length) / col.length), prev.length - 1)];
          return (
            <path key={`${ci}-${k}`} d={curve(a, b)} className={`fg-flow ${gone ? "is-gone" : ""}`}
              style={{ opacity: 0.18 + Math.min(share * 1.6, 0.82), animationDuration: `${1.2 + ci * 0.35}s` }} />
          );
        });
      })}
      {nodes.map((col, ci) => col.map((n, k) => {
        if (ci === 0) return <g key="src"><circle cx={n.x} cy={n.y} r="15" className="fg-src" /><circle cx={n.x} cy={n.y} r="15" className="fg-src-ping" /></g>;
        const layer = layers[ci - 1];
        const r = 4 + Math.sqrt(layer.share) * 9;
        return <circle key={`${ci}-${k}`} cx={n.x} cy={n.y} r={r} className={`fg-node ${layer.gone ? "is-gone" : ci === 1 ? "is-hot" : ""}`} style={{ animationDelay: `${(ci * 3 + k) * 0.18}s` }} />;
      }))}
    </svg>
  );
}

/** Big animated microphone for voice triage. */
export function MicOrb({ live }: { live: boolean }) {
  return (
    <span className={`mic-orb ${live ? "is-live" : ""}`} aria-hidden="true">
      <span className="mic-orb-ring" /><span className="mic-orb-ring" /><span className="mic-orb-ring" />
      <svg viewBox="0 0 24 24" className="mic-orb-icon"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 0 0-7 0v5A3.5 3.5 0 0 0 12 15Zm6-3.5a.75.75 0 0 0-1.5 0 4.5 4.5 0 0 1-9 0 .75.75 0 0 0-1.5 0 6 6 0 0 0 5.25 5.95V20h-2a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-2v-2.55A6 6 0 0 0 18 11.5Z" fill="currentColor" /></svg>
    </span>
  );
}

export function LiveBars({ live }: { live: boolean }) {
  return (
    <span className={`live-bars ${live ? "is-live" : ""}`} aria-hidden="true">
      {Array.from({ length: 28 }).map((_, k) => <span key={k} style={{ animationDelay: `${(k * 97) % 800}ms`, height: `${20 + ((k * 41) % 70)}%` }} />)}
    </span>
  );
}
