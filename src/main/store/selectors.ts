import { AppState } from './state'

export const selectQuery = (state: AppState): string => state.query

export const selectFilteredItems = (state: AppState): string[] => state.filteredItems

export const selectTopItems = (state: AppState): string[] => state.filteredItems.slice(0, 10)
