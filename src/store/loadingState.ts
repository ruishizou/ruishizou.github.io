import { create } from 'zustand'

type LoadingStateType = {
  pending: number
  error?: string
  startLoading: () => void
  finishLoading: () => void
  setError: (message: string) => void
}

export const useLoadingState = create<LoadingStateType>((set) => ({
  pending: 0,
  error: undefined,
  startLoading: () => set((state) => ({ pending: state.pending + 1 })),
  finishLoading: () => set((state) => ({ pending: Math.max(0, state.pending - 1) })),
  setError: (message: string) => set({ error: message }),
}))
