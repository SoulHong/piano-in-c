import { useCallback, useRef } from 'react'
import { noteToMidi, isBlackKey, labelOf } from '../music/notes'
import { playMidi } from '../audio/engine'

interface PianoProps {
  /** inclusive range */
  from: string
  to: string
  /** midi numbers currently selected (pressed-in look) */
  selected?: Set<number>
  /** midi numbers highlighted as hint/demo */
  highlighted?: Set<number>
  /** midi numbers flashed as error */
  errored?: Set<number>
  onKeyDown?: (midi: number) => void
  /** show note labels on white keys */
  showLabels?: boolean
  disabled?: boolean
}

const WHITE_W = 44
const WHITE_H = 150
const BLACK_W = 27
const BLACK_H = 92

export function Piano({ from, to, selected, highlighted, errored, onKeyDown, showLabels = true, disabled }: PianoProps) {
  const lo = noteToMidi(from)
  const hi = noteToMidi(to)
  const scrollRef = useRef<HTMLDivElement>(null)

  const midis: number[] = []
  for (let m = lo; m <= hi; m++) midis.push(m)
  const whites = midis.filter((m) => !isBlackKey(m))

  // x position of a key: whites laid out sequentially; blacks between neighbours
  const whiteIndex = new Map<number, number>()
  whites.forEach((m, i) => whiteIndex.set(m, i))

  const xOf = (m: number): number => {
    if (!isBlackKey(m)) return whiteIndex.get(m)! * WHITE_W
    // black key sits between the white below and above
    const below = m - 1
    return whiteIndex.get(below)! * WHITE_W + WHITE_W - BLACK_W / 2
  }

  const totalW = whites.length * WHITE_W

  const handlePress = useCallback(
    (m: number) => {
      if (disabled) return
      playMidi(m)
      onKeyDown?.(m)
    },
    [disabled, onKeyDown],
  )

  const keyClass = (m: number): string => {
    const black = isBlackKey(m)
    const sel = selected?.has(m)
    const hl = highlighted?.has(m)
    const err = errored?.has(m)
    if (err) return black ? 'bg-red-500' : 'bg-red-300'
    if (sel) return black ? 'bg-sky-500' : 'bg-sky-300'
    if (hl) return black ? 'bg-amber-500' : 'bg-amber-200'
    return black ? 'bg-zinc-900 hover:bg-zinc-700' : 'bg-white hover:bg-zinc-100'
  }

  return (
    <div ref={scrollRef} className="overflow-x-auto rounded-lg bg-zinc-800 p-2 shadow-inner">
      <div className="relative select-none" style={{ width: totalW, height: WHITE_H }}>
        {whites.map((m) => (
          <button
            key={m}
            type="button"
            aria-label={labelOf(m, true)}
            onPointerDown={() => handlePress(m)}
            className={`absolute top-0 rounded-b-md border border-zinc-300 transition-colors duration-75 ${keyClass(m)}`}
            style={{ left: xOf(m), width: WHITE_W - 1, height: WHITE_H }}
          >
            {showLabels && (
              <span className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center text-[10px] font-medium text-zinc-500">
                {labelOf(m, true)}
              </span>
            )}
          </button>
        ))}
        {midis.filter(isBlackKey).map((m) => (
          <button
            key={m}
            type="button"
            aria-label={labelOf(m, true)}
            onPointerDown={() => handlePress(m)}
            className={`absolute top-0 z-10 rounded-b-md border border-zinc-950 shadow-md transition-colors duration-75 ${keyClass(m)}`}
            style={{ left: xOf(m), width: BLACK_W, height: BLACK_H }}
          />
        ))}
      </div>
    </div>
  )
}
