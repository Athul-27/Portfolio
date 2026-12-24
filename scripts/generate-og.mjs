import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const WIDTH = 1200;
const HEIGHT = 630;
const OUTPUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og.png');

const VOID = '#06120D';
const PANEL = '#0A1A13';
const BORDER = '#20372A';
const ACCENT = '#34D399';
const BRIGHT = '#6EE7A0';
const TEXT = '#E8F0EA';
const MUTED = '#91A397';

const SANS = "'Segoe UI', Arial, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";

function waveform() {
  const points = [];
  for (let i = 0; i <= 320; i += 4) {
    const x = 770 + i;
    const y =
      372 -
      Math.sin(i / 26) * 34 * Math.exp(-Math.pow((i - 160) / 190, 2)) -
      Math.sin(i / 9) * 7;
    points.push(`${x},${y.toFixed(1)}`);
  }
  return points.join(' ');
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="${BORDER}" stroke-width="1" opacity="0.45"/>
    </pattern>
    <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="2" fill="#000000" opacity="0.16"/>
    </pattern>
    <radialGradient id="glow" cx="0.82" cy="0.18" r="0.75">
      <stop offset="0" stop-color="${ACCENT}" stop-opacity="0.20"/>
      <stop offset="1" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="panelTint" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PANEL}" stop-opacity="0.94"/>
      <stop offset="1" stop-color="${PANEL}" stop-opacity="0.80"/>
    </linearGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="${VOID}"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>

  <rect x="70" y="86" width="1060" height="458" rx="10" fill="url(#panelTint)" stroke="${BORDER}" stroke-width="2"/>
  <rect x="70" y="86" width="6" height="458" rx="3" fill="${ACCENT}"/>

  <path d="M76 142H1124" stroke="${BORDER}" stroke-width="2"/>
  <circle cx="112" cy="114" r="7" fill="${ACCENT}" opacity="0.9"/>
  <circle cx="140" cy="114" r="7" fill="${BRIGHT}" opacity="0.45"/>
  <circle cx="168" cy="114" r="7" fill="${MUTED}" opacity="0.35"/>
  <text x="204" y="122" font-family="${MONO}" font-size="21" fill="${MUTED}">athul@portfolio:~$</text>
  <text x="1088" y="122" font-family="${MONO}" font-size="21" fill="${ACCENT}" text-anchor="end">1200x630</text>

  <text x="128" y="216" font-family="${MONO}" font-size="26" letter-spacing="2" fill="${ACCENT}">// portfolio</text>
  <text x="126" y="344" font-family="${SANS}" font-size="116" font-weight="700" letter-spacing="8" fill="${TEXT}">ATHUL S</text>
  <text x="130" y="404" font-family="${SANS}" font-size="34" letter-spacing="3" fill="${MUTED}">Associate Software Engineer</text>

  <polyline points="${waveform()}" fill="none" stroke="${BRIGHT}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
  <circle cx="1090" cy="372" r="6" fill="${BRIGHT}"/>
  <text x="1090" y="428" font-family="${MONO}" font-size="20" fill="${MUTED}" text-anchor="end">signal: stable</text>

  <path d="M76 458H1124" stroke="${BORDER}" stroke-width="2"/>
  <text x="128" y="512" font-family="${MONO}" font-size="22" fill="${MUTED}">// 07.contact — athul-27.github.io</text>
  <rect x="1044" y="492" width="80" height="26" rx="4" fill="${ACCENT}" opacity="0.16"/>
  <text x="1084" y="512" font-family="${MONO}" font-size="20" fill="${ACCENT}" text-anchor="middle">ready</text>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scan)"/>
</svg>`;

const resvg = new Resvg(svg, {
  fitTo: { mode: 'width', value: WIDTH },
  font: {
    loadSystemFonts: true,
    defaultFontFamily: 'Segoe UI',
  },
});

const png = resvg.render().asPng();
await writeFile(OUTPUT, png);
console.log(`wrote public/og.png (${png.length} bytes)`);
