import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressState {
  /** Completed exercise ids */
  completed: Record<string, true>
  /** Last opened chapter id */
  currentChapter: string
  completeExercise: (id: string) => void
  setChapter: (id: string) => void
  resetAll: () => void
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      completed: {},
      currentChapter: 'ch1',
      completeExercise: (id) =>
        set((s) => (s.completed[id] ? s : { completed: { ...s.completed, [id]: true } })),
      setChapter: (id) => set({ currentChapter: id }),
      resetAll: () => set({ completed: {}, currentChapter: 'ch1' }),
    }),
    { name: 'piano-in-c-progress' },
  ),
)
