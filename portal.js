/* 首頁（時間線）和考試頁（科目、知識點連結圖）。內容來自 exams.json 和 knowledge.js，新增科目不用改這裡。
   網址：index.html 是首頁，#115-1-final 是考試頁，#115-1-final-2 直接捲到第 2 科。 */
{
const FIRST_YEAR = 113; // 大一是民國幾學年度。時間線由這裡往後排四年
const YEARS = ['大一', '大二', '大三', '大四'];
const TERMS = { 1: '上學期', 2: '下學期' };
const EXAMS = { midterm: '期中考', final: '期末考' };
const ORDER = Object.keys(EXAMS);

const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const unique = list => [...new Set(list)];
const stored = key => { try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} } };
const narrow = matchMedia('(max-width: 860px)');
let exams = [];       // 由舊到新，每項 {key, semester, exam, name, subjects}
let redraw = () => {};

/* ── 資料 ── */
function build(list) {
  const keys = unique(list.map(x => x.semester + '-' + x.exam));
  exams = keys.map(key => {
    const items = list.filter(x => x.semester + '-' + x.exam === key), { semester, exam } = items[0];
    const subjects = unique(items.map(x => x.title)).map((title, i) => {
      const [main, ...others] = items.filter(x => x.title === title); // 每科第一筆是主要入口
      return { title, main, others, href: `#${key}-${i + 1}`, know: window.quizKnowledge?.[key]?.subjects[title] };
    });
    return { key, semester, exam, name: `${semester} ${EXAMS[exam]}`, subjects };
  }).sort((a, b) => a.semester.localeCompare(b.semester, 'en', { numeric: true }) || ORDER.indexOf(a.exam) - ORDER.indexOf(b.exam));
}
const link = x => x.url || 'play.html?exam=' + encodeURIComponent(x.id);

/* 「會了」：複習階梯標記為會了，或題庫最後一次答對 */
function learned(source) {
  if (source === 'ladder') { const s = stored('ac5-v1'); return id => s[id]?.st === 'ok' }
  const rec = stored('quiz:' + source).rec || {};
  return id => rec[id]?.o === 'ok';
}
function score(subject) {
  if (subject.know) {
    const ok = learned(subject.know.progress), q = subject.know.nodes.flatMap(n => n.q);
    return { done: q.filter(ok).length, total: q.length };
  }
  const rec = subject.main.id ? stored('quiz:' + subject.main.id).rec || {} : {};
  return { done: Object.values(rec).filter(r => r.o === 'ok').length, total: subject.main.total };
}
const scoreText = s => { const { done, total } = score(s); return !total ? '' : done ? `會了 ${done} / ${total} 題` : `${total} 題` };

/* ── 線條：兩端粗、中間細，像神經纖維 ── */
function curve(a, b, bend) {
  const c = { x: (a.x + b.x) / 2 - (b.y - a.y) * bend, y: (a.y + b.y) / 2 + (b.x - a.x) * bend };
  return t => ({ x: (1 - t) ** 2 * a.x + 2 * t * (1 - t) * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * t * (1 - t) * c.y + t * t * b.y });
}
function fibre(at, startWidth, midWidth, endWidth) {
  const N = 28, left = [], right = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = at(t), q = at(Math.min(1, t + .01)), o = at(Math.max(0, t - .01));
    const dx = q.x - o.x, dy = q.y - o.y, len = Math.hypot(dx, dy) || 1;
    const w = (midWidth + (startWidth - midWidth) * (1 - t) ** 7 + (endWidth - midWidth) * t ** 7) / 2;
    left.push(`${(p.x - dy / len * w).toFixed(1)} ${(p.y + dx / len * w).toFixed(1)}`);
    right.unshift(`${(p.x + dy / len * w).toFixed(1)} ${(p.y - dx / len * w).toFixed(1)}`);
  }
  return 'M' + left.concat(right).join('L') + 'Z';
}

