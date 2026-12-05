import { analyze, critical, type Field, type Model } from './control.ts'

export type CourseId = 'control' | 'electronics' | 'math'
export type Question = {
  id: string; course: CourseId; title: string; topic: string; location: string
  prompt: string; formula?: string; hints: string[]; explanation?: string[]
  fields: Field[]; model?: Model; choices?: string[]; optionAnswer?: number
}
export const courses = {
  control: { name: '自動控制', en: 'Control Systems', code: '0674', topic: '穩定性與穩態誤差', available: '極點模擬 · 2 道練習', start: 'routh', url: 'https://elearning.nkust.edu.tw/moocs/#/learning/10150171',
    resources: [
      { label: 'Routh 判據與極點位置', provider: 'MIT OpenCourseWare · 影片', detail: '理解增益變動時，極點何時穿過虛軸。', url: 'https://ocw.mit.edu/courses/res-6-010-electronic-feedback-systems-spring-2013/resources/lecture-4-stability/' },
      { label: '階躍與斜坡的穩態誤差', provider: 'Control Tutorials · 觀念與例題', detail: '對照輸入型態、系統型別和終值定理。', url: 'https://control.dii.unisi.it/~control/ctm/extras/ess/ess.html' },
    ] },
  electronics: { name: '應用電子學', en: 'Applied Electronics', code: '0675', topic: 'BJT 直流偏壓', available: '例題索引 · 1 道電路練習', start: 'bjt', url: 'https://elearning.nkust.edu.tw/moocs/#/learning/10150172',
    resources: [
      { label: 'BJT 主動區、截止與飽和', provider: 'All About Circuits · 圖解', detail: '比較基極電流設定值和集極負載限制。', url: 'https://www.allaboutcircuits.com/textbook/semiconductors/chpt-4/active-mode-operation-bjt/' },
      { label: 'BJT 的結構與工作區', provider: 'ALL ABOUT ELECTRONICS · 影片', detail: '從三個端點和兩個接面理解 NPN 的工作區。', url: 'https://www.youtube.com/watch?v=-VwPSDQmdjM' },
    ] },
  math: { name: '工程數學（二）', en: 'Engineering Mathematics', code: '0730', topic: '向量微分學', available: 'CH6–CH8 例題索引 · 3 道練習', start: 'gradient', url: 'https://elearning.nkust.edu.tw/moocs/#/learning/10150227',
    resources: [
      { label: '格林定理與含孔區域', provider: 'Paul’s Online Math Notes · 例題', detail: '碰到奇點時，先檢查區域內是否有孔。', url: 'https://tutorial.math.lamar.edu/classes/calciii/greenstheorem.aspx' },
      { label: '用奇偶性簡化傅立葉級數', provider: 'MIT OpenCourseWare · 影片', detail: '從奇方波看為什麼只剩正弦項。', url: 'https://www.ocw.mit.edu/courses/res-18-009-learn-differential-equations-up-close-with-gilbert-strang-and-cleve-moler-fall-2015/resources/examples-of-fourier-series/' },
    ] },
}

function controlQuestion(id: string, title: string, factors: [number, number], reference: number): Question {
  const [p, q] = factors
  const model = { a: p + q, b: p * q, min: -12, max: p === 2 ? 96 : 144, reference }
  const limit = critical(model)
  const errors = analyze(model, reference).error!
  return {
    id, course: 'control', title, topic: 'CH5 §5-1、§5-2',
    location: id === 'routh' ? '自編題 · 期末題型與變化練習 §1 第 2 題。對照 CH5 預覽第 2、30–31 頁。' : '自編變化題 · 以 §1 第 2 題改係數。對照 CH5 預覽第 2、30–31 頁。',
    prompt: `在負單位回授下，哪個 K 範圍會穩定？再取 K = ${reference}，分別求單位階躍與單位斜坡的穩態誤差。`,
    formula: `G(s) = K / [s(s+${p})(s+${q})]`,
    model,
    hints: ['從負單位回授的 1 + G(s) = 0 下手。先把分母乘過去，寫成閉迴路特徵多項式。',
      `把 s³、s² 兩列的係數排好。s¹ 列第一格用 (${model.a} × ${model.b} − K) / ${model.a}，最後一列看常數項。`,
      '要求每一列的第一欄都嚴格大於零。再檢查兩個等號的極點，並對兩種參考輸入分別寫 E(s) = R(s)/(1 + G(s))。'],
    fields: [
      { label: 'K 下界', expected: 0 }, { label: 'K 上界', expected: limit },
      { label: `K = ${reference} 的階躍誤差`, expected: errors.step },
      { label: `K = ${reference} 的斜坡誤差`, expected: errors.ramp },
    ],
    choices: ['兩個端點都可取', '兩個端點都要排除', '只有其中一個端點可取', '還不確定'],
  }
}

