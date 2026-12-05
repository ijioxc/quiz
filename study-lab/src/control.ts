export type InputKind = 'step' | 'ramp'
export type Model = { a: number; b: number; reference: number; min: number; max: number }
export type Point = { re: number; im: number }

export const format = (value: number, digits = 4) => Number(value.toFixed(digits)).toString().replace('-', '−')
export const critical = ({ a, b }: Model) => a * b

function realRoot(a: number, b: number, k: number) {
  const bound = 1 + Math.max(a, b, Math.abs(k))
  const polynomial = (x: number) => ((x + a) * x + b) * x + k
  let low = -bound
  let high = bound
  const turning = a * a - 3 * b
  if (turning >= 0) {
    const left = (-a - Math.sqrt(turning)) / 3
    const right = (-a + Math.sqrt(turning)) / 3
    if (polynomial(left) >= 0) high = left
    else low = right
  }
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2
    const value = polynomial(mid)
    if (value === 0 || mid === low || mid === high) return mid
    if (value < 0) low = mid
    else high = mid
  }
  return (low + high) / 2
}

function quadratic(a: number, b: number): Point[] {
  const discriminant = a * a - 4 * b
  if (discriminant < 0) {
    const im = Math.sqrt(-discriminant) / 2
    return [{ re: -a / 2, im }, { re: -a / 2, im: -im }]
  }
  const root = -(a + (a >= 0 ? 1 : -1) * Math.sqrt(discriminant)) / 2
  return [{ re: root, im: 0 }, { re: root === 0 ? 0 : b / root, im: 0 }]
}

export function analyze(model: Model, k: number) {
  const { a, b } = model
  const limit = critical(model)
  const stable = k > 0 && k < limit
  let poles: Point[]
  if (k === 0) poles = [{ re: 0, im: 0 }, ...quadratic(a, b)]
  else if (k === limit) poles = [{ re: -a, im: 0 }, { re: 0, im: Math.sqrt(b) }, { re: 0, im: -Math.sqrt(b) }]
  else {
    const re = realRoot(a, b, k)
    poles = [{ re, im: 0 }, ...quadratic(a + re, -k / re)]
  }
  poles.sort((p, q) => p.re - q.re || q.im - p.im)
  const onAxis = k === 0 || k === limit
  const right = k < 0 ? 1 : k > limit ? 2 : 0
  const state = stable ? 'stable' : onAxis ? 'boundary' : 'unstable'
  const label = stable ? '漸近穩定' : onAxis ? '臨界・非漸近穩定' : '不穩定'
  let reason = '三個極點都在左半平面。'
  if (k === 0) reason = 'K = 0，特徵式含因子 s。極點在原點，原點模態不衰減。'
  else if (k === limit) reason = `K = ${limit}，Routh 的 s¹ 列全為零。輔助多項式 ${a}s² + ${limit} 給出 ±j√${b}，另一極點為 −${a}。`
  else if (right) reason = `第一欄有 ${right} 次符號變化，右半平面有 ${right} 個極點。`
  return { poles, stable, state, label, reason, right, axis: k === 0 ? 1 : k === limit ? 2 : 0,
    firstColumn: [1, a, (limit - k) / a, k],
    error: stable ? { step: 0, ramp: b / k } : null }
}

export function errorSamples(model: Model, k: number, kind: InputKind) {
  const { a, b } = model
  const dt = 0.02
  const move = (u: number[], v: number[], h: number) => u.map((entry, i) => entry + h * v[i])
  const forcing = kind === 'ramp' ? b : 0
  const slope = ([e, v, w]: number[]) => [v, w, forcing - k * e - b * v - a * w]
  let state = kind === 'step' ? [1, 0, 0] : [0, 1, 0]
  const points = [{ t: 0, e: state[0] }]
  for (let i = 1; i <= 900; i++) {
    const f1 = slope(state)
    const f2 = slope(move(state, f1, dt / 2))
    const f3 = slope(move(state, f2, dt / 2))
    const f4 = slope(move(state, f3, dt))
    state = state.map((entry, j) => entry + dt * (f1[j] + 2 * f2[j] + 2 * f3[j] + f4[j]) / 6)
    if (i % 3 === 0) points.push({ t: i * dt, e: state[0] })
  }
  return points
}

export type Field = { label: string; expected: number; placeholder?: string; unit?: string }
export type CheckResult = { snapshot: string[]; correct: boolean[]; time: string }

export function verify(fields: Field[], answers: string[]): CheckResult {
  const snapshot = fields.map((_, index) => answers[index] ?? '')
  const correct = fields.map(({ expected }, index) => {
    const raw = snapshot[index].trim()
    if (!/^[+−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)) return false
    const value = Number(raw.replace('−', '-'))
    return Number.isFinite(value) && Math.abs(value - expected) <= 0.00051
  })
  return { snapshot, correct, time: new Date().toISOString() }
}