/* ── 首頁 ── */
function home() {
  document.title = '刷題本';
  const latest = exams.at(-1);
  let shown = latest;
  const lastYear = Math.max(FIRST_YEAR + YEARS.length - 1, +latest.semester.split('-')[0]);
  const years = Array.from({ length: lastYear - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
  const has = year => exams.some(e => e.semester.startsWith(year + '-'));
  const dot = (semester, exam) => {
    const e = exams.find(x => x.semester === semester && x.exam === exam);
    return e ? `<a class="dot${e === latest ? ' latest' : ''}" href="#${esc(e.key)}" data-key="${esc(e.key)}" aria-label="${esc(e.name)}"><span>${EXAMS[exam]}</span></a>` : '<i class="dot"></i>';
  };
  app.innerHTML = `<div class="home"><svg class="wires" aria-hidden="true"></svg>
    <h1>刷題本</h1>
    <div class="years" style="grid-template-columns:${years.map(y => has(y) ? '2.1fr' : '1fr').join(' ')}">${years.map((y, i) => `
      <section class="year${has(y) ? ' on' : ''}"><h2>${YEARS[i] || y + ' 學年'}</h2>
        <div class="terms">${[1, 2].map(t => `<div class="term"><p>${has(y) ? `${y}-${t} ` : ''}${TERMS[t]}</p><div class="dots">${ORDER.map(x => dot(`${y}-${t}`, x)).join('')}</div></div>`).join('')}</div>
      </section>`).join('')}</div>
    <nav class="branches"></nav>
    <p class="note">進度只存在這台裝置的瀏覽器。</p></div>`;

  const root = app.firstElementChild, svg = root.querySelector('.wires'), nav = root.querySelector('.branches');
  function show(e) {
    shown = e;
    nav.style.setProperty('--n', e.subjects.length);
    nav.setAttribute('aria-label', e.name + '的科目');
    nav.innerHTML = e.subjects.map(s => `<a href="${esc(s.href)}"><b>${esc(s.title)}</b><span class="num">${scoreText(s)}</span></a>`).join('');
    root.querySelectorAll('a.dot').forEach(d => d.classList.toggle('shown', d.dataset.key === e.key));
    draw();
  }
  function draw() {
    if (narrow.matches) return;
    const box = root.getBoundingClientRect();
    const mid = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top, top: r.top - box.top } };
    const dots = [...root.querySelectorAll('.dot')], at = dots.map(mid);
    const now = dots.findIndex(d => d.classList.contains('latest')), from = dots.findIndex(d => d.dataset.key === shown.key);
    const paths = at.slice(1).map((p, i) => {
      const past = i + 1 <= now, end = d => d.matches('a') ? 14 : past ? 7 : 4;
      return `<path fill="var(--${past ? 'learned' : 'fibre'})" d="${fibre(curve(at[i], p, 0), end(dots[i]), past ? 5 : 2.5, end(dots[i + 1]))}"/>`;
    });
    for (const a of nav.children) {
      const a0 = at[from], b0 = mid(a), b = { x: b0.x, y: b0.top - 2 }, h = b.y - a0.y;
      const at3 = t => ({ x: a0.x + (b.x - a0.x) * (3 * t * t - 2 * t ** 3), y: a0.y + h * t });
      paths.push(`<path fill="var(--${from === now ? 'focus' : 'learned'})" d="${fibre(at3, 26, 3.5, 9)}"/>`);
    }
    svg.innerHTML = paths.join('');
  }
  root.querySelectorAll('a.dot').forEach(d => {
    const e = exams.find(x => x.key === d.dataset.key);
    d.onpointerenter = ev => ev.pointerType === 'mouse' && shown !== e && show(e);
    d.onfocus = () => shown !== e && show(e);
  });
  redraw = draw;
  show(latest);
}

/* ── 考試頁 ── */
const mainButton = s => `<h2>${esc(s.title)}</h2><a class="button" href="${esc(link(s.main))}">${esc(s.main.label)}</a><span class="num">${scoreText(s)}</span><p class="about">${esc(s.main.desc)}</p>${s.main.chapters ? `<ul class="chapters" aria-label="${esc(s.title)}的章節">${s.main.chapters.map(c => `<li><a href="${esc(c.url)}">${esc(c.label)}</a></li>`).join('')}</ul>` : ''}`;
const otherLinks = s => s.others.length ? `<h3>其他練習</h3><ul>${s.others.map(x => `<li><a href="${esc(link(x))}"><b>${esc(x.label)}</b><small>${esc(x.desc)}${x.total ? `，${x.total} 題` : ''}</small></a></li>`).join('')}</ul>` : '';

