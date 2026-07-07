export interface ChordDemo {
  /** Button label, e.g. "Cmaj7 셸 (C+B)" */
  label: string
  /** Notes with octaves, e.g. ["C3","B3"] */
  notes: string[]
  /** Play one-by-one instead of together */
  arpeggio?: boolean
}

export type ExerciseMode = 'chord' | 'sequence' | 'progression'

export interface Exercise {
  id: string
  title: string
  prompt: string
  mode: ExerciseMode
  /** chord: press all of these (any order). sequence: press in this order. */
  target?: string[]
  /** progression: stages of chords, each stage completed in turn */
  stages?: { label: string; notes: string[] }[]
  /** If true, the exact octave matters. Otherwise pitch-class matching. */
  octaveMatters?: boolean
  hint?: string
  /** Piano range override [low, high] */
  range?: [string, string]
}

export interface Step {
  id: string
  title: string
  /** Paragraphs of lesson text */
  body: string[]
  demos?: ChordDemo[]
  exercises?: Exercise[]
  /** Piano range for demos */
  demoRange?: [string, string]
}

export interface Chapter {
  id: string
  number: number
  title: string
  tagline: string
  steps: Step[]
}

export interface Block {
  id: string
  number: number
  title: string
  chapters: Chapter[]
}
