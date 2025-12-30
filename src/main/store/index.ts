import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import { reducer } from './reducer'
import { initialState } from './state'
import { loggingMiddleware } from './middleware/logging.middleware'
import { randomDelayMiddleware } from './middleware/randomDelay.middleware'

export const store = createStore(
  reducer,
  initialState,
  applyMiddleware(loggingMiddleware, randomDelayMiddleware())
)
