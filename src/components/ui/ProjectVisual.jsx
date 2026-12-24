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

const spendBars = (() => {
  const rnd = prng(555)
  const out = []
  for (let i = 0; i < 6; i++) {
    out.push({ x: 204 + i * 17, h: +(12 + rnd() * 44).toFixed(1) })
  }
  return out
})()

const meshPackets = [
  { x: 108, o: 0.85 },
  { x: 148, o: 0.55 },
  { x: 188, o: 0.3 },
]

const cubeStickers = (() => {
  const rnd = prng(777)
  const out = []
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      out.push({ r, c, o: +(0.2 + rnd() * 0.65).toFixed(2) })
    }
  }
  return out
})()

const moveStack = [
  { y: 34, w: 26, o: 0.7 },
  { y: 50, w: 18, o: 0.5 },
  { y: 66, w: 24, o: 0.35 },
  { y: 82, w: 14, o: 0.25 },
]

function ApprovalFlow() {
  return (
    <g>
      <rect x="10" y="44" width="52" height="40" rx="3" fill="currentColor" opacity="0.12" />
      <rect x="10" y="44" width="52" height="40" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <rect x="17" y="53" width="36" height="3" rx="1.5" fill="currentColor" opacity="0.7" />
      <rect x="17" y="61" width="26" height="3" rx="1.5" fill="currentColor" opacity="0.45" />
      <rect x="17" y="69" width="31" height="3" rx="1.5" fill="currentColor" opacity="0.3" />
      <line x1="62" y1="64" x2="76" y2="64" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <polygon points="76,60 84,64 76,68" fill="currentColor" opacity="0.6" />
      <polygon points="104,46 122,64 104,82 86,64" fill="currentColor" opacity="0.1" />
      <polygon points="104,46 122,64 104,82 86,64" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="122" y1="64" x2="140" y2="64" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {[22, 55, 88].map((y, i) => (
        <g key={y}>
          <rect x="140" y={y} width="40" height="18" rx="2" fill="currentColor" opacity={0.15 + i * 0.25} />
          <circle cx="149" cy={y + 9} r="3" fill="currentColor" opacity="0.8" />
          <rect x="156" y={y + 7.5} width="18" height="3" rx="1.5" fill="currentColor" opacity="0.6" />
        </g>
      ))}
      <line x1="160" y1="40" x2="160" y2="55" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.45" />
      <line x1="160" y1="73" x2="160" y2="88" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.45" />
      <line x1="180" y1="64" x2="196" y2="64" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <line x1="200" y1="110" x2="308" y2="110" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      {spendBars.map((b, i) => (
        <rect key={b.x} x={b.x} y={110 - b.h} width="10" height={b.h} rx="1.5" fill="currentColor" opacity={i === 5 ? 0.9 : 0.5} />
      ))}
      <polyline
        points={spendBars.map((b) => `${b.x + 5},${110 - b.h - 4}`).join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
    </g>
  )
}

function P2PMesh() {
  return (
    <g>
      <rect x="16" y="40" width="44" height="30" rx="3" fill="currentColor" opacity="0.14" />
      <rect x="16" y="40" width="44" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <line x1="10" y1="78" x2="66" y2="78" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <rect x="24" y="48" width="28" height="3" rx="1.5" fill="currentColor" opacity="0.6" />
      <rect x="24" y="56" width="18" height="3" rx="1.5" fill="currentColor" opacity="0.4" />
      <rect x="260" y="40" width="44" height="30" rx="3" fill="currentColor" opacity="0.14" />
      <rect x="260" y="40" width="44" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <line x1="254" y1="78" x2="310" y2="78" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <rect x="268" y="48" width="28" height="3" rx="1.5" fill="currentColor" opacity="0.6" />
      <rect x="268" y="56" width="18" height="3" rx="1.5" fill="currentColor" opacity="0.4" />
      <line x1="60" y1="55" x2="248" y2="55" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
      {meshPackets.map((p) => (
        <rect key={p.x} x={p.x} y="51" width="8" height="8" rx="1.5" fill="currentColor" opacity={p.o} />
      ))}
      <polygon points="248,50 258,55 248,60" fill="currentColor" opacity="0.7" />
      <rect x="155" y="30" width="12" height="9" rx="1.5" fill="currentColor" opacity="0.75" />
      <path d="M157.5 30 V26.5 A3.5 3.5 0 0 1 164.5 26.5 V30" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.75" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={122 + i * 16} y="88" width={i % 2 ? 8 : 11} height="6" rx="1" fill="currentColor" opacity="0.45" />
      ))}
    </g>
  )
}

