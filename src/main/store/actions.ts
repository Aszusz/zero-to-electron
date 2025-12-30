import { ofType, union } from '../lib/strict-union'

export const AppActions = union('type', 'payload', {
  ['increment']: ofType<null>(),
  ['decrement']: ofType<null>(),
  ['reset']: ofType<null>(),
  ['incrementRnd']: ofType<null>(),
  ['decrementRnd']: ofType<null>(),
  ['incrementRndReady']: ofType<number>(),
  ['decrementRndReady']: ofType<number>()
} as const)

export type AppAction = typeof AppActions.Union
