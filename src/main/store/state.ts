export type AppState = {
  allItems: string[]
  query: string
  queryGeneration: number
  filteredItems: string[]
}

export const initialState: AppState = {
  allItems: [],
  query: '',
  queryGeneration: 0,
  filteredItems: []
}
