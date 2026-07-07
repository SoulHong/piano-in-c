import { useState } from 'react'
import type { ChordDemo } from '../data/types'
import { noteToMidi } from '../music/notes'
import { playChord, playSequence } from '../audio/engine'
import { Piano } from './Piano'

interface Props {
  demos: ChordDemo[]
  range: [string, string]
}

/** A shared piano with buttons that play & highlight each demo chord. */
export function DemoChords({ demos, range }: Props) {
  const [active, setActive] = useState<Set<number>>(new Set())

  const play = (demo: ChordDemo) => {
    const midis = demo.notes.map(noteToMidi)
    setActive(new Set(midis))
    if (demo.arpeggio) playSequence(midis)
    else playChord(midis)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {demos.map((d) => (
          <button
            key={d.label}
            type="button"
            onClick={() => play(d)}
            className="rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-sm font-medium text-amber-900 transition hover:bg-amber-100 active:scale-95"
          >
            ▶ {d.label}
          </button>
        ))}
      </div>
      <Piano from={range[0]} to={range[1]} highlighted={active} onKeyDown={() => {}} />
      <p className="text-xs text-zinc-400">버튼을 누르면 해당 음이 하이라이트되고 소리가 납니다. 건반을 직접 눌러 따라 쳐보세요.</p>
    </div>
  )
}
