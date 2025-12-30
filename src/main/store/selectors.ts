import { AppState } from './state'

export const selectCount = (state: AppState): number => state.count
