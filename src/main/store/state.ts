export type AppState = {
  allItems: string[]
  query: string
  filteredItems: string[]
}

export const initialState: AppState = {
  allItems: [],
  query: '',
  filteredItems: []
}
