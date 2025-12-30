import { AppState, initialState } from './state'
import { AppAction, AppActions } from './actions'
import { decrement, increment, reset } from './counter'

export const reducer = (state: AppState = initialState, action: AppAction): AppState => {
  switch (action.type) {
    case AppActions.type['increment']:
      return increment(state, 1)

    case AppActions.type['decrement']:
      return decrement(state, 1)

    case AppActions.type['reset']:
      return reset(state)

    default:
      return state
  }
}
