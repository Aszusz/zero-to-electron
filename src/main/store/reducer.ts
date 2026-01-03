import { AppState, initialState } from './state'
import { AppAction, AppActions } from './actions'
import { filterItems } from './items'

export const reducer = (state: AppState = initialState, action: AppAction): AppState => {
  switch (action.type) {
    case AppActions.type['app/started']:
      return state

    case AppActions.type['fs/items-loaded']:
      return {
        ...state,
        allItems: action.payload,
        filteredItems: filterItems(action.payload, state.query)
      }

    case AppActions.type['ui/change-query']:
      return {
        ...state,
        query: action.payload
      }

    case AppActions.type['proc/items-filtered']:
      return {
        ...state,
        filteredItems: action.payload
      }

    default:
      return state
  }
}
