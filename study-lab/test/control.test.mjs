import test from 'node:test'
import assert from 'node:assert/strict'
import { analyze, errorSamples, verify } from '../src/control.ts'
import { questions } from '../src/questions.ts'
import { getProgress, handoff } from '../src/progress.ts'

const main = questions.find(question => question.id === 'routh')
const variant = questions.find(question => question.id === 'routh-variation')
const model = main.model

test('original exercise covers critical gains, sign changes and tracking errors', () => {
  assert.equal(analyze(model, -1).right, 1)
  assert.deepEqual(analyze(model, 0).poles.map(p => p.re), [-4, -2, 0])
  assert.deepEqual(analyze(model, 8).error, { step: 0, ramp: 1 })
  assert.deepEqual(analyze(model, 8).firstColumn, [1, 6, 40 / 6, 8])
  const border = analyze(model, 48)
  assert.equal(border.state, 'boundary')
  assert.equal(border.error, null)
  assert.deepEqual(border.poles, [{ re: -6, im: 0 }, { re: 0, im: Math.sqrt(8) }, { re: 0, im: -Math.sqrt(8) }])
  assert.equal(analyze(model, 60).right, 2)
  assert.equal(analyze(model, 60).error, null)
})

test('rendered pole coordinates solve the matching characteristic polynomial', () => {
  for (const { model } of [main, variant]) {
    for (let tick = model.min * 10; tick <= model.max * 10; tick++) {
      const k = tick / 10
      const result = analyze(model, k)
      assert.equal(result.right, result.poles.filter(p => p.re > 0).length)
      for (const { re: x, im: y } of result.poles) {
        const real = x * (x * x - 3 * y * y) + model.a * (x * x - y * y) + model.b * x + k
        const imaginary = y * (3 * x * x - y * y + 2 * model.a * x + model.b)
        assert.ok(Math.hypot(real, imaginary) < 1e-9, `K=${k}, s=${x}+j${y}`)
      }
    }
  }
  assert.equal(analyze(variant.model, 144).state, 'unstable')
  assert.equal(analyze(variant.model, 120).state, 'boundary')
})

test('step and ramp error traces use the matching initial conditions and limits', () => {
  const step = errorSamples(model, 8, 'step')
  const ramp = errorSamples(model, 8, 'ramp')
  assert.deepEqual(step[0], { t: 0, e: 1 })
  assert.deepEqual(ramp[0], { t: 0, e: 0 })
  assert.ok(Math.abs(step.at(-1).e) < 0.001)
  assert.ok(Math.abs(ramp.at(-1).e - 1) < 0.001)
})

test('formal checking follows the coefficients and rejects ambiguous input', () => {
  assert.deepEqual(verify(main.fields, ['0', '48', '0', '1']).correct, [true, true, true, true])
  assert.deepEqual(verify(variant.fields, ['0', '120', '0', '1']).correct, [true, true, true, true])
  assert.deepEqual(verify(variant.fields, ['0', '48', '', '1+0']).correct, [true, false, false, false])
})

test('handoff records actual working, settings, hint count and tutor instructions', () => {
  const progress = { ...getProgress(main), work: '1+G(s)=0', stuck: '不知道 s¹ 這一列', k: 48, hint: 2 }
  const md = handoff(main, progress)
  for (const text of ['routh', '30–31', '1+G(s)=0', '不知道 s¹ 這一列', 'K = 48', '2 / 3', '一次問一個問題，先提示我下一步']) {
    assert.ok(md.includes(text))
  }
})
