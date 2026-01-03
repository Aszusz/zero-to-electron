import { AppState, initialState } from './state'
import { AppAction, AppActions } from './actions'

export const reducer = (state: AppState = initialState, action: AppAction): AppState => {
  switch (action.type) {
    case AppActions.type['app/started']:
      return state

    case AppActions.type['fs/items-loaded']:
      return {
        ...state,
        allItems: action.payload,
        filteredItems: action.payload,
        queryGeneration: state.queryGeneration + 1
      }

    case AppActions.type['ui/change-query']:
      return {
        ...state,
        query: action.payload,
        queryGeneration: state.queryGeneration + 1
      }

    case AppActions.type['fzf/items-filtered']:
      if (action.payload.generation !== state.queryGeneration) {
        return state
      }
      return {
        ...state,
        filteredItems: action.payload.items
      }

    default:
      return state
  }
}
