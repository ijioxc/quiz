import { analyze, critical, format, type Model } from './control.ts'
import { circuit, errorChart, poleChart, poleText } from './charts.ts'
import { courses, indexes, questions, type CourseId, type Question } from './questions.ts'
import { getProgress, storageAvailable, type Progress } from './progress.ts'

export const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)

const paths = {
  book: '<path d="M3 5.5c3-.8 6-.3 9 1.5 3-1.8 6-2.3 9-1.5v13c-3-.8-6-.3-9 1.5-3-1.8-6-2.3-9-1.5zM12 7v13"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  ext: '<path d="M7 17 17 7M8 7h9v9"/>',
  voice: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H6a2 2 0 0 1-2-2zm16 0h-3v6h1a2 2 0 0 0 2-2z"/>',
  lock: '<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
}
export function icon(name: keyof typeof paths) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
}

const courseIllustrations = {
  control: '<path d="M8 32h84M60 5v54M22 18l8 8m0-8-8 8m12 16 8 8m0-8-8 8m32-25 8 8m0-8-8 8"/><path class="fine" d="M20 9v48m20-48v48m40-48v48M8 15h84M8 49h84"/>',
  electronics: '<path d="M52 5v7l-5 3 10 5-10 5 10 5-5 3v4l-15 8m-4-8v17m-20-9h20m4 5 15 9v5m-9 0h18m-15 4h12m-10-15 4 4-6-1"/><circle class="fine" cx="43" cy="46" r="16"/>',
  math: '<path d="M8 34h84M28 7v52M8 38c8 17 15 14 23-3s14-22 22-5 15 22 23 5 12-20 16-11"/><path class="fine" d="M8 52h84M8 16h84M47 8v51m19-51v51m19-51v51"/>',
}
function courseArt(id: CourseId, cls: string) {
  return `<svg class="${cls}" viewBox="0 0 100 72" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${courseIllustrations[id]}</svg>`
}

function header(active?: CourseId) {
  const quizHome = document.body.dataset.quizHome
  return `<header class="top"><div class="shell top-inner">
    <a class="brand" href="#home"><span class="brand-mark">${icon('book')}</span><span>期末習題室</span></a>
    <nav aria-label="主要導覽">
      ${quizHome ? `<a href="${escape(quizHome)}">‹ 刷題本</a>` : ''}
      <a href="#home" ${active ? '' : 'aria-current="page"'}>${quizHome ? '期末考' : '首頁'}</a>
      ${(Object.keys(courses) as CourseId[]).map(id => `<a href="#${courses[id].start}" ${id === active ? 'aria-current="page"' : ''}>${courses[id].name}</a>`).join('')}
    </nav>
    <span class="term">高科大 <span></span> 115-1</span>
  </div></header>`
}

function footer() {
  return `<footer class="shell footer"><span>期末習題室</span><span>${icon('lock')} 作答儲存在此瀏覽器</span></footer>`
}

