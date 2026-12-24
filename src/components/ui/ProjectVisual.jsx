import { forwardRef } from 'react'

const W = 320
const H = 128

function prng(start) {
  let s = start
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

const spectrogramCells = (() => {
  const COLS = 32
  const ROWS = 16
  const cw = W / COLS
  const ch = H / ROWS
  const rnd = prng(1337)
  const out = []
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const centre = 4 + 3 * Math.sin(c / 4.5) + 1.2 * Math.sin(c / 1.7)
      const band = Math.exp(-((r - centre) ** 2) / 5.5)
      const harmonic = 0.4 * Math.exp(-((r - centre - 7) ** 2) / 3)
      const energy = Math.min(1, (band + harmonic) * (0.45 + 0.7 * rnd()))
      out.push({
        x: +(c * cw).toFixed(2),
        y: +(r * ch).toFixed(2),
        w: +(cw - 0.7).toFixed(2),
        h: +(ch - 0.7).toFixed(2),
        o: +(0.05 + energy * 0.9).toFixed(3),
      })
    }
  }
  return out
})()

const federatedClients = (() => {
  const cx = W / 2
  const cy = H / 2
  const n = 6
  const rnd = prng(99)
  const out = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    out.push({
      x: +(cx + Math.cos(a) * 108).toFixed(1),
      y: +(cy + Math.sin(a) * 40).toFixed(1),
      active: rnd() > 0.45,
    })
  }
  return out
})()

const anomalyPoints = (() => {
  const rnd = prng(4242)
  const n = 48
  const out = []
  for (let i = 0; i < n; i++) {
    const x = +(((i / (n - 1)) * (W - 24) + 12)).toFixed(1)
    let v = 0.16 + 0.1 * rnd()
    if (i >= 28 && i <= 36) v = 0.6 + 0.32 * rnd()
    else if (i >= 26 && i < 28) v = 0.34 + 0.18 * rnd()
    out.push({ x, y: +(H - 18 - v * (H - 42)).toFixed(1) })
  }
  return out
})()

const hrBars = (() => {
  const rnd = prng(7)
  const out = []
  for (let i = 0; i < 14; i++) {
    out.push({ x: 88 + i * 16, h: +(10 + rnd() * 44).toFixed(1) })
  }
  return out
})()

function Spectrogram() {
  return (
    <g>
      {spectrogramCells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill="currentColor" opacity={c.o} />
      ))}
      <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
    </g>
  )
}

function Federated() {
  return (
    <g>
      {federatedClients.map((c, i) => (
        <line
          key={`l${i}`}
          x1={W / 2}
          y1={H / 2}
          x2={c.x}
          y2={c.y}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray={c.active ? undefined : '3 3'}
          opacity={c.active ? 0.7 : 0.3}
        />
      ))}
      {federatedClients.map((c, i) => (
        <rect
          key={`c${i}`}
          x={c.x - 11}
          y={c.y - 7}
          width="22"
          height="14"
          rx="2"
          fill="currentColor"
          opacity={c.active ? 0.85 : 0.25}
        />
      ))}
      <rect x={W / 2 - 17} y={H / 2 - 12} width="34" height="24" rx="3" fill="currentColor" opacity="0.95" />
      <rect x={W / 2 - 11} y={H / 2 - 6} width="22" height="3" rx="1.5" className="fill-[rgb(var(--hex-void))]" opacity="0.8" />
      <rect x={W / 2 - 11} y={H / 2} width="14" height="3" rx="1.5" className="fill-[rgb(var(--hex-void))]" opacity="0.8" />
    </g>
  )
}

function Anomaly() {
  const line = anomalyPoints.map((p) => `${p.x},${p.y}`).join(' ')
  return (
    <g>
      <rect x="188" y="10" width="52" height="100" fill="currentColor" opacity="0.12" />
      <line x1="12" y1="110" x2="308" y2="110" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <line x1="12" y1="10" x2="12" y2="110" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <polyline points={line} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
      {anomalyPoints
        .filter((_, i) => i >= 28 && i <= 36)
        .map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2" fill="currentColor" />
        ))}
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1="12"
          y1={110 - f * 88}
          x2="308"
          y2={110 - f * 88}
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="2 4"
          opacity="0.18"
        />
      ))}
    </g>
  )
}

function Dashboard() {
  return (
    <g>
      <rect x="8" y="8" width="304" height="112" rx="4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <line x1="8" y1="24" x2="312" y2="24" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {[18, 26, 34].map((x) => (
        <circle key={x} cx={x} cy="16" r="2.4" fill="currentColor" opacity="0.6" />
      ))}
      <rect x="8" y="24" width="64" height="96" fill="currentColor" opacity="0.08" />
      <line x1="72" y1="24" x2="72" y2="120" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {[36, 48, 60, 72, 84].map((y, i) => (
        <rect key={y} x="16" y={y} width={[40, 30, 44, 26, 34][i]} height="4" rx="2" fill="currentColor" opacity={i === 0 ? 0.8 : 0.35} />
      ))}
      {[88, 160, 232].map((x) => (
        <rect key={x} x={x} y="36" width="64" height="26" rx="3" fill="currentColor" opacity="0.14" />
      ))}
      {[92, 164, 236].map((x, i) => (
        <rect key={x} x={x} y="44" width={[30, 22, 34][i]} height="4" rx="2" fill="currentColor" opacity="0.7" />
      ))}
      <line x1="88" y1="108" x2="300" y2="108" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      {hrBars.map((b) => (
        <rect key={b.x} x={b.x} y={108 - b.h} width="9" height={b.h} rx="1.5" fill="currentColor" opacity="0.55" />
      ))}
    </g>
  )
}

function Lattice() {
  const cells = []
  for (let x = 0; x <= W; x += 20) {
    cells.push(<line key={`v${x}`} x1={x} y1="0" x2={x} y2={H} stroke="currentColor" strokeWidth="0.5" opacity="0.18" />)
  }
  for (let y = 0; y <= H; y += 20) {
    cells.push(<line key={`h${y}`} x1="0" y1={y} x2={W} y2={y} stroke="currentColor" strokeWidth="0.5" opacity="0.18" />)
  }
  return <g>{cells}</g>
}

const VISUALS = {
  deepfake: Spectrogram,
  fairness: Federated,
  iot: Anomaly,
  hrms: Dashboard,
}

const ProjectVisual = forwardRef(function ProjectVisual({ id }, ref) {
  const Visual = VISUALS[id] || Lattice
  return (
    <div ref={ref} className="relative h-full w-full bg-void/40 text-accent">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <Visual />
      </svg>
    </div>
  )
})

export default ProjectVisual