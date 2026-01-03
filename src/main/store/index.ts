import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import { reducer } from './reducer'
import { initialState } from './state'
import { loggingMiddleware } from './middleware/logging.middleware'
import { loadItemsMiddleware } from './middleware/load-items'
import { filterItemsMiddleware } from './middleware/filter-items'

export const store = createStore(
  reducer,
  initialState,
  applyMiddleware(loggingMiddleware, loadItemsMiddleware(), filterItemsMiddleware())
)