export function home(recent?: Question) {
  const start = recent ?? questions[0]
  const progress = getProgress(start)
  return `${header()}<main id="main" class="shell home" tabindex="-1">
    <section class="hero">
      <div class="hero-copy"><span class="eyebrow">高科大 · 115-1</span><h1>期末習題室</h1>
      <p class="hero-context">${courses[start.course].name} <span>／</span> ${start.title}</p>
      <a class="button primary" href="#${start.id}">${recent ? '繼續上次的題目' : '開始自控第一題'} ${icon('arrow')}</a>
      <p class="hero-note">${recent ? `已開啟 ${progress.hint} / ${start.hints.length} 層提示` : '調整增益 K，觀察閉迴路極點。'}</p></div>
      <div class="hero-art" aria-hidden="true"><svg viewBox="0 0 520 300" fill="none">
        <defs><pattern id="hero-grid" width="27" height="27" patternUnits="userSpaceOnUse"><path d="M27 0H0v27" stroke="#cfdad2" stroke-width="1"/></pattern></defs>
        <rect x="35" y="19" width="459" height="240" fill="url(#hero-grid)"/>
        <path d="M35 151h459M333 19v240" stroke="#647e78" stroke-width="1.4"/>
        <path d="M76 211c110 0 128-78 196-108s112-15 164-42M76 91c110 0 128 78 196 108s112 15 164 42" stroke="#5a8278" stroke-width="1.6" stroke-dasharray="5 6"/>
        <path d="m180 145 12 12m0-12-12 12m82-47 12 12m0-12-12 12m0 57 12 12m0-12-12 12m133-113 12 12m0-12-12 12" stroke="#a3533b" stroke-width="2.8"/>
        <circle cx="333" cy="151" r="3" fill="#233e48"/><text x="346" y="39">Im(s)</text><text x="448" y="175">Re(s)</text>
        <text x="42" y="286">G(s) = K / [s(s+2)(s+4)]</text>
      </svg></div>
    </section>
    <section class="course-section"><div class="section-heading"><h2>選擇課程</h2><span>期末考範圍待確認</span></div>
    <div class="course-grid">${(Object.keys(courses) as CourseId[]).map(id => {
      const course = courses[id]
      return `<a class="course-card ${id}" href="#${course.start}">
        <div class="course-card-top"><span class="eyebrow">${course.en}</span>${courseArt(id, 'course-art')}</div>
        <h3>${course.name}</h3><p>${course.topic}</p><div class="course-bottom"><span>${course.available}</span>${icon('arrow')}</div></a>`
    }).join('')}</div></section>
  </main>${footer()}`
}

const external = (url: string, title: string) => `<a class="external" href="${url}" target="_blank" rel="noreferrer">${title} ${icon('ext')}</a>`

function studyIndex(course: 'electronics' | 'math') {
  return `<section class="card content-card"><div class="section-heading"><h2>老師例題索引</h2>${external(courses[course].url, '原課程')}</div>
    <ul class="index-list">${indexes[course].map(([page, title, detail]) => `<li><span class="page-number">${page}</span><div><strong>${title}</strong><p>${detail}</p></div></li>`).join('')}</ul>
    ${course === 'electronics' ? '<p class="muted small">頁碼依課程預覽器。從原課程開啟 CH6。</p>' : '<p class="muted small">張數依本機教師版 PPTX 的投影片順序。</p>'}
  </section>`
}

function resources(question: Question) {
  return `<section class="card content-card resources"><h2>觀念與影片</h2>
    ${courses[question.course].resources.map(resource => `<a class="resource" href="${resource.url}" target="_blank" rel="noreferrer">
      <div><strong>${resource.label}</strong><p>${resource.detail}</p><span>${resource.provider}</span></div>${icon('ext')}</a>`).join('')}
  </section>`
}

function controlPanel(model: Model, p: Progress) {
  const quick = [0, model.reference, critical(model), model.reference === 8 ? 60 : model.max]
  return `<section class="card simulation">
    <div class="section-heading"><div><h2>閉迴路極點</h2><p class="muted small">改變 K，觀察極點在哪個半平面。</p></div><span class="mode-tag"><span></span> 即時模擬</span></div>
    <div class="gain"><label for="gain-range">增益 K</label><input id="gain-range" type="range" min="${model.min}" max="${model.max}" step="0.1" value="${p.k}">
      <input id="gain-number" type="number" aria-label="增益 K 數值" min="${model.min}" max="${model.max}" step="0.1" value="${p.k}"></div>
    <div class="preset-row"><span>快捷值</span>${quick.map(value => `<button type="button" class="preset" data-k="${value}" aria-pressed="${value === p.k}">${value}</button>`).join('')}</div>
    <div id="pole-output">${polesView(model, p)}</div>
    <div class="response">
      <div class="section-heading"><h3>追蹤誤差 e(t)</h3><div class="segmented" role="group" aria-label="參考輸入">
        <button type="button" data-kind="step" aria-pressed="${p.kind === 'step'}">單位階躍</button>
        <button type="button" data-kind="ramp" aria-pressed="${p.kind === 'ramp'}">單位斜坡</button></div></div>
      <div id="response-output">${responseView(model, p)}</div>
    </div>
  </section>`
}

