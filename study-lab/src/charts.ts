import { analyze, errorSamples, format, type InputKind, type Model, type Point } from './control.ts'

export function poleText({ re, im }: Point) {
  return im === 0 ? format(re) : `${format(re)} ${im > 0 ? '+' : '−'} j${format(Math.abs(im))}`
}

export function poleChart(poles: Point[]) {
  const x = (value: number) => 50 + (value + 11) * 34
  const y = (value: number) => 126 - value * 22
  const horizontal = Array.from({ length: 8 }, (_, index) => 4 - index)
  const vertical = Array.from({ length: 8 }, (_, index) => -10 + index * 2)
  return `<svg class="plot pole-plot" viewBox="0 0 580 250" role="img" aria-label="閉迴路極點圖，極點為 ${poles.map(poleText).join('、')}">
    <rect x="50" y="27" width="${x(0) - 50}" height="198" fill="#eaf2ee"/>
    <rect x="${x(0)}" y="27" width="136" height="198" fill="#faf0e8"/>
    ${horizontal.concat(-4).map(tick => `<line class="gridline" x1="50" y1="${y(tick)}" x2="560" y2="${y(tick)}"/><text x="40" y="${y(tick) + 4}" text-anchor="end">${format(tick)}</text>`).join('')}
    ${vertical.map(tick => `<line class="gridline" x1="${x(tick)}" y1="27" x2="${x(tick)}" y2="225"/><text x="${x(tick)}" y="243" text-anchor="middle">${format(tick)}</text>`).join('')}
    <path class="axis" d="M50 ${y(0)}H560 M${x(0)} 27V225"/>
    <text class="axis-label" x="50" y="18">虛軸 Im(s)</text>
    <text class="axis-label" x="560" y="18" text-anchor="end">實軸 Re(s)</text>
    <text class="region-left" x="68" y="52">左半平面</text>
    <text class="region-right" x="546" y="52" text-anchor="end">右半平面</text>
    ${poles.map(p => `<g class="pole ${p.re < 0 ? 'stable' : p.re > 0 ? 'unstable' : 'boundary'}" transform="translate(${x(p.re)} ${y(p.im)})">
      <title>${poleText(p)}</title><circle r="9"/><path d="m-4 -4 8 8 m0 -8 -8 8"/></g>`).join('')}
  </svg>`
}

export function errorChart(model: Model, k: number, kind: InputKind) {
  const data = errorSamples(model, k, kind)
  const error = analyze(model, k).error![kind]
  const top = Math.max(0.1, ...data.map(point => point.e)) * 1.09
  const bottom = Math.min(0, ...data.map(point => point.e)) * 1.1
  const x = (t: number) => 48 + t * 28
  const y = (e: number) => 145 - (e - bottom) / (top - bottom) * 117
  const points = data.map(({ t, e }) => `${x(t).toFixed(2)},${y(e).toFixed(2)}`).join(' ')
  const type = kind === 'step' ? '單位階躍' : '單位斜坡'
  return `<svg class="plot error-plot" viewBox="0 0 580 176" role="img" aria-label="${type}的追蹤誤差 e(t)，從 0 到 18 秒">
    <text class="axis-label" x="48" y="16">追蹤誤差 e(t)</text>
    ${[top, (top + bottom) / 2, bottom].map(tick => `<line class="gridline" x1="48" x2="552" y1="${y(tick)}" y2="${y(tick)}"/><text x="42" y="${y(tick) + 4}" text-anchor="end">${format(tick, 2)}</text>`).join('')}
    <path class="axis" d="M48 28V145H552"/>
    ${[0, 3, 6, 9, 12, 15, 18].map(t => `<text x="${x(t)}" y="166" text-anchor="middle">${t}</text>`).join('')}
    <text class="axis-label" x="575" y="166" text-anchor="end">t (s)</text>
    ${error >= bottom && error <= top ? `<path class="limit-line" d="M48 ${y(error)}H552"/>` : ''}
    <polyline class="trace" points="${points}"/>
  </svg>`
}

export const circuit = `<figure class="circuit"><svg class="plot" viewBox="0 0 510 232" role="img" aria-label="NPN 射極接地；基極由 I B 驅動，集極經 2 千歐姆接 10 伏特">
  <g class="circuit-path"><path d="M302 32V53l-10 6 20 9-20 9 20 9-10 6v36l-37 20m-10-14v51m-73-25h73m10 7 37 22v18m-15 0h30m-24 6h18m-13 6h8"/>
  <path d="M302 31h25m-136 129 9-5m-9 5 9 5m79 13 13 5-7-11"/><circle cx="275" cy="160" r="42"/></g>
  <text x="333" y="37">V꜀꜀ = 10 V</text><text x="322" y="81">R꜀ = 2 kΩ</text><text x="65" y="165">Iᵦ = 20 / 60 μA</text>
  <text x="216" y="147">B</text><text x="314" y="126">C</text><text x="319" y="194">E</text><text x="345" y="160">NPN · β = 100</text>
  </svg><figcaption>射極接地，設集極迴路電流為 I꜀。</figcaption></figure>`