function CubeScan() {
  return (
    <g>
      {cubeStickers.map((s) => (
        <rect
          key={`${s.r}-${s.c}`}
          x={30 + s.c * 30}
          y={18 + s.r * 30}
          width="26"
          height="26"
          rx="2"
          fill="currentColor"
          opacity={s.o}
        />
      ))}
      <path d="M22 26 V14 H34" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
      <path d="M112 14 H124 V26" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
      <path d="M22 100 V112 H34" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
      <path d="M124 100 V112 H112" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
      <rect x="22" y="55" width="102" height="12" fill="currentColor" opacity="0.08" />
      <line x1="22" y1="61" x2="124" y2="61" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="132" y1="61" x2="160" y2="61" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <polygon points="160,56 170,61 160,66" fill="currentColor" opacity="0.65" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect
          key={i}
          x={182 + (i % 3) * 25}
          y={25 + Math.floor(i / 3) * 25}
          width="22"
          height="22"
          rx="2"
          fill="currentColor"
          opacity="0.12"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      <path d="M211 61 L216 66.5 L226 54.5" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.9" />
      {moveStack.map((m) => (
        <rect key={m.y} x="276" y={m.y} width={m.w} height="4" rx="2" fill="currentColor" opacity={m.o} />
      ))}
    </g>
  )
}

function GalleryGrid() {
  return (
    <g>
      <rect x="10" y="10" width="300" height="108" rx="4" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <line x1="10" y1="26" x2="310" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="22" cy="18" r="2.2" fill="currentColor" opacity="0.5" />
      <circle cx="31" cy="18" r="2.2" fill="currentColor" opacity="0.5" />
      <circle cx="40" cy="18" r="2.2" fill="currentColor" opacity="0.5" />
      <rect x="11" y="27" width="57" height="90" fill="currentColor" opacity="0.07" />
      <line x1="68" y1="26" x2="68" y2="118" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="39" cy="46" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
      <circle cx="39" cy="43" r="3" fill="currentColor" opacity="0.6" />
      <path d="M33 52 Q39 47 45 52" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      <rect x="20" y="68" width="38" height="3.5" rx="1.75" fill="currentColor" opacity="0.55" />
      <rect x="20" y="78" width="30" height="3.5" rx="1.75" fill="currentColor" opacity="0.4" />
      <rect x="20" y="88" width="34" height="3.5" rx="1.75" fill="currentColor" opacity="0.3" />
      <rect x="20" y="98" width="24" height="3.5" rx="1.75" fill="currentColor" opacity="0.22" />
      <rect x="78" y="34" width="66" height="42" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="78" y="34" width="66" height="42" rx="2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <polyline points="84,70 97,55 106,63 118,49 138,70" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="132" cy="44" r="3.5" fill="currentColor" opacity="0.6" />
      <rect x="152" y="34" width="66" height="28" rx="2" fill="currentColor" opacity="0.08" />
      <rect x="158" y="41" width="40" height="3" rx="1.5" fill="currentColor" opacity="0.5" />
      <rect x="158" y="49" width="52" height="3" rx="1.5" fill="currentColor" opacity="0.35" />
      <rect x="226" y="34" width="74" height="42" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="226" y="34" width="74" height="42" rx="2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <polyline points="232,70 245,56 254,64 266,50 294,70" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="288" cy="44" r="3" fill="currentColor" opacity="0.55" />
      <rect x="78" y="84" width="66" height="28" rx="2" fill="currentColor" opacity="0.08" />
      <rect x="84" y="91" width="44" height="3" rx="1.5" fill="currentColor" opacity="0.4" />
      <rect x="84" y="99" width="28" height="3" rx="1.5" fill="currentColor" opacity="0.28" />
      <rect x="152" y="70" width="66" height="42" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="152" y="70" width="66" height="42" rx="2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <polyline points="158,106 170,92 179,100 191,86 212,106" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <rect x="226" y="84" width="74" height="28" rx="2" fill="currentColor" opacity="0.08" />
      <rect x="232" y="91" width="50" height="3" rx="1.5" fill="currentColor" opacity="0.45" />
      <rect x="232" y="99" width="36" height="3" rx="1.5" fill="currentColor" opacity="0.3" />
    </g>
  )
}