export function polesView(model: Model, p: Progress) {
  const result = analyze(model, p.k)
  return `<figure class="pole-figure">${poleChart(result.poles)}
    <figcaption>${result.poles.map((pole, index) => `<span><b>s<sub>${index + 1}</sub></b> ${poleText(pole)}</span>`).join('')}</figcaption></figure>
    <div class="stability ${result.state}" role="status"><span class="status-glyph">${result.state === 'stable' ? '✓' : result.state === 'boundary' ? '◇' : '!'}</span><div><strong>${result.label}</strong><p>${result.reason}</p></div></div>`
}

export function responseView(model: Model, p: Progress) {
  const result = analyze(model, p.k)
  if (!result.stable) return `<p class="response-off"><strong>本題停用終值公式。</strong> ${result.state === 'boundary' ? '虛軸（含原點）上有極點。' : '右半平面有極點。'}閉迴路尚未達漸近穩定。</p>`
  return `<p class="muted small">e(t) = r(t) − y(t)，時間窗為 0–18 秒。穩態終值可在解題區核對。</p>${errorChart(model, p.k, p.kind)}`
}

function options(question: Question, p: Progress) {
  if (!question.choices) return ''
  const label = question.model ? '預測穩定區間的端點' : '預測兩種電流下的工作區'
  return `<fieldset class="predictions"><legend>${label}</legend>
    ${question.choices.map(choice => `<label class="radio-row"><input type="radio" name="prediction" value="${choice}" ${p.prediction === choice ? 'checked' : ''}><span>${choice}</span></label>`).join('')}
  </fieldset>`
}

export function hintsView(question: Question, p: Progress) {
  return `${p.hint ? `<ol class="reveals">${question.hints.slice(0, p.hint).map(hint => `<li>${hint}</li>`).join('')}</ol>` : ''}
    <button class="button secondary reveal-button" id="next-hint" type="button" aria-expanded="${p.hint > 0}" ${p.hint >= question.hints.length ? 'hidden' : ''}>顯示提示 ${p.hint + 1} ${icon('chevron')}</button>`
}

export function calculationView(question: Question, p: Progress) {
  const { model } = question
  const steps = model ? controlSteps(model, p) : question.explanation ?? []
  const all = p.calculation >= steps.length
  return `${p.calculation ? `<ol class="reveals calculations">${steps.slice(0, p.calculation).map(step => `<li>${step}</li>`).join('')}</ol>` : ''}
    <button class="button secondary reveal-button" type="button" id="next-calculation" aria-expanded="${p.calculation > 0}" ${all ? 'hidden' : ''}>逐步展開計算（${p.calculation + 1}/${steps.length}） ${icon('chevron')}</button>`
}

