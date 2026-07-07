import { CURRICULUM, chapterExerciseIds } from '../data/curriculum'
import { useProgress } from '../store/progress'

interface Props {
  open: boolean
  onNavigate: () => void
}

export function Sidebar({ open, onNavigate }: Props) {
  const currentChapter = useProgress((s) => s.currentChapter)
  const setChapter = useProgress((s) => s.setChapter)
  const completed = useProgress((s) => s.completed)

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 w-72 transform overflow-y-auto border-r border-zinc-200 bg-white pt-16 transition-transform lg:static lg:translate-x-0 lg:pt-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav className="space-y-4 p-4">
        {CURRICULUM.map((block) => (
          <div key={block.id}>
            <p className="mb-1.5 text-[11px] font-bold tracking-wide text-zinc-400 uppercase">
              Block {block.number} · {block.title}
            </p>
            <ul className="space-y-0.5">
              {block.chapters.map((ch) => {
                const ids = chapterExerciseIds(ch.id)
                const done = ids.filter((id) => completed[id]).length
                const allDone = ids.length > 0 && done === ids.length
                const active = ch.id === currentChapter
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setChapter(ch.id)
                        onNavigate()
                      }}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition ${
                        active ? 'bg-amber-100 font-semibold text-amber-900' : 'text-zinc-600 hover:bg-zinc-100'
                      }`}
                    >
                      <span className="truncate">
                        {ch.number}. {ch.title}
                      </span>
                      <span className={`ml-2 shrink-0 text-xs ${allDone ? 'text-emerald-500' : 'text-zinc-400'}`}>
                        {allDone ? '✓' : ids.length > 0 ? `${done}/${ids.length}` : ''}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
