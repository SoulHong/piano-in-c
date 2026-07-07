// Note utilities. Notes are written as "C4", "F#3", "Eb5" etc.

export const PITCH_CLASSES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const

const FLAT_TO_SHARP: Record<string, string> = {
  Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#', Cb: 'B', Fb: 'E',
}

export interface ParsedNote {
  pc: string // normalized pitch class, sharp spelling ("C#")
  octave: number
  midi: number
}

export function parseNote(name: string): ParsedNote {
  const m = name.match(/^([A-G][#b]?)(-?\d)$/)
  if (!m) throw new Error(`Invalid note: ${name}`)
  let [, pc, octStr] = m
  let octave = parseInt(octStr, 10)
  if (pc in FLAT_TO_SHARP) {
    // Cb belongs to the octave below, Fb stays; handle Cb specially
    if (pc === 'Cb') octave -= 1
    pc = FLAT_TO_SHARP[pc]
  }
  const idx = PITCH_CLASSES.indexOf(pc as (typeof PITCH_CLASSES)[number])
  const midi = (octave + 1) * 12 + idx
  return { pc, octave, midi }
}

export function midiToNote(midi: number): string {
  const pc = PITCH_CLASSES[midi % 12]
  const octave = Math.floor(midi / 12) - 1
  return `${pc}${octave}`
}

export function noteToMidi(name: string): number {
  return parseNote(name).midi
}

export function pitchClassOf(name: string): string {
  return parseNote(name).pc
}

export function isBlackKey(midi: number): boolean {
  return PITCH_CLASSES[midi % 12].includes('#')
}

export function frequencyOf(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

/** Display label: prefer flat spelling for black keys (jazz convention). */
const SHARP_TO_FLAT_LABEL: Record<string, string> = {
  'C#': 'Db', 'D#': 'Eb', 'F#': 'F#', 'G#': 'Ab', 'A#': 'Bb',
}

export function labelOf(midi: number, withOctave = false): string {
  const pc = PITCH_CLASSES[midi % 12]
  const label = SHARP_TO_FLAT_LABEL[pc] ?? pc
  return withOctave ? `${label}${Math.floor(midi / 12) - 1}` : label
}
