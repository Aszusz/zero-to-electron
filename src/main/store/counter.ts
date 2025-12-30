import { AppState } from './state'

export const increment = (state: AppState, amount: number): AppState => {
  return {
    ...state,
    count: state.count + amount
  }
}

export const decrement = (state: AppState, amount: number): AppState => {
  return {
    ...state,
    count: state.count - amount
  }
}

export const reset = (state: AppState): AppState => {
  return {
    ...state,
    count: 0
  }
}
