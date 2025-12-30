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

    case AppActions.type['incrementRndReady']:
      return increment(state, action.payload)

    case AppActions.type['decrementRndReady']:
      return decrement(state, action.payload)

    default:
      return state
  }
}