function ExtractStack() {
  return (
    <g>
      <rect x="14" y="34" width="56" height="60" rx="3" fill="currentColor" opacity="0.12" />
      <rect x="14" y="34" width="56" height="60" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <line x1="42" y1="34" x2="42" y2="94" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      {[44, 56, 68, 80].map((y, i) => (
        <rect key={`l${y}`} x="20" y={y} width="16" height="4" rx="2" fill="currentColor" opacity={0.55 - i * 0.1} />
      ))}
      {[44, 56, 68, 80].map((y, i) => (
        <rect key={`r${y}`} x="48" y={y} width="16" height="4" rx="2" fill="currentColor" opacity={0.4 - i * 0.08} />
      ))}
      <line x1="76" y1="64" x2="100" y2="64" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <polygon points="100,59 110,64 100,69" fill="currentColor" opacity="0.7" />
      <rect x="116" y="24" width="106" height="80" rx="3" fill="currentColor" opacity="0.06" />
      <rect x="116" y="24" width="106" height="80" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <rect x="126" y="34" width="24" height="4" rx="2" fill="currentColor" opacity="0.7" />
      <rect x="156" y="34" width="46" height="4" rx="2" fill="currentColor" opacity="0.4" />
      <rect x="126" y="46" width="18" height="4" rx="2" fill="currentColor" opacity="0.6" />
      <rect x="150" y="46" width="56" height="4" rx="2" fill="currentColor" opacity="0.35" />
      <rect x="126" y="58" width="28" height="4" rx="2" fill="currentColor" opacity="0.55" />
      <rect x="160" y="58" width="40" height="4" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="126" y="70" width="20" height="4" rx="2" fill="currentColor" opacity="0.5" />
      <rect x="152" y="70" width="52" height="4" rx="2" fill="currentColor" opacity="0.28" />
      <rect x="126" y="82" width="30" height="4" rx="2" fill="currentColor" opacity="0.4" />
      <rect x="162" y="82" width="36" height="4" rx="2" fill="currentColor" opacity="0.25" />
      <line x1="226" y1="64" x2="238" y2="64" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      <rect x="242" y="34" width="52" height="60" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="242" y="34" width="52" height="60" rx="2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <polygon points="280,34 294,48 280,48" fill="currentColor" opacity="0.35" />
      <rect x="250" y="58" width="30" height="3" rx="1.5" fill="currentColor" opacity="0.5" />
      <rect x="250" y="66" width="36" height="3" rx="1.5" fill="currentColor" opacity="0.4" />
      <rect x="250" y="74" width="24" height="3" rx="1.5" fill="currentColor" opacity="0.3" />
      <rect x="250" y="82" width="32" height="3" rx="1.5" fill="currentColor" opacity="0.22" />
    </g>
  )
}

const VISUALS = {
  deepfake: Spectrogram,
  fairness: Federated,
  iot: Anomaly,
  hrms: Dashboard,
  nspay: ApprovalFlow,
  piratedrop: P2PMesh,
  rubiks: CubeScan,
  'portfolio-store': GalleryGrid,
  tachiyomi: ExtractStack,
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