function controlSteps(model: Model, p: Progress) {
  const { a, b, reference } = model
  const limit = critical(model)
  const result = analyze(model, p.k)
  const refError = analyze(model, reference).error!
  const step = p.kind === 'step'
  return [
    `<strong>特徵多項式</strong><p>1 + G(s) = 0，乘以開迴路分母。</p><div class="mathline">P(s) = s³ + ${a}s² + ${b}s + K</div><p>當前 K = ${format(p.k)}，常數項為 ${format(p.k)}。</p>`,
    `<strong>Routh 表第一欄</strong><table class="routh"><thead><tr><th scope="col">列</th><th scope="col">一般式</th><th scope="col">目前值</th></tr></thead><tbody>
    ${['s³', 's²', 's¹', 's⁰'].map((row, index) => `<tr><th scope="row">${row}</th><td>${[1, a, `(${limit} − K)/${a}`, 'K'][index]}</td><td>${format(result.firstColumn[index])}</td></tr>`).join('')}</tbody></table>
    <p>一般第一欄要求全部嚴格正，故 0 &lt; K &lt; ${limit}。等號時另查虛軸極點。</p><p>${result.reason}</p>`,
    `<strong>穩態誤差｜${step ? '單位階躍' : '單位斜坡'}</strong>
    <p>負單位回授下 E(s) = R(s)/(1 + G(s))。此處 R(s) = ${step ? '1/s' : '1/s²'}。</p>
    ${result.error ? `<p>當前 K = ${format(p.k)} 且閉迴路漸近穩定，令 s → 0。</p>
      <div class="mathline">${step ? `sE(s) = s(s² + ${a}s + ${b}) / P(s) → 0` : `sE(s) = (s² + ${a}s + ${b}) / P(s) → ${b}/${format(p.k)} ≈ ${format(result.error.ramp)}`}</div>`
      : '<p>目前閉迴路未達漸近穩定，這個 K 停用終值公式。</p>'}
    <p>題目指定的 K = ${reference} 位於穩定區間。階躍為 ${refError.step}，斜坡為 ${b}/${reference} = ${format(refError.ramp)}。</p>`,
  ]
}

export function checkView(question: Question, progress: Progress) {
  const { result } = progress
  if (!result) return ''
  const values = [...progress.answers]
  if (question.model) values[question.fields.length] = progress.structure
  if (question.optionAnswer !== undefined) values[question.fields.length] = progress.prediction
  const changed = result.snapshot.some((value, i) => value !== (values[i] ?? ''))
  if (changed) return '<p class="feedback">答案已修改，再核對一次。</p>'
  const count = result.correct.filter(Boolean).length
  const labels = [...question.fields.map(field => field.label), question.model ? '端點判斷' : '工作區']
  return `<div class="feedback ${count === result.correct.length ? 'all-correct' : ''}"><strong>${count === result.correct.length ? '全部正確' : `答對 ${count} / ${result.correct.length} 項`}</strong>
    <ul>${result.correct.map((correct, index) => `<li>${labels[index]} · ${correct ? '正確' : '再檢查'} </li>`).join('')}</ul></div>`
}

function sidebar(question: Question, p: Progress) {
  return `<aside class="solve" aria-label="解題區">
    <section class="card solve-card">
      <h2>我做到哪</h2>
      ${options(question, p)}
      <label class="field-label" for="work">我的第一步／目前算式</label>
      <textarea id="work" rows="3" placeholder="先寫下你的方法或算式。">${escape(p.work)}</textarea>
      <label class="field-label" for="stuck">我卡住的地方 <span>選填</span></label>
      <textarea id="stuck" rows="2" placeholder="哪一行不知道怎麼接？">${escape(p.stuck)}</textarea>
      <p id="store-status" class="small muted">${storageAvailable ? '輸入會自動保存在此瀏覽器。' : '無法使用瀏覽器儲存，本次只保留在這個頁籤。'}</p>
    </section>
    <section class="card solve-card">
      <div class="section-heading"><h2>逐步提示</h2><span class="indicator" id="hint-count">${p.hint} / ${question.hints.length}</span></div>
      <p class="inline-note" id="guidance" aria-live="polite"></p>
      <div id="hints">${hintsView(question, p)}</div>
    </section>
    <section class="card solve-card">
      <h2>答案核對</h2>
      <form id="answers" novalidate>
        <p class="small muted">以小數作答，可填到小數第 3 位。</p>
        <div class="answer-grid">${question.fields.map((field, index) => `<label>${field.label}${field.unit ? ` <span>(${field.unit})</span>` : ''}
          <input type="text" inputmode="decimal" data-answer="${index}" value="${escape(p.answers[index] ?? '')}" autocomplete="off"></label>`).join('')}</div>
        ${question.model ? `<label class="field-label" for="structure">穩定區間端點</label><select id="structure">
          ${['', '兩端皆排除', '兩端皆包含', '只含下界', '只含上界'].map(option => `<option value="${option}" ${option === p.structure ? 'selected' : ''}>${option || '選擇端點是否納入'}</option>`).join('')}</select>` : ''}
        <button class="button primary check-button" type="submit">核對答案 ${icon('arrow')}</button>
      </form>
      <div id="check-result" aria-live="polite">${checkView(question, p)}</div>
    </section>
    <section class="card solve-card"><h2>解題與計算</h2><div id="calculation">${calculationView(question, p)}</div></section>
  </aside>`
}

