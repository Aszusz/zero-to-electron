import { ofType, union } from '../lib/strict-union'

export const AppActions = union('type', 'payload', {
  ['increment']: ofType<null>(),
  ['decrement']: ofType<null>(),
  ['reset']: ofType<null>()
} as const)

export type AppAction = typeof AppActions.Union