const currentAt20 = 100 * 20 / 1000
const collectorVoltage = 10 - 2 * currentAt20
const bjt: Question = {
  id: 'bjt', course: 'electronics', title: 'NPN 的偏壓與工作區', topic: 'CH6 · BJT 特性及應用',
  location: '自編題 · 期末題型與變化練習 §2 第 1 題。對照 CH6 老師例 4–6，預覽第 50、53、58 頁。',
  prompt: 'NPN 射極接地，基極給定 Iᵦ = 20 μA。求集極電流 I꜀、V꜀ₑ 與工作區。若 Iᵦ 增為 60 μA，取 V꜀ₑ(sat) = 0.2 V，重算集極電流並判斷工作區。',
  formula: 'V꜀꜀ = 10 V　·　R꜀ = 2 kΩ　·　β = 100',
  hints: ['先假設主動區，以 I꜀ = βIᵦ 求集極電流。記得將 μA 換成 mA。','沿集極迴路列 V꜀ₑ = V꜀꜀ − I꜀R꜀。若主動區估算的 I꜀ 超過負載所能供應的電流，改用飽和模型。'],
  explanation: ['20 μA × 100 = 2 mA，V꜀ₑ = 10 − 2 × 2 = 6 V，屬主動區。','60 μA 會預測 6 mA，但負載在飽和時只供 (10 − 0.2)/2 = 4.9 mA，因此落在飽和區。'],
  fields: [{ label: '20 μA 的 I꜀', expected: currentAt20, unit: 'mA' }, { label: '20 μA 的 V꜀ₑ', expected: collectorVoltage, unit: 'V' },
    { label: '60 μA 的 I꜀', expected: (10 - 0.2) / 2, unit: 'mA' }],
  choices: ['主動區 → 主動區','主動區 → 飽和區','截止區 → 主動區','還不確定'], optionAnswer: 1,
}
const math: Question[] = [
  { id: 'gradient', course: 'math', title: '沿指定方向的變化率', topic: 'CH6 · 向量微分學',
    location: '自編題 · 期末題型與變化練習 §3 第 1 題。對照 CH6 例題版第 14 張；第 15–16 張接續練散度與旋度。',
    prompt: '求 f(x,y,z) = xyz 在 (1,2,3) 沿 (2,0,−1) 的方向導數、最大變化率，以及最快上升的單位方向。',
    formula: 'f(x,y,z) = xyz',
    hints: ['先對 x、y、z 分別求偏導，寫出 ∇f。','指定方向要先除以向量長度。方向導數取內積，最大變化率看梯度的長度。'],
    explanation: ['∇f(1,2,3) = (6,3,2)，指定方向是 (2,0,−1)/√5。內積為 10/√5。','‖∇f‖ = 7，最快上升的單位方向為 (6,3,2)/7。'],
    fields: [{ label: '指定方向的方向導數', expected: 10 / Math.sqrt(5) }, { label: '最大變化率', expected: 7 },
      { label: '最快方向 x 分量', expected: 6 / 7 }, { label: '最快方向 y 分量', expected: 3 / 7 }, { label: '最快方向 z 分量', expected: 2 / 7 }] },
  { id: 'green', course: 'math', title: '圓內有奇點時的環流', topic: 'CH7 · 向量積分學',
    location: '自編題 · 期末題型與變化練習 §3 第 2 題。對照 CH7 例題版第 7–8 張。',
    prompt: '沿原點為圓心、半徑 2 的圓逆時針一周，求 F 的環流。若把圓向右平移 3 單位且方向不變，結果是多少？',
    formula: 'F(x,y) = (−y,x)/(x² + y²)',
    hints: ['先標出 F 沒有定義的位置，想想格林定理能不能直接用在整個圓盤。','原圓取 r(t) = (2cos t, 2sin t)，計算 F(r(t)) · r′(t)。平移後檢查圓盤內的旋度。'],
    explanation: ['原圓有 F(r(t)) · r′(t) = 1，從 0 積到 2π 得 2π。','平移後原點在圓外，整個圓盤上的旋度為零，格林定理得 0。'],
    fields: [{ label: '原圓的環流', expected: 2 * Math.PI }, { label: '平移後的環流', expected: 0 }] },
  { id: 'fourier', course: 'math', title: '奇方波的傅立葉級數', topic: 'CH8 · 傅立葉分析',
    location: '自編題 · 期末題型與變化練習 §3 第 3 題。對照 CH8 例題版第 1、3、5 張。',
    prompt: '令 f(x) = −2（−2 < x < 0），f(x) = 2（0 < x < 2），以 4 為週期延拓。求前兩個非零正弦係數，並求級數在 x = 0 的值。',
    formula: 'L = 2，基頻 ω₀ = π/2',
    hints: ['先檢查 f(−x) 與 f(x) 的關係。對奇函數，哪一種項一定消失？','只在 (0,2) 算 bₙ = ∫₀² 2 sin(nπx/2) dx。跳躍點看左右極限的平均。'],
    explanation: ['奇函數使常數與餘弦係數為零。bₙ = 4[1 − (−1)ⁿ]/(nπ)，因此 b₁ = 8/π，b₃ = 8/(3π)。','在 x = 0，級數收斂到 (−2 + 2)/2 = 0。'],
    fields: [{ label: '第一個係數 b₁', expected: 8 / Math.PI }, { label: '第二個係數 b₃', expected: 8 / (3 * Math.PI) },
      { label: 'x = 0 的級數值', expected: 0 }] },
]
export const questions = [
  controlQuestion('routh', '哪個 K 範圍會穩定？', [2, 4], 8),
  controlQuestion('routh-variation', '改變開迴路極點', [3, 5], 15),
  bjt, ...math,
]

export const indexes = {
  electronics: [
    ['第 50 頁', 'CH6 例 4', '從原圖標 B、C、E 與電流方向，再列直流迴路。'],
    ['第 53 頁', 'CH6 例 5', '先做第 53 頁，再翻後續頁對照假設與代值。'],
    ['第 58 頁', 'CH6 例 6', '先寫忽略基極電流造成的壓降，再思考節點電流方程。'],
  ],
  math: [
    ['第 14–16 張', 'CH6 向量微分學', '第 14 張練最大與最小變化率，第 15、16 張比較同一向量場的散度與旋度。'],
    ['第 7 張', 'CH7 向量積分學', '先找原點奇點，確定格林定理的適用區域。'],
    ['第 1、3、5 張', 'CH8 傅立葉分析', '由奇偶性判斷級數項，再用特殊點求和。'],
  ],
}
