import { useMemo, useState } from 'react'
import { CURRICULUM, ALL_CHAPTERS, TOTAL_EXERCISES } from './data/curriculum'
import { useProgress } from './store/progress'
import { Sidebar } from './components/Sidebar'
import { ChapterView } from './components/ChapterView'
import { FreePlay } from './components/FreePlay'

export default function App() {
  const currentChapter = useProgress((s) => s.currentChapter)
  const completed = useProgress((s) => s.completed)
  const resetAll = useProgress((s) => s.resetAll)

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [view, setView] = useState<'learn' | 'free'>('learn')
  const [confirmReset, setConfirmReset] = useState(false)

  const doneCount = Object.keys(completed).length
  const pct = TOTAL_EXERCISES === 0 ? 0 : Math.round((doneCount / TOTAL_EXERCISES) * 100)

  const { chapter, blockTitle } = useMemo(() => {
    const ch = ALL_CHAPTERS.find((c) => c.id === currentChapter) ?? ALL_CHAPTERS[0]
    const block = CURRICULUM.find((b) => b.chapters.some((c) => c.id === ch.id))!
    return { chapter: ch, blockTitle: `Block ${block.number} · ${block.title}` }
  }, [currentChapter])

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 backdrop-blur">
        <button
          type="button"
          className="rounded-md border border-zinc-300 px-2.5 py-1.5 text-sm lg:hidden"
          onClick={() => setSidebarOpen((v) => !v)}
          aria-label="메뉴"
        >
          ☰
        </button>
        <h1 className="text-base font-bold whitespace-nowrap">
          🎹 Piano in C <span className="hidden text-zinc-400 sm:inline">— C 메이저 재즈 랩</span>
        </h1>

        <div className="mx-4 hidden min-w-0 flex-1 items-center gap-2 md:flex">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200">
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs whitespace-nowrap text-zinc-500">
            {doneCount}/{TOTAL_EXERCISES} ({pct}%)
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView(view === 'learn' ? 'free' : 'learn')}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              view === 'free' ? 'bg-amber-500 text-white' : 'border border-zinc-300 text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            {view === 'learn' ? '자유 연주' : '학습으로'}
          </button>
          {confirmReset ? (
            <span className="flex items-center gap-1.5 text-sm">
              <span className="hidden text-zinc-500 sm:inline">모든 기록 삭제?</span>
              <button
                type="button"
                onClick={() => {
                  resetAll()
                  setConfirmReset(false)
                }}
                className="rounded-md bg-red-600 px-2.5 py-1.5 text-sm font-medium text-white hover:bg-red-500"
              >
                삭제
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-md border border-zinc-300 px-2.5 py-1.5 text-sm hover:bg-zinc-50"
              >
                취소
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50"
              title="학습기록 초기화"
            >
              기록 리셋
            </button>
          )}
        </div>
      </header>

      <div className="flex pt-14">
        {view === 'learn' && <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />}
        {sidebarOpen && (
          <div className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
          {view === 'learn' ? (
            <ChapterView key={chapter.id} chapter={chapter} blockTitle={blockTitle} />
          ) : (
            <FreePlay />
          )}
        </main>
      </div>
    </div>
  )
}