function examPage(e, column) {
  document.title = `${e.name}｜刷題本`;
  const at = exams.indexOf(e), map = e.subjects.every(s => s.know);
  app.innerHTML = `<div class="exam"><nav class="bar"><a href="./index.html">← 刷題本</a><h1>${esc(e.name)}</h1>
    ${[exams[at - 1], exams[at + 1]].map((x, i) => x ? `<a class="${i || !exams[at + 1] ? 'push' : ''}" href="#${esc(x.key)}">${i ? '下一次' : '上一次'}：${esc(x.name)}</a>` : '').join('')}</nav>
    ${map ? `<div class="subjects heads">${e.subjects.map((s, i) => `<section class="subject" id="s${i + 1}">${mainButton(s)}</section>`).join('')}</div>
      <svg class="map" role="group" aria-label="知識點連結圖"></svg><section class="detail" aria-live="polite"></section>
      <div class="subjects more">${e.subjects.map(s => `<section>${s.others.length ? otherLinks(s).replace('其他練習', esc(s.title) + '的其他練習') : ''}</section>`).join('')}</div>`
    : `<div class="subjects list more">${e.subjects.map((s, i) => `<section class="subject" id="s${i + 1}">${mainButton(s)}${otherLinks(s)}</section>`).join('')}</div>`}</div>`;
  redraw = () => {};
  if (map) knowledgeMap(e);
  scrollTo(0, 0);
  if (column && narrow.matches) document.getElementById('s' + column)?.scrollIntoView();
}

