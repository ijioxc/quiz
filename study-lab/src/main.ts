import { verify, type InputKind } from './control.ts'
import { questions, type Question } from './questions.ts'
import { getProgress, handoff, save, storageAvailable, study, type Progress } from './progress.ts'
import { calculationView, checkView, exportText, hintsView, home, polesView, responseView, workspace } from './views.ts'

function element<T extends HTMLElement = HTMLElement>(id: string) {
  return document.getElementById(id) as T
}

function render() {
  const id = location.hash.slice(1)
  const question = questions.find(item => item.id === id)
  if (question) {
    const progress = getProgress(question)
    study.recent = id
    save()
    document.title = `${question.title}｜期末習題室`
    element('app').innerHTML = workspace(question, progress)
    bind(question, progress)
  } else {
    document.title = '期末習題室'
    element('app').innerHTML = home(questions.find(item => item.id === study.recent))
  }
}

function bind(question: Question, p: Progress) {
  const app = element('app')
  const preview = element<HTMLTextAreaElement>('handoff-preview')
  const status = element('export-status')
  const work = element<HTMLTextAreaElement>('work')

  const persist = () => {
    save()
    element('store-status').textContent = storageAvailable
      ? '輸入會自動保存在此瀏覽器。'
      : '無法使用瀏覽器儲存，本次只保留在這個頁籤。'
  }
  const refreshHandoff = () => {
    preview.value = handoff(question, p)
    status.textContent = exportText(p)
  }
  const update = () => {
    p.revision++
    persist()
    refreshHandoff()
  }
  const refreshCheck = () => { element('check-result').innerHTML = checkView(question, p) }
  const refreshSimulation = () => {
    if (!question.model) return
    element('pole-output').innerHTML = polesView(question.model, p)
    element('response-output').innerHTML = responseView(question.model, p)
    element('calculation').innerHTML = calculationView(question, p)
    app.querySelectorAll<HTMLButtonElement>('[data-k]').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.k) === p.k))
    })
    app.querySelectorAll<HTMLButtonElement>('[data-kind]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.kind === p.kind))
    })
  }

  const number = element<HTMLInputElement>('gain-number')
  const range = element<HTMLInputElement>('gain-range')
  const setGain = (gain: number, syncNumber = true) => {
    if (!question.model || !Number.isFinite(gain)) return
    const value = Math.min(question.model.max, Math.max(question.model.min, Math.round(gain * 10) / 10))
    range.value = String(value)
    if (syncNumber) number.value = String(value)
    if (p.k === value) return
    p.k = value
    update()
    refreshSimulation()
  }
  if (question.model) {
    range.addEventListener('input', () => setGain(range.valueAsNumber))
    number.addEventListener('input', () => {
      if (number.validity.valid) setGain(number.valueAsNumber, false)
    })
    number.addEventListener('change', () => {
      setGain(Number.isFinite(number.valueAsNumber) ? number.valueAsNumber : p.k)
    })
    number.addEventListener('blur', () => { number.value = String(p.k) })
    number.addEventListener('keydown', event => {
      if (event.key === 'Enter') setGain(number.valueAsNumber)
    })
    app.querySelectorAll<HTMLButtonElement>('[data-k]').forEach(button => {
      button.onclick = () => setGain(Number(button.dataset.k))
    })
    app.querySelectorAll<HTMLButtonElement>('[data-kind]').forEach(button => {
      button.onclick = () => {
        p.kind = button.dataset.kind as InputKind
        update()
        refreshSimulation()
      }
    })
  }

  const guidance = element('guidance')
  const clearGuidance = () => { guidance.textContent = '' }
  work.addEventListener('input', () => { p.work = work.value; clearGuidance(); update() })
  const stuck = element<HTMLTextAreaElement>('stuck')
  stuck.addEventListener('input', () => { p.stuck = stuck.value; update() })
  app.querySelectorAll<HTMLInputElement>('[name="prediction"]').forEach(input => {
    input.onchange = () => { p.prediction = input.value; clearGuidance(); update(); refreshCheck() }
  })
  app.querySelectorAll<HTMLInputElement>('[data-answer]').forEach(input => {
    input.oninput = () => { p.answers[Number(input.dataset.answer)] = input.value; update(); refreshCheck() }
  })
  const structure = element<HTMLSelectElement>('structure')
  if (structure) structure.onchange = () => { p.structure = structure.value; update(); refreshCheck() }

  const reveal = (container: string, buttonId: string) => {
    const button = element<HTMLButtonElement>(buttonId)
    if (!button.hidden) button.focus({ preventScroll: true })
    else {
      const last = element(container).querySelector<HTMLElement>('li:last-child')
      last?.setAttribute('tabindex', '-1')
      last?.focus({ preventScroll: true })
    }
  }
  element('hints').onclick = event => {
    if (!(event.target as Element).closest('#next-hint')) return
    if (question.model && (!p.prediction || !p.work.trim())) {
      guidance.textContent = !p.prediction ? '先選一個預測。可以選「還不確定」。' : '先寫一行你的想法。也可以寫「不知道怎麼列式」。'
      if (!p.prediction) app.querySelector<HTMLInputElement>('[name="prediction"]')?.focus()
      else work.focus()
      return
    }
    if (p.hint >= question.hints.length) return
    p.hint++
    update()
    element('hint-count').textContent = `${p.hint} / ${question.hints.length}`
    element('hints').innerHTML = hintsView(question, p)
    reveal('hints', 'next-hint')
  }
  element('calculation').onclick = event => {
    if (!(event.target as Element).closest('#next-calculation')) return
    const max = question.model ? 3 : question.explanation?.length ?? 0
    if (p.calculation >= max) return
    p.calculation++
    update()
    element('calculation').innerHTML = calculationView(question, p)
    reveal('calculation', 'next-calculation')
  }
  element<HTMLFormElement>('answers').onsubmit = event => {
    event.preventDefault()
    const result = verify(question.fields, p.answers)
    if (question.model) {
      result.snapshot.push(p.structure)
      result.correct.push(p.structure === '兩端皆排除')
    } else if (question.optionAnswer !== undefined) {
      result.snapshot.push(p.prediction)
      result.correct.push(p.prediction === question.choices?.[question.optionAnswer])
    }
    p.result = result
    update()
    refreshCheck()
  }

  const panel = element('handoff')
  const open = element<HTMLButtonElement>('open-handoff')
  open.onclick = () => {
    panel.hidden = !panel.hidden
    open.setAttribute('aria-expanded', String(!panel.hidden))
    if (!panel.hidden) refreshHandoff()
  }
  element('copy-handoff').onclick = async () => {
    const revision = p.revision
    try {
      await navigator.clipboard.writeText(handoff(question, p))
      p.exported = 'copied'
      p.exportRevision = revision
      persist()
      refreshHandoff()
    } catch {
      preview.focus()
      preview.select()
      status.textContent = '瀏覽器沒有允許自動複製。已選取 Markdown，可用 ⌘C 或 Ctrl+C 複製。'
    }
  }
  element('download-handoff').onclick = () => {
    const url = URL.createObjectURL(new Blob([handoff(question, p)], { type: 'text/markdown;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = '目前學習.md'
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    p.exported = 'downloaded'
    p.exportRevision = p.revision
    persist()
    refreshHandoff()
  }
}

document.querySelector<HTMLAnchorElement>('.skip')!.onclick = event => {
  event.preventDefault()
  element('main').focus()
}
window.addEventListener('hashchange', () => {
  render()
  window.scrollTo(0, 0)
  element('main').focus({ preventScroll: true })
})
render()
