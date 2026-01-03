import { legacy_createStore as createStore, applyMiddleware, Middleware } from 'redux'
import { reducer } from './reducer'
import { AppState, initialState } from './state'
import { loggingMiddleware } from './middleware/logging.middleware'
import { loadItemsMiddleware } from './middleware/load-items'
import { filterItemsMiddleware } from './middleware/filter-items'

export type AppMiddleware = Middleware<AppState>

export const store = createStore(
  reducer,
  initialState,
  applyMiddleware(loggingMiddleware, loadItemsMiddleware(), filterItemsMiddleware())
)
