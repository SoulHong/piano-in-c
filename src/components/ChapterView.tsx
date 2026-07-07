import type { Chapter } from '../data/types'
import { chapterExerciseIds, ALL_CHAPTERS } from '../data/curriculum'
import { useProgress } from '../store/progress'
import { DemoChords } from './DemoChords'
import { ExerciseCard } from './ExerciseCard'

interface Props {
  chapter: Chapter
  blockTitle: string
}

export function ChapterView({ chapter, blockTitle }: Props) {
  const completed = useProgress((s) => s.completed)
  const setChapter = useProgress((s) => s.setChapter)

  const exIds = chapterExerciseIds(chapter.id)
  const done = exIds.filter((id) => completed[id]).length

  const idx = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id)
  const prev = ALL_CHAPTERS[idx - 1]
  const next = ALL_CHAPTERS[idx + 1]

  let exerciseCounter = 0

  return (
    <article className="mx-auto max-w-3xl space-y-6 pb-16">
      <header>
        <p className="text-xs font-semibold tracking-wide text-amber-600 uppercase">{blockTitle}</p>
        <h2 className="mt-1 text-2xl font-bold text-zinc-900">
          Chapter {chapter.number}. {chapter.title}
        </h2>
        <p className="mt-1 text-zinc-500">{chapter.tagline}</p>
        {exIds.length > 0 && (
          <p className="mt-2 text-sm text-zinc-400">
            연습문제 {done}/{exIds.length} 완료
          </p>
        )}
      </header>

      {chapter.steps.map((step) => (
        <section key={step.id} className="space-y-4">
          <h3 className="border-l-4 border-amber-400 pl-3 text-lg font-semibold text-zinc-800">{step.title}</h3>
          {step.body.map((p, i) => (
            <p key={i} className="leading-relaxed text-zinc-700">
              {p}
            </p>
          ))}
          {step.demos && step.demoRange && <DemoChords demos={step.demos} range={step.demoRange} />}
          {step.exercises?.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} index={exerciseCounter++} />
          ))}
        </section>
      ))}

      <nav className="flex items-center justify-between border-t border-zinc-200 pt-6">
        {prev ? (
          <button
            type="button"
            onClick={() => setChapter(prev.id)}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            ← Ch {prev.number}. {prev.title}
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => setChapter(next.id)}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Ch {next.number}. {next.title} →
          </button>
        ) : (
          <span className="text-sm font-semibold text-emerald-600">🎓 커리큘럼 끝 — 이제 랩은 여러분 안에 있습니다!</span>
        )}
      </nav>
    </article>
  )
}