export function exportText(p: Progress) {
  if (!p.exported) return '尚未匯出交接資料。'
  const action = p.exported === 'copied' ? 'Markdown 已複製' : '已送出「目前學習.md」下載'
  return p.exportRevision === p.revision ? `${action}，內容與目前進度相同。` : `${action}，此後的變更尚未匯出。`
}

export function workspace(question: Question, p: Progress) {
  const course = courses[question.course]
  const list = questions.filter(candidate => candidate.course === question.course)
  const index = list.indexOf(question)
  return `${header(question.course)}<main id="main" class="shell workspace" tabindex="-1">
    <div class="breadcrumbs"><a href="#home">首頁</a><span aria-hidden="true">/</span><span>${course.name}</span></div>
    <div class="workspace-heading"><div><span class="eyebrow">${course.en}</span><h1>${course.name}</h1></div><span class="course-code">課號 ${course.code}</span></div>
    ${list.length > 1 ? `<nav class="lesson-nav" aria-label="練習題">${list.map((item, i) => `<a href="#${item.id}" ${item.id === question.id ? 'aria-current="page"' : ''}>${String(i + 1).padStart(2, '0')} <span>${item.model && i === 0 ? 'Routh 穩定判據' : item.title}</span></a>`).join('')}</nav>` : ''}
    <div class="work-grid"><div class="main-column">
      <article class="card prompt">
        <div class="question-top"><span class="eyebrow">${question.topic} <span class="dot-separator">·</span> 自編${index === 1 && question.model ? '變化' : ''}題</span>
          <button class="button secondary tutor-button" id="open-handoff" type="button" aria-controls="handoff" aria-expanded="false">${icon('voice')} 請家教接手</button></div>
        <h2>${question.title}</h2><p>${question.prompt}</p>
        ${question.formula ? `<div class="formula">${question.formula}</div>` : ''}
        <p class="source">${question.location} ${external(course.url, '課程頁')}</p>
        <div class="handoff" id="handoff" hidden>
          <h3>語音家教交接</h3><p>將 Markdown 貼到 ChatGPT，或在 Work／Codex 開啟語音後，請它讀取你下載的「目前學習.md」。</p>
          <label class="field-label" for="handoff-preview">Markdown 預覽</label>
          <textarea id="handoff-preview" readonly rows="9" spellcheck="false"></textarea>
          <div class="handoff-actions"><button type="button" class="button primary" id="copy-handoff">複製 Markdown</button>
            <button type="button" class="button secondary" id="download-handoff">下載目前學習.md</button></div>
          <p class="small muted" id="export-status" role="status">${exportText(p)}</p>
        </div>
      </article>
      ${question.model ? controlPanel(question.model, p) : ''}
      ${question.course === 'electronics' ? `<section class="card content-card"><h2>NPN 偏壓電路</h2>${circuit}</section>` : ''}
    </div>
    ${sidebar(question, p)}
    <div class="support-column">
      ${question.course === 'control' ? '' : studyIndex(question.course)}
      ${resources(question)}
    </div></div>
  </main>${footer()}`
}
