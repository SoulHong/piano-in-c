// Lightweight piano-ish synth using the Web Audio API. No samples needed.
import { frequencyOf } from '../music/notes'

let ctx: AudioContext | null = null
let master: GainNode | null = null

function ensureContext(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0.5
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.ratio.value = 6
    master.connect(comp)
    comp.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** Play a single note (midi number). Duration in seconds. */
export function playMidi(midi: number, duration = 1.4, velocity = 1) {
  const ac = ensureContext()
  const t0 = ac.currentTime
  const freq = frequencyOf(midi)

  const gain = ac.createGain()
  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(freq * 7, 9000), t0)
  filter.frequency.exponentialRampToValueAtTime(Math.min(freq * 2.2, 4000), t0 + duration)
  filter.Q.value = 0.3

  // Two detuned triangles + a sine an octave up give a warm, piano-ish tone
  const partials: Array<{ type: OscillatorType; ratio: number; gain: number; detune: number }> = [
    { type: 'triangle', ratio: 1, gain: 0.55, detune: -2 },
    { type: 'triangle', ratio: 1, gain: 0.55, detune: 2 },
    { type: 'sine', ratio: 2, gain: 0.18, detune: 0 },
    { type: 'sine', ratio: 3, gain: 0.06, detune: 0 },
  ]

  const peak = 0.9 * velocity * (midi < 48 ? 1.15 : midi > 76 ? 0.8 : 1)
  gain.gain.setValueAtTime(0, t0)
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.008)
  gain.gain.exponentialRampToValueAtTime(peak * 0.28, t0 + 0.35)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)

  gain.connect(filter)
  filter.connect(master!)

  for (const p of partials) {
    const osc = ac.createOscillator()
    osc.type = p.type
    osc.frequency.value = freq * p.ratio
    osc.detune.value = p.detune
    const og = ac.createGain()
    og.gain.value = p.gain
    osc.connect(og)
    og.connect(gain)
    osc.start(t0)
    osc.stop(t0 + duration + 0.05)
  }
}

/** Play several notes together (a chord), slightly rolled for realism. */
export function playChord(midis: number[], duration = 1.8) {
  const sorted = [...midis].sort((a, b) => a - b)
  sorted.forEach((m, i) => {
    setTimeout(() => playMidi(m, duration, 0.9), i * 18)
  })
}

/** Play notes one after another. */
export function playSequence(midis: number[], gapMs = 320, duration = 0.9) {
  midis.forEach((m, i) => {
    setTimeout(() => playMidi(m, duration), i * gapMs)
  })
}
