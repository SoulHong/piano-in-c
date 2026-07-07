import { useMemo, useRef, useState } from 'react'
import type { Exercise } from '../data/types'
import { noteToMidi, labelOf } from '../music/notes'
import { playChord } from '../audio/engine'
import { useProgress } from '../store/progress'
import { Piano } from './Piano'

interface Props {
  exercise: Exercise
  index: number
}

function matches(selected: Set<number>, targetMidis: number[], octaveMatters: boolean): boolean {
  if (octaveMatters) {
    if (selected.size !== targetMidis.length) return false
    return targetMidis.every((m) => selected.has(m))
  }
  const selPcs = new Set([...selected].map((m) => labelOf(m)))
  const tgtPcs = new Set(targetMidis.map((m) => labelOf(m)))
  if (selPcs.size !== tgtPcs.size || selected.size !== targetMidis.length) return false
  return [...tgtPcs].every((pc) => selPcs.has(pc))
}

export function ExerciseCard({ exercise, index }: Props) {
  const ex = exercise
  const completed = useProgress((s) => !!s.completed[ex.id])
  const completeExercise = useProgress((s) => s.completeExercise)

  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [errored, setErrored] = useState<Set<number>>(new Set())
  const [seqIndex, setSeqIndex] = useState(0)
  const [stageIndex, setStageIndex] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [justDone, setJustDone] = useState(false)
  const errTimer = useRef<number | null>(null)

  const range = ex.range ?? ['C3', 'C6']
  const octaveMatters = ex.octaveMatters ?? false

  const stages = ex.stages ?? []
  const currentTarget: string[] = useMemo(() => {
    if (ex.mode === 'progression') return stages[Math.min(stageIndex, stages.length - 1)]?.notes ?? []
    return ex.target ?? []
  }, [ex, stageIndex, stages])
  const targetMidis = useMemo(() => currentTarget.map(noteToMidi), [currentTarget])

  const succeed = () => {
    setJustDone(true)
    completeExercise(ex.id)
    setTimeout(() => setJustDone(false), 1500)
  }

  const flashError = (midi: number | null, thenClear: boolean) => {
    if (errTimer.current) window.clearTimeout(errTimer.current)
    setErrored(midi === null ? new Set(selected) : new Set([midi]))
    errTimer.current = window.setTimeout(() => {
      setErrored(new Set())
      if (thenClear) setSelected(new Set())
    }, 550)
  }

  const reset = () => {
    setSelected(new Set())
    setErrored(new Set())
    setSeqIndex(0)
    setStageIndex(0)
    setJustDone(false)
  }

  const handleKey = (midi: number) => {
    if (ex.mode === 'sequence') {
      const want = targetMidis[seqIndex]
      const hit = octaveMatters ? midi === want : midi % 12 === want % 12
      if (hit) {
        const next = seqIndex + 1
        setSelected(new Set([midi]))
        if (next >= targetMidis.length) {
          setSeqIndex(0)
          setSelected(new Set())
          succeed()
        } else {
          setSeqIndex(next)
        }
      } else {
        flashError(midi, false)
        setSeqIndex(0)
        setSelected(new Set())
      }
      return
    }

    // chord & progression: toggle accumulation
    const next = new Set(selected)
    if (next.has(midi)) next.delete(midi)
    else next.add(midi)
    setSelected(next)

    if (matches(next, targetMidis, octaveMatters)) {
      playChord([...next])
      if (ex.mode === 'progression') {
        const nextStage = stageIndex + 1
        if (nextStage >= stages.length) {
          setStageIndex(0)
          setSelected(new Set())
          succeed()
        } else {
          setStageIndex(nextStage)
          setSelected(new Set())
        }
      } else {
        setSelected(new Set())
        succeed()
      }
    } else if (next.size >= targetMidis.length) {
      flashError(null, true)
    }
  }

  const hintSet = useMemo(() => (showHint ? new Set(targetMidis) : new Set<number>()), [showHint, targetMidis])

  return (
    <div
      className={`rounded-xl border p-4 shadow-sm transition ${
        completed ? 'border-emerald-300 bg-emerald-50/60' : 'border-zinc-200 bg-white'
      } ${justDone ? 'ring-2 ring-emerald-400' : ''}`}
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[11px] font-bold text-white">연습 {index + 1}</span>
            <h4 className="font-semibold text-zinc-800">{ex.title}</h4>
            {completed && <span className="text-sm font-semibold text-emerald-600">✓ 완료</span>}
          </div>
          <p className="mt-1 text-sm text-zinc-600">{ex.prompt}</p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          {ex.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="rounded-md border border-zinc-300 px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-50"
            >
              {showHint ? '힌트 끄기' : '힌트'}
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="rounded-md border border-zinc-300 px-2 py-1 text-xs text-zinc-600 hover:bg-zinc-50"
          >
            다시
          </button>
        </div>
      </div>

      {showHint && ex.hint && (
        <p className="mb-2 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800">💡 {ex.hint} (건반에 표시됨)</p>
      )}

      {ex.mode === 'sequence' && (
        <div className="mb-2 flex flex-wrap items-center gap-1.5 text-sm">
          {currentTarget.map((n, i) => (
            <span
              key={`${n}-${i}`}
              className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                i < seqIndex ? 'bg-emerald-200 text-emerald-900' : i === seqIndex ? 'bg-sky-200 text-sky-900' : 'bg-zinc-100 text-zinc-500'
              }`}
            >
              {n}
            </span>
          ))}
        </div>
      )}

      {ex.mode === 'progression' && (
        <div className="mb-2 flex flex-wrap items-center gap-1.5 text-sm">
          {stages.map((st, i) => (
            <span
              key={st.label}
              className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                i < stageIndex ? 'bg-emerald-200 text-emerald-900' : i === stageIndex ? 'bg-sky-200 text-sky-900' : 'bg-zinc-100 text-zinc-500'
              }`}
            >
              {i + 1}. {st.label}
            </span>
          ))}
        </div>
      )}

      <Piano from={range[0]} to={range[1]} selected={selected} highlighted={hintSet} errored={errored} onKeyDown={handleKey} />

      {justDone && <p className="mt-2 text-sm font-semibold text-emerald-600">🎉 정답입니다! 소리를 음미해보세요.</p>}
      {!octaveMatters && ex.mode === 'chord' && (
        <p className="mt-2 text-xs text-zinc-400">옥타브는 자유롭게 선택해도 됩니다.</p>
      )}
    </div>
  )
}