function knowledgeMap(e) {
  const svg = app.querySelector('.map'), detail = app.querySelector('.detail');
  const nodes = e.subjects.flatMap((s, col) => {
    const ok = learned(s.know.progress);
    return s.know.nodes.map(n => ({ ...n, col, subject: s, done: n.q.filter(ok).length, open: n.q.find(q => !ok(q)), r: 8 + Math.sqrt(n.q.length) * 3.6 }));
  });
  const node = id => nodes.find(n => n.id === id);
  const links = [...e.subjects.flatMap(s => s.know.links.map(l => [...l, false])), ...(window.quizKnowledge[e.key].cross || []).map(l => [...l, true])]
    .map(([a, b, why, cross]) => ({ a: node(a), b: node(b), why, cross }));
  const next = nodes.find(n => n.open);
  let picked = next || nodes[0];

  const target = n => {
    const q = n.open || n.q[0];
    if (n.subject.know.progress === 'ladder') return 'final/ladder/#' + q;
    return `play.html?exam=${n.subject.know.progress}&q=${n.subject.know.nodes.flatMap(x => x.q).indexOf(q) + 1}`;
  };
  function draw() {
    const W = svg.clientWidth, small = narrow.matches, cols = small ? 1 : e.subjects.length, gap = 32, w = (W - gap * (cols - 1)) / cols;
    const row = 78, tall = e.subjects.map(s => Math.max(...s.know.nodes.map(n => n.at[1])) * row + 90);
    const H = small ? tall.reduce((a, b) => a + b + 40, 0) : Math.max(...tall);
    for (const n of nodes) {
      n.x = (small ? 0 : n.col * (w + gap)) + n.at[0] * w;
      n.y = 32 + n.at[1] * row + (small ? tall.slice(0, n.col).reduce((a, b) => a + b + 40, 0) + 34 : 0);
    }
    svg.setAttribute('viewBox', `0 0 ${W} ${H + (small ? 34 : 0)}`);
    svg.style.height = H + (small ? 34 : 0) + 'px';
    const title = small ? e.subjects.map((s, i) => `<text x="0" y="${tall.slice(0, i).reduce((a, b) => a + b + 40, 0) + 18}" style="text-anchor:start;font-weight:700;font-size:18px">${esc(s.title)}</text>`).join('') : '';
    svg.innerHTML = title + links.map((l, i) => {
      const line = curve(l.a, l.b, l.cross ? .12 : .07), strength = Math.min(l.a.done / l.a.q.length, l.b.done / l.b.q.length);
      if (l.cross) return `<path class="cross" data-i="${i}" d="M${Array.from({ length: 25 }, (_, k) => { const p = line(k / 24); return p.x.toFixed(1) + ' ' + p.y.toFixed(1) }).join('L')}"/>`;
      return `<path class="edge${strength === 1 ? ' strong' : ''}" data-i="${i}" d="${fibre(line, l.a.r, 2.5 + strength * 4, l.b.r)}"/>`;
    }).join('') + nodes.map(n => `<g class="node${n === next ? ' next' : ''}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.t)}，會了 ${n.done} / ${n.q.length} 題">
      <circle class="hit" cx="${n.x}" cy="${n.y}" r="24"/><circle class="body" cx="${n.x}" cy="${n.y}" r="${n.r}"/>
      <circle class="fill" cx="${n.x}" cy="${n.y}" r="${(n.r + 1) * Math.sqrt(n.done / n.q.length)}"/><circle class="ring" cx="${n.x}" cy="${n.y}" r="${n.r + 5}"/>
      <text x="${n.x}" y="${n.y + n.r + 21}">${esc(n.t)}</text></g>`).join('');
    mark(false);
  }
  function mark(chosen) {
    if (chosen) svg.classList.add('picking');
    const lit = links.filter(l => l.a === picked || l.b === picked), near = new Set(lit.flatMap(l => [l.a, l.b]));
    svg.querySelectorAll('[data-i]').forEach(p => p.classList.toggle('lit', lit.includes(links[p.dataset.i])));
    svg.querySelectorAll('.node').forEach(g => { const n = node(g.dataset.id); g.classList.toggle('picked', n === picked); g.classList.toggle('far', svg.classList.contains('picking') && n !== picked && !near.has(n)) });
    detail.innerHTML = `<div><h2>${esc(picked.t)}</h2><p>${esc(picked.say)}</p>
      <p class="do"><a class="button${picked === next ? ' focus' : ''}" href="${esc(target(picked))}">${picked === next ? '從這裡開始' : picked.open ? '練這個觀念' : '再看一次'}</a><span class="num">會了 ${picked.done} / ${picked.q.length} 題</span></p></div>
      <div><h3>和它相連的觀念</h3><ul>${lit.map(l => { const o = l.a === picked ? l.b : l.a; return `<li><button data-id="${o.id}">${esc(o.t)}</button><span>${esc(l.why)}${l.cross ? `（${esc(o.subject.title)}）` : ''}</span></li>` }).join('')}</ul></div>`;
  }
  const pick = id => { picked = node(id); mark(true) };
  svg.onclick = ev => { const g = ev.target.closest('.node'); if (g) pick(g.dataset.id); else { picked = next || nodes[0]; svg.classList.remove('picking'); mark(false) } };
  svg.onkeydown = ev => { const g = ev.target.closest('.node'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pick(g.dataset.id) } };
  detail.onclick = ev => { const b = ev.target.closest('button'); if (b) { pick(b.dataset.id); detail.querySelector('a').focus({ preventScroll: true }) } };
  redraw = draw;
  draw();
}

/* ── 路由 ── */
function route() {
  const [, key, column] = location.hash.match(/^#(.+?-(?:midterm|final))(?:-(\d+))?$/) || [];
  const e = exams.find(x => x.key === key);
  if (e) examPage(e, column); else { home(); scrollTo(0, 0) }
}
// 線上以 exams.json 為準；從電腦直接開檔案時 fetch 會失敗，改用 catalog.js
fetch('exams.json').then(r => r.json()).catch(() => window.quizCatalog).then(list => {
  if (!Array.isArray(list) || !list.length) { app.textContent = '科目列表載入失敗，重新整理一次試試。'; return }
  build(list);
  route();
  addEventListener('hashchange', route);
  addEventListener('pageshow', ev => ev.persisted && route()); // 從練習頁按上一頁回來，更新進度
  const watch = new ResizeObserver(() => redraw());
  watch.observe(app);
  document.fonts?.ready.then(() => redraw());
});
}
