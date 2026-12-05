import { type CheckResult, type InputKind } from './control.ts'
import { courses, type CourseId, type Question } from './questions.ts'

export type Progress = {
  course: CourseId; questionId: string
  prediction: string; work: string; stuck: string; structure: string; answers: string[]
  k: number; kind: InputKind; hint: number; calculation: number; result: CheckResult | null
  exported: 'copied' | 'downloaded' | ''; revision: number; exportRevision: number
}
type Study = { recent: string; questions: Record<string, Progress> }
const key = 'study-lab-v1'
export let storageAvailable = true

function load(): Study {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const study = JSON.parse(raw) as Study
      if (typeof study.recent === 'string' && study.questions && typeof study.questions === 'object') return study
    }
  } catch {
    storageAvailable = false
  }
  return { recent: '', questions: {} }
}

export const study = load()
export function getProgress(question: Question): Progress {
  const progress = study.questions[question.id] ??= {
    course: question.course, questionId: question.id,
    prediction: '', work: '', stuck: '', structure: '', answers: [],
    k: question.model?.reference ?? 0, kind: 'step', hint: 0, calculation: 0, result: null,
    exported: '', revision: 0, exportRevision: -1,
  }
  progress.course = question.course
  progress.questionId = question.id
  return progress
}

export function save() {
  try {
    localStorage.setItem(key, JSON.stringify(study))
    storageAvailable = true
  } catch {
    storageAvailable = false
  }
}

export function handoff(question: Question, progress: Progress) {
  const provided = (value: string) => value.trim() || '尚未填寫'
  const fields = question.fields.map((field, i) =>
    `- ${field.label}${field.unit ? `（${field.unit}）` : ''}：${provided(progress.answers[i] ?? '')}`).join('\n')
  const last = progress.result ? progress.result.correct.map((ok, i) =>
    `- ${question.fields[i]?.label ?? '工作區／穩定區間'}：${provided(progress.result!.snapshot[i])}（${ok ? '正確' : '待修正'}）`).join('\n') : '尚未核對。'
  return `# 目前學習｜${courses[question.course].name}

## 題目
- 題目 ID：${question.id}
- ${question.title}（${question.topic}）
- 來源：${question.location}
- 課程頁：${courses[question.course].url}

${question.prompt}
${question.formula ?? ''}

## 我目前做到哪
${question.model ? `- 目前參數：K = ${progress.k}，${progress.kind === 'step' ? '單位階躍' : '單位斜坡'}\n` : ''}- 我的預測：${provided(progress.prediction)}
- 已開啟提示：${progress.hint} / ${question.hints.length}
- 已開啟計算：${progress.calculation} / ${question.model ? 3 : question.explanation?.length ?? 0}

### 我的算式
${provided(progress.work)}

### 我的答案
${fields}
${question.model ? `- 區間端點：${provided(progress.structure)}\n` : ''}

### 最新核對
${last}

## 我卡住的地方
${provided(progress.stuck)}

## 給家教
請用繁體中文，一次問一個問題，先提示我下一步。依照我已寫的算式找出第一個卡點。如果我還沒填卡點，先問我想到哪一步。等我作答再繼續。
`
}